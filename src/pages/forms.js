import { forms } from '../fields.js'
import { photo, paths, label, link, icon } from '../ui.js'
function renderField(f) {
  const {name,label,optional,type,options,hint,auto,area,max,wide} = f
  const attrs = `id="${name}" name="${name}" ${optional ? '' : 'required'} aria-describedby="${hint ? name+'-hint ' : ''}${name}-error" ${max ? 'maxlength="'+max+'"' : ''}`
  let control = `<input type="${type || 'text'}" ${attrs} autocomplete="${auto || 'off'}">`
  if(options) control = `<select ${attrs}><option value="">Select ${label.toLowerCase()}</option>
    ${Object.entries(options).map(([key,val])=>`<option value="${key}">${val}</option>`).join('')}</select>`
  if(area) control = `<textarea ${attrs} rows="${optional ? 3 : 5}"></textarea>`
  return `<div class="field ${wide?'wide':''}"><label for="${name}">${label}${optional?' <span>(optional)</span>':''}</label>
    ${control}${hint ? `<p id="${name}-hint" class="hint">${hint}</p>` : ''}
    <p class="error" id="${name}-error"></p></div>`
}
const group = (legend, fields) => `<fieldset><legend>${legend}</legend><div class="field-grid">${fields.map(renderField).join('')}</div></fieldset>`
function renderForm(kind, delivery) {
  const isQuote = kind === 'quote'
  const buttonText = delivery ? (isQuote ? 'Send quote request' : 'Send inquiry') : (isQuote ? 'Download quote request' : 'Download inquiry')
  return `<form id="inquiry" method="post" action="/api/inquiry" data-kind="${kind}" data-mode="${delivery?'email':'draft'}" novalidate>
    <noscript>Enable JavaScript to check your details and use this form.</noscript>
    ${delivery ? '' : `<div class="draft-notice">${icon('file',22)}<p><strong>Draft only</strong> Online delivery isn’t available yet. Download a copy for your records. Nothing is sent to RD International.</p></div>`}
    ${group('Your details',forms[kind].slice(0,4))}
    ${group(isQuote?'Shipment information':'Your inquiry',forms[kind].slice(4))}
    <div aria-hidden="true" class="sr-only"><label for="website">Leave this field empty</label><input type="text" id="website" name="website" tabindex="-1" autocomplete="off"></div>
    <p class="fine">Keep sensitive information out of your request. <a href="/privacy-policy">Privacy policy</a></p>
    <button type="submit" class="btn primary" disabled><span>${buttonText}</span>${icon(delivery?'diagonal':'download')}</button>
    <p id="status" role="status" aria-live="polite" tabindex="-1"></p>
  </form>`
}
function page(kind, delivery) {
  const quote = kind === 'quote'
  return `<div class="wrap section form-layout">
    <section class="form-aside intro-copy">
      ${label(quote?'Freight brokerage':'RD International')}
      <h1>${quote?'Request a freight quote':'Contact us'}<span class="accent">.</span></h1>
      <p>${quote?'Start with the route, cargo and timing. A quote request helps us check what’s possible before you book.':'Tell us about an asset, a shipment or a possible partnership. Choose the inquiry type that best fits your question.'}</p>
      ${quote?link('Have a general question?','/contact'):link('Request a freight quote',paths.quote)}
      <div class="form-image">${photo(quote?'curve':'mirror',{priority:true,sizes:'40vw'})}</div>
    </section>
    ${renderForm(kind,delivery)}
  </div>`
}
export const contact = {
  path:'/contact', title:'Contact Us',form:true,image:'mirror',
  description:'Prepare an inquiry for RD International about asset management, shipping requirements, carrier capacity or a business partnership.',
  body:({delivery})=>page('contact',delivery)
}
export const quote = {
  path:paths.quote, title:'Request a Freight Quote',form:true,image:'curve',
  description:'Prepare a freight quote request with your origin, destination, type of goods, shipment details and any special handling requirements.',
  body:({delivery})=>page('quote',delivery)
}
