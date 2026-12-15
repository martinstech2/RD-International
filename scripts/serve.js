import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import inquiry from '../api/inquiry.js'
import rules from '../vercel.json' with { type: 'json' }

if (process.argv.includes('--build')) await import('./build.js')
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain'
}
const port = Number(process.env.PORT || 3000)
createServer(async (req, res) => {
  for (const {key, value} of rules.headers[0].headers) res.setHeader(key, value)
  try {
    const { pathname } = new URL(req.url, 'http://localhost')
    if (pathname === '/api/inquiry') return await inquiry(req, res)
    if (!/^\/[\w./-]*$/.test(pathname) || pathname.includes('..')) throw Error()
    if (pathname !== '/' && pathname.endsWith('/')) {
      res.writeHead(308, { Location: pathname.slice(0, -1) }).end()
      return
    }
    const file = pathname === '/' ? '/index.html' : pathname + (extname(pathname) ? '' : '.html')
    const bytes = await readFile('dist' + file)
    res.writeHead(file === '/404.html' ? 404 : 200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' })
    res.end(bytes)
  } catch {
    res.writeHead(404, { 'Content-Type': mime['.html'] }).end(await readFile('dist/404.html').catch(() => 'Page unavailable'))
  }
}).listen(port, '127.0.0.1', () => console.log('RD International running at http://127.0.0.1:' + port))
