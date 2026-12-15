import { photo, paths, label, button, link, icon, num } from '../ui.js'

const scenes = [
  ['highway','Road transport'],
  ['yard','Asset coordination'],
  ['vessel','Cargo movement']
]
const divisions = [
  ['Asset management', 'terminal', paths.assets, 'See what’s available, where demand overlaps and who can approve a change of plan.', 'layers'],
  ['Freight brokerage', 'dusk', paths.freight, 'Find a carrier for your shipment or discuss the routes and equipment you have available.', 'truck']
]
const sectors = [
  ['Retail & wholesale','stock','Receiving windows, pallet counts and replenishment dates shape the delivery plan.'],
  ['Manufacturing','handling','Work back from a production run to plan material arrivals and check equipment availability.'],
  ['Distribution','dock','Coordinate inbound trucks and outbound orders around the space and time available at the dock.'],
  ['Industrial goods','stacks','Start with dimensions, weight and lifting requirements to check how a load can be handled.']
]
function hero() {
  return `<section class="hero ink-panel" aria-labelledby="headline">
    <div class="scenes" role="group" aria-label="Transport photography">
      ${scenes.map(([name],i)=>`<div class="scene ${i===0?'current':''}" aria-hidden="${i!==0}">${photo(name,{priority:!i,deferred:!!i})}</div>`).join('')}
    </div>
    <div class="wrap hero-content">
      <div class="intro-copy">
        ${label('Asset management &amp; freight brokerage')}
        <h1 id="headline">Assets managed<span>.</span><br>Freight in motion<span>.</span></h1>
        <p>RD International helps businesses put their assets to work and connects shippers with carriers for each move.</p>
        <div class="actions">${button('Explore our services','#services','primary','down')}${button('Request a freight quote',paths.quote,'outline')}</div>
      </div>
    </div>
    <div class="wrap hero-foot">
      <div class="gallery-controls">
        <button class="round prev" aria-label="Previous photograph">${icon()}</button>
        <button class="round next" aria-label="Next photograph">${icon()}</button>
        <span class="gallery-count" aria-hidden="true"><b>01</b><span class="progress"><i></i></span>03</span>
        <span class="sr-only" aria-live="polite" id="scene-label">Road transport, photograph 1 of 3</span>
      </div>
      <a class="scroll" href="#services">Scroll to explore ${icon('down',17)}</a>
    </div>
  </section>`
}

function services() {
  return `<section class="wrap home-services section" id="services">
    <div class="heading-pair" data-reveal>
      <div>${label('What we do')}<h2>Our services<span class="accent">.</span></h2></div>
      <p>We bring two decisions together. Which assets are ready for the work ahead, and who can move the freight when it’s ready?</p>
    </div>
    <div class="divisions">${divisions.map(([title,img,url,body,glyph],i)=>`<a href="${url}" data-reveal class="division">
      <div class="division-image">${photo(img,{sizes:'(min-width: 800px) 45vw, 100vw'})}<span class="division-symbol">${icon(glyph,29)}</span></div>
      <div class="division-head"><h3>${title}</h3><span class="round">${icon('diagonal',24)}</span></div><p>${body}</p>
    </a>`).join('')}</div>
  </section>`
}

function principles() {
  const items = [
    ['Start with the constraints','A collection window, a shared asset or a loading restriction can determine the entire plan. We ask about those details first.'],
    ['Agree on each handoff','Decide who confirms availability, who receives the shipment and who needs to know if the timing changes.'],
    ['Review the outcome','Compare planned use with actual use and agreed times with actual arrivals. The gaps tell us what to adjust next time.']
  ]
  return `<section class="process ink-panel"><div class="wrap section split">
    <div data-reveal>${label('Why RD International')}<h2>One plan for both sides of the move<span class="accent">.</span></h2>
    ${link('Our approach','/approach')}</div>
    <div class="steps" data-reveal>${items.map(([name,body],i)=>`<details name="process" ${i===0?'open':''}>
      <summary><span class="num">${num(i)}</span>${name}${icon('plus',22)}</summary><p>${body}</p></details>`).join('')}</div>
    </div></section>`
}

function industries() {
  return `<section class="wrap section industry-feature split">
    <div class="sector-photos" aria-hidden="true" data-reveal>
      ${sectors.map(([,image],i)=>`<div class="sector-image ${i ? '' : 'current'}">${photo(image,{sizes:'(min-width: 800px) 44vw, 100vw',deferred:!!i})}</div>`).join('')}
    </div>
    <div data-reveal>${label('Industry needs')}<h2>What shapes a shipment<span class="accent">.</span></h2>
      <div class="choices">${sectors.map(([sector,,copy],i)=>`<details name="industry" ${i ? '' : 'open'}>
        <summary>${sector}${icon('plus',20)}</summary><p>${copy}</p></details>`).join('')}</div>
      ${link('Explore industries','/industries')}
    </div></section>`
}
function partners() {
  return `<section class="partnership"><div class="wrap section" data-reveal>
    ${label('Work with us')}<h2>What’s your next move<span class="accent">?</span></h2>
    <div class="part-links"><div><h3>Shipping freight</h3><p>Share the pickup and delivery locations, load details and timing. We’ll review the route and requirements before quoting.</p>
    ${button('Request a freight quote',paths.quote,'ink')}</div>
    <div><h3>Offering capacity</h3><p>Let us know where you run, the equipment you operate and when you have space for another load.</p>
    ${button('Carrier partnerships',paths.carrier,'ink-outline')}</div></div>
  </div></section>`
}
export const home = {
  path:'/', title:'Asset Management & Freight Brokerage',
  description:'Plan asset use, coordinate freight and connect with carriers through RD International. Explore our services or prepare a freight quote request.',
  image:'highway', theme:'home',
  body:()=> hero() + services() + principles() + industries() + partners()
}
