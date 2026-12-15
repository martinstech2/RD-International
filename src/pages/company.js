import { label, paths, link, photo, innerHero, endcap, num } from '../ui.js'

export const about = {
  path:'/about', title:'About Us', image:'bridge',
  description:'Meet RD International and learn how we bring asset planning and freight brokerage together for businesses, shippers and transportation providers.',
  body:()=> `<section class="about-intro wrap section">
    <div class="intro-copy">${label('About RD International')}<h1>Where planning meets transport<span class="accent">.</span></h1></div>
    <p>RD International works with businesses that manage assets and with the shippers and carriers who move freight. Our role is to coordinate the people, resources and timing behind each decision.</p>
  </section>
  <div class="panorama">${photo('bridge',{priority:true})}</div>
  <section class="wrap section split top-align">
    <div data-reveal>${label('Our role')}<h2>What connects the two services?</h2></div>
    <div class="article" data-reveal>
      <p>A shipment may be booked for Tuesday morning, but the asset needed to load it is already committed elsewhere. The truck arrives on time and still has to wait.</p>
      <p>Asset management helps identify that conflict early. Freight brokerage brings the pickup window, equipment needs and carrier into the same conversation.</p>
      <p>You can work with RD International on either question independently or discuss how the two affect each other.</p>
      ${link('See our approach','/approach')}
    </div>
  </section>
  <section class="mist"><div class="wrap section split">
    <div class="picture" data-reveal>${photo('colleagues',{sizes:'(max-width:760px) 100vw, 45vw'})}</div>
    <div data-reveal>${label('Business relationships')}<h2>Clear expectations on both sides.</h2>
      <p class="lede">A shipper needs to know when to have goods ready. A carrier needs accurate load details and access instructions. The business managing the assets needs to know when they’ll be available again.</p>
      <p>We put those expectations in the open so each person can make a commitment they can keep.</p>
    </div>
  </div></section>` + endcap('Let’s talk about your operation.','Contact us','/contact')
}

const decisions = [
  ['Define the requirement','Start with the outcome and the deadline. Identify which parts of the request are fixed, who makes the decision and which details still need checking.','A shipment needs to arrive before the receiving team finishes its shift.'],
  ['Check the fit','Compare resource availability, timing, site access and handling needs. Establish what would have to change for each option to work.','The pickup site can load only one vehicle at a time. An earlier slot could protect the delivery window.'],
  ['Agree on the handoff','Confirm responsibilities and set a point at which a delay needs to be raised. Make sure the next person in the chain knows what to expect.','If loading starts late, the pickup contact alerts the carrier and the receiving team can reconsider the slot.'],
  ['Review what happened','Compare the agreed plan with actual use, wait time and completion. Ask which change would make a repeat job easier.','The next booking includes time for loading before the truck is due to depart.']
]
export const approach = {
  path:'/approach',title:'Our Approach to Operational Coordination',image:'bend',
  description:'Follow RD International’s process for planning asset use, matching freight requirements, confirming handoffs and reviewing operational performance.',
  body:()=>innerHero('Our approach','From request to review','A practical way to decide what can move, who needs to act and when to revisit the plan.','bend') + `
  <section class="wrap section approach-body">
    <div class="approach-head" data-reveal>${label('The working process')}<h2>Four decisions behind a shipment.</h2>
    <p>The example below follows a delivery with a fixed receiving window.</p></div>
    <ol class="timeline">${decisions.map(([title,body,example],i)=>`<li data-reveal>
      <span class="num">${num(i)}</span>
      <div><h3>${title}</h3><p>${body}</p></div>
      <aside><span class="mini">Delivery example</span><p>${example}</p></aside>
    </li>`).join('')}</ol>
  </section>
  <section class="ink-panel"><div class="wrap section split top-align">
    <div>${label('Operational performance')}<h2>What’s worth measuring?</h2></div>
    <dl class="metrics">${[
      ['Asset use','How much reserved time was actually needed?'],
      ['Waiting time','Where did people or equipment have to wait, and why?'],
      ['Timing','Did the handoff happen inside the agreed window?']
    ].map(([name,detail])=>`<div><dt>${name}</dt><dd>${detail}</dd></div>`).join('')}</dl>
  </div></section>` + endcap('Where is your plan getting stuck?','Talk to us','/contact')
}

const examples = [
  ['Retail & wholesale','Store delivery','Replenishment schedules often depend on a short receiving window. Provide the quantity per location and tell us if deliveries need to arrive in a particular order.','Receiving hours, pallet configuration and site access.','goods'],
  ['Manufacturing','Production supply','Work back from the time materials are needed on the line. Include loading time and the availability of shared equipment at both locations.','Production deadline, packaging and unloading method.','lift'],
  ['Distribution','Dock scheduling','A late inbound load can delay a second shipment. Identify any outgoing order that depends on the arrival and who can adjust the dock schedule.','Appointment references, transfer time and outbound cutoffs.','apron'],
  ['Industrial goods','Handling requirements','A shipment’s footprint can matter as much as its weight. Describe any pieces that cannot be stacked or need particular loading arrangements.','Unit dimensions, weight and handling restrictions.','trailer']
]
export const industries = {
  path:'/industries',title:'Freight and Asset Planning by Industry', image:'aisle',
  description:'Explore shipping considerations for retail, manufacturing, distribution and industrial goods. Prepare a useful brief for your freight or asset inquiry.',
  body:()=>`<section class="industries-head ink-panel">
    <div class="wrap split"><div class="intro-copy">${label('Industries')}<h1>Every load has its own timing<span class="accent">.</span></h1>
      <p>Explore common planning questions by sector. We review each request against the route, equipment and timing before confirming availability.</p>
    </div><div class="industry-cover">${photo('aisle',{priority:true,sizes:'(max-width:760px) 100vw, 45vw'})}</div></div>
  </section>
  <section class="wrap section industries-list">
    ${label('Planning by sector')}<h2>What to include in your brief.</h2>
    ${examples.map(([name,task,body,focus,img],i)=>`<article data-reveal>
      <div class="industry-crop">${photo(img,{sizes:'(max-width:760px) 100vw, 24vw'})}</div>
      <div><span class="mini">${num(i)} &nbsp; / &nbsp; ${task}</span><h3>${name}</h3><p>${body}</p></div>
      <aside><b>Details to share</b><p>${focus}</p></aside>
    </article>`).join('')}
  </section>` + endcap('Have a different requirement?','Discuss your shipment',paths.shipperForm)
}
