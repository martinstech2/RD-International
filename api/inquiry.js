import { validate, formatInquiry } from '../src/fields.js'
import { siteConfig } from '../src/config.js'

const limit = 32 * 1024
const attempts = new Map()

// Per-instance backstop. Apply a persistent, site-wide rate limit at the edge for public traffic.
function throttled(key) {
  const now = Date.now()
  const recent = (attempts.get(key) || []).filter(t => now - t < 60000)
  if (recent.length >= 6) return true
  if (attempts.size >= 2048) attempts.delete(attempts.keys().next().value)
  attempts.set(key, [...recent, now])
  return false
}
async function readBody(req) {
  if (req.body !== undefined) {
    const body = typeof req.body === 'string' ? req.body : JSON.stringify(req.body)
    if (Buffer.byteLength(body) > limit) return null
    return JSON.parse(body)
  }
  const chunks = []
  let size = 0
  for await (const piece of req) {
    size += piece.length
    if (size > limit) return null
    chunks.push(piece)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

export default async function inquiry(req, res) {
  const send = (code, body = {accepted:false}) => {
    res.writeHead(code,{'Content-Type':'application/json', 'Cache-Control':'no-store'})
    res.end(JSON.stringify(body))
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow','POST')
    return send(405)
  }
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) return send(415)
  if (Number(req.headers['content-length']) > limit) return send(413)
  try {
    if (req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(403)
  } catch { return send(403) }

  let payload
  try { payload = await readBody(req) } catch { return send(400) }
  if (!payload) return send(400)
  const {kind, data, id, website} = payload
  if (website || !['contact','quote'].includes(kind) || !data || typeof data !== 'object' ||
      typeof id !== 'string' || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id)) return send(400)
  const checked = validate(kind,data)
  if (Object.keys(checked.errors).length) return send(422,{accepted:false, errors:checked.errors})
  if (!siteConfig().delivery) return send(503)
  const client = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'other'
  if (throttled(client)) return send(429)
  try {
    const response = await fetch('https://api.resend.com/emails',{
      method:'POST', signal:AbortSignal.timeout(10000),
      headers:{
        'Authorization':'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type':'application/json',
        'Idempotency-Key':'rd-' + kind + '-' + id
      },
      body:JSON.stringify({
        from:process.env.INQUIRY_FROM, to:[process.env.INQUIRY_TO],
        reply_to:checked.data.email,
        subject:kind === 'quote' ? 'RD International freight quote request' : 'RD International website inquiry',
        text:formatInquiry(kind,checked.data)
      })
    })
    if (!response.ok || !(await response.json()).id) return send(502)
    return send(202,{accepted:true})
  } catch { return send(502) }
}
