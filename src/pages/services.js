import { photo, label, icon, paths, rows, innerHero, endcap, button, link } from '../ui.js'

const assetSteps = [
  ['Availability','Identify the assets in scope, where they’re needed and who can release them for use.'],
  ['Allocation','Match requests to available time. Flag competing priorities while there’s still room to adjust.'],
  ['Utilization','Compare booked time with actual use. A long reservation can hide a short job and hours of idle time.'],
  ['Review','Record why the plan changed and agree on a next step with the person responsible.']
]
function example() {
  return `<figure class="planning-chart" data-reveal>
    <figcaption><span class="mini">Planning example</span><strong>One asset, two requests</strong></figcaption>
    <div class="schedule" aria-hidden="true">
      <div class="ticks"><span>08:00</span><span>12:00</span><span>16:00</span></div>
      <div class="slots"><div class="slot a">Team A</div><div class="slot b">Team B</div><div class="overlap"></div></div>
      <div class="key"><b></b>Overlapping requests</div>
    </div>
    <p>Team A needs the asset from 8 am to noon. Team B needs it from 11 am to 3 pm. Moving the second start to noon would resolve the conflict if the handoff takes no extra time.</p>
  </figure>`
}
export const assets = {
  path:paths.assets, title:'Operational Asset Management', service:'Asset management', image:'bays',
  description:'Explore asset oversight, allocation and utilization planning. See how to identify competing requests, agree on priorities and review actual use.',
  body:()=>innerHero('Our services','Asset management','Know what’s available, who needs it and how the next decision affects the work already planned.','bays',button('Discuss your assets',paths.assetForm)) + `
  <section class="wrap section split top-align">
    <div class="stick">${label('Operational oversight')}<h2>Make availability part of the plan.</h2>
      <p class="lede">An asset can be idle and still unavailable. It may be reserved, awaiting release or needed at a different location. We start by identifying which of those constraints matters.</p>
    </div>
    ${rows(assetSteps)}
  </section>
  <section class="ink-panel"><div class="wrap section split">
    <div data-reveal>${label('Coordination')}<h2>Spot a conflict before work begins.</h2><p class="lede">When two teams request the same resource, moving a start time can be simpler than finding a replacement. The key is knowing who can agree to that change and whether the next deadline still holds.</p></div>
    ${example()}
  </div></section>
  <section class="wrap section split">
    <div class="picture" data-reveal>${photo('review',{sizes:'50vw'})}</div>
    <div data-reveal>${label('Performance review')}<h2>Look beyond the utilization figure.</h2>
      <p class="lede">An idle period might be a useful buffer between jobs. Repeated delays at the same handoff deserve a closer look. Reviewing the reason behind each gap helps you decide where to change the schedule.</p>
      ${link('How we work','/approach')}</div>
  </section>` + endcap('Which assets need attention?','Start an asset inquiry',paths.assetForm)
}

const loadQuestions = [
  ['What is moving?','Tell us what the goods are, how they’re packed, the number of pieces and the total weight. Include dimensions and units.'],
  ['Where does it need to go?','Provide pickup and delivery locations, including postal codes. Mention site access, loading equipment and any appointment rules.'],
  ['Which dates are fixed?','Give the earliest collection time and the required arrival window. Note the time zone at each location and which times are flexible.']
]
export const freight = {
  path:paths.freight,title:'Freight Brokerage for Shippers and Carriers',service:'Freight brokerage',image:'sunset',
  description:'Connect with RD International about shipping requirements or carrier capacity. Prepare a freight quote request and discuss routes, load details and timing.',
  body:()=>innerHero('Our services','Freight brokerage','We bring shippers and carriers together around the details that determine whether a load can move.','sunset',
    `<nav aria-label="Freight options" class="actions">${button('For shippers','#shippers','primary','down')}${button('For carriers','#carriers','outline','down')}</nav>`) + `
  <section class="wrap section split top-align" id="shippers">
    <div class="stick">${label('For shippers')}<h2>A quote starts with the load.</h2>
      <p class="lede">Send a shipment brief so we can check the route, handling needs and available capacity. If you’re planning regular shipments, include their frequency.</p>
      ${button('Request a freight quote',paths.quote,'ink')}
    </div>${rows(loadQuestions)}
  </section>
  <section class="mist"><div class="wrap section split">
    <div class="picture paperwork" data-reveal>${photo('paperwork')}</div>
    <div data-reveal>${label('Shipment planning')}<h2>What happens after a request?</h2>
      <p class="lede">We review the route and timing with you, then look for a carrier whose equipment and schedule fit. We confirm the scope and price with you before arranging a move.</p>
      <p>If a collection time changes, the shipper, driver and receiving site may all need a new plan. Agreeing on a contact at each stop makes that conversation faster.</p>
      ${link('Ask about a route',paths.shipperForm)}</div>
  </div></section>
  <section class="ink-panel carrier-panel" id="carriers">
    <div class="wrap section split">
      <div data-reveal>${label('For carriers')}<h2>Tell us where you run.</h2>
        <p class="lede">Introduce your business with the routes you prefer, the equipment you operate and the dates you have capacity. Include any limits on load size or handling.</p>
        <p>We’ll discuss the fit and any onboarding requirements before a load is agreed. Keep sensitive documents out of the initial inquiry.</p>
        ${button('Share your capacity',paths.carrierForm)}
      </div>
      <div class="picture" data-reveal>${photo('capacity',{sizes:'(max-width:760px) 100vw, 44vw'})}</div>
    </div>
  </section>
  <section class="wrap section split top-align">
    <div>${label('Before you book')}<h2>Freight questions.</h2></div>
    <div class="choices faq">${[
      ['Can you cover my route?', 'Coverage depends on the origin, destination, dates and load requirements. Include both endpoints and ask us to check the route before committing to a delivery date.'],
      ['Do I need to choose a freight mode?', 'No. You can describe the shipment and select “Help me decide” on the request form. If you need a full truckload, shared space or expedited timing, mention it for review.'],
      ['Does a quote request book a truck?', 'No. A booking requires separate agreement on the carrier, price, dates and shipment terms.'],
      ['What if I have recurring capacity?', 'Send your regular routes, preferred days and vehicle details through the carrier inquiry. We can discuss how that capacity fits upcoming needs.']
    ].map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div>
  </section>`
}
