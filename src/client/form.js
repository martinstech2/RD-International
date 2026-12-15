import { forms, validate, formatInquiry } from './fields.js'

const form = document.getElementById('inquiry')
const { kind, mode } = form.dataset
const status = document.getElementById('status')
const submit = form.querySelector('button[type=submit]')
const label = submit.querySelector('span')
const initialLabel = label.textContent
const field = name => form.elements.namedItem(name)
const topic = new URLSearchParams(location.search).get('topic')
const topicHints = {
  carrier: 'Share your routes, equipment, typical capacity and available dates.',
  assets: 'What assets are involved? Describe your current constraints and goals.',
  shipping: 'Include the route and any questions about timing, capacity or handling.',
  partnership: 'Introduce your company and tell us how you’d like to work together.',
  privacy: 'Describe your privacy question without including sensitive information.'
}
if (kind === 'contact') {
  const hint = document.getElementById('message-hint')
  const original = hint.textContent
  const update = () => { hint.textContent = topicHints[field('topic').value] || original }
  if ([...field('topic').options].some(o=>o.value===topic)) field('topic').value=topic
  field('topic').addEventListener('change', update)
  update()
}
function showErrors(errors) {
  let first
  for (const {name} of forms[kind]) {
    const message = errors[name] || ''
    document.getElementById(name+'-error').textContent=message
    field(name).setAttribute('aria-invalid', String(Boolean(message)))
    if (message) first ||= field(name)
  }
  if(first) {
    status.className='error'
    status.textContent='Please check the highlighted fields.'
    first.focus()
  }
  return Boolean(first)
}
function download(data) {
  const text = formatInquiry(kind,data) + '\n\nDraft only. This request has not been sent.\n'
  const url = URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = 'RD-International-' + kind + '-draft.txt'
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
let pending = false
let sent = false
let id
form.addEventListener('input',e=>{
  id = undefined
  if (sent) { sent=false; submit.disabled=false; label.textContent=initialLabel }
  if (status.textContent) status.textContent=''
  if(e.target.getAttribute('aria-invalid')==='true') {
    e.target.removeAttribute('aria-invalid')
    document.getElementById(e.target.name+'-error').textContent=''
  }
})
submit.disabled=false
form.addEventListener('submit',async e=>{
  e.preventDefault()
  if (pending || sent) return
  const {errors,data}=validate(kind,Object.fromEntries(new FormData(form)))
  if (showErrors(errors)) return
  status.className=''
  if (mode==='draft') {
    download(data)
    status.textContent='Your draft is ready. Check your downloads. Nothing was sent.'
    return
  }
  pending=true
  submit.disabled=true
  form.setAttribute('aria-busy','true')
  label.textContent='Sending…'
  form.querySelectorAll('fieldset').forEach(el=>el.disabled=true)
  try {
    id ||= crypto.randomUUID()
    const result=await fetch('/api/inquiry',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({kind,data,id,website:field('website').value}),
      signal:AbortSignal.timeout(15000)
    })
    const response=await result.json()
    if(result.status===422 && response.errors) {
      form.querySelectorAll('fieldset').forEach(el=>el.disabled=false)
      showErrors(response.errors)
      return
    }
    if (!result.ok || !response.accepted) throw Error()
    sent=true
    status.textContent='Your request has been accepted for email delivery. Thank you.'
    label.textContent='Request submitted'
  } catch {
    status.className='error'
    status.textContent='We couldn’t confirm delivery. Your details are still here. Please try again.'
  } finally {
    pending=false
    form.removeAttribute('aria-busy')
    form.querySelectorAll('fieldset').forEach(el=>el.disabled=false)
    if (!sent) { submit.disabled=false; label.textContent=initialLabel }
  }
})
