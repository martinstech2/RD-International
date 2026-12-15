import { label, link, num, button } from '../ui.js'

function policy(title, intro, topics) {
  return `<article class="wrap section policy">
    <div class="intro-copy">${label('RD International')}<h1>${title}<span class="accent">.</span></h1>
    <p>${intro}</p></div>
    <div class="policy-body">
      <nav aria-label="On this page"><strong>On this page</strong>${topics.map(([heading],i)=>`<a href="#part-${i+1}">${num(i)} &nbsp; ${heading}</a>`).join('')}</nav>
      <div>${topics.map(([heading,text],i)=>`<section id="part-${i+1}"><h2>${heading}</h2><p>${text}</p></section>`).join('')}</div>
    </div>
  </article>`
}
export const privacy = {
  path:'/privacy-policy',title:'Privacy Policy',image:'mirror',
  description:'How this RD International website handles business contact information, freight details, local drafts and website traffic.',
  body:({delivery})=>policy('Privacy policy','This notice describes what happens to information when you visit the site or prepare a business inquiry.',[
    ['Information you enter','The contact and freight forms ask for your name, business contact details, company and inquiry. A freight request can include locations, shipment details and handling requirements. Please leave out payment information, identity documents and confidential cargo records.'],
    ['Drafts and inquiries',delivery ?
      'Submitting a form sends your details through our hosting and email providers, Vercel and Resend, to the RD International inbox. We use them to assess the request, respond and coordinate any next steps you agree to. The site does not maintain a separate inquiry database.' :
      'The forms currently run in draft mode. Your entries stay in your browser. Downloading a draft saves a text file on your device. The website does not send the draft to RD International. You can delete the downloaded file from your device.'],
    ['Website operation','The hosting provider may process technical information such as an IP address, browser details, request time and requested page to serve the website and diagnose errors. The website code uses locally hosted fonts and images and does not install advertising or analytics cookies.'],
    ['Retention',delivery ?
      'Correspondence may remain in our business mailbox while needed for the inquiry, any resulting business relationship and applicable recordkeeping. Service providers may retain operational logs under their own policies.' :
      'We do not receive your draft or keep a server copy. If you share the downloaded file yourself, the recipient will have a separate copy.'],
    ['Privacy questions',delivery ?
      'Use the <a href="/contact?topic=privacy">privacy inquiry form</a> to ask about your information, including access, corrections or deletion. Provide enough context to identify the correspondence.' :
      'A direct privacy contact has not been published yet. This preview does not accept online submissions.']
  ])
}
export const terms = {
  path:'/terms-and-conditions',title:'Terms & Conditions',image:'curve',
  description:'Read the website terms for RD International, including the scope of information, quote requests, carrier inquiries and service agreements.',
  body:()=>policy('Terms &amp; conditions','These terms cover use of the RD International website and its inquiry forms.',[
    ['Using the website','Use this website for legitimate business inquiries. Please give accurate information and only share details you are authorized to provide. Do not interfere with the operation of the site.'],
    ['Service information','Descriptions, photographs and planning examples provide context for a discussion. They do not guarantee capacity, equipment, a particular route, timing or performance. Confirm the scope of work directly with RD International.'],
    ['Freight quotes','Preparing a draft does not transmit a request. A submitted inquiry does not reserve a vehicle or create a confirmed shipment. Rates, dates, responsibilities and any applicable charges must be agreed separately before work begins.'],
    ['Carrier inquiries','Sharing your availability is an introduction. It does not complete onboarding, establish a carrier agreement or guarantee a load. Any specific assignment is subject to separate confirmation.'],
    ['Site content','RD International and the respective rights holders retain their rights to the website materials. Third-party photography and typefaces remain subject to their respective licenses. Read our <a href="/privacy-policy">privacy policy</a> for details on how the site handles information.']
  ])
}
export const missing = {
  path:'/404',title:'Page Not Found',description:'Return to RD International or explore our asset management and freight brokerage services.', image:'highway',
  body:()=>`<section class="wrap section missing">${label('Error 404')}<h1>Page not found.</h1><p>Check the address or use one of the links below.</p>
  <div class="actions">${button('Return home','/','ink')}${link('Our services','/#services')}</div></section>`
}
