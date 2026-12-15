const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const header = $('.header')
const toggle = $('.nav-toggle')
const services = $('.services-toggle')
const dropdown = $('.dropdown')
const mobile = matchMedia('(max-width: 1000px)')
const expanded = el => el.getAttribute('aria-expanded') === 'true'
const set = (el, open) => el.setAttribute('aria-expanded', String(open))
function mobileNav(open) {
  set(toggle,open)
  toggle.setAttribute('aria-label',open ? 'Close navigation' : 'Open navigation')
  header.classList.toggle('show-nav',open)
  document.body.classList.toggle('nav-open',open)
  if (!open) set(services,false)
}
toggle.addEventListener('click',()=>{
  mobileNav(!expanded(toggle))
  if (expanded(toggle)) $('.primary-nav a').focus()
})
let openedByHover = false
services.addEventListener('click',event=>{
  clearTimeout(closeTimer)
  const pin = event.detail > 0 && !mobile.matches && openedByHover
  set(services,pin || !expanded(services))
  openedByHover = false
})
mobile.addEventListener('change',()=>mobileNav(false))
let closeTimer
dropdown.addEventListener('pointerenter',e=>{
  if (mobile.matches || e.pointerType !== 'mouse') return
  clearTimeout(closeTimer)
  closeTimer = setTimeout(()=>{ if(!expanded(services)) { openedByHover=true; set(services,true) } },130)
})
services.addEventListener('pointerdown',()=>clearTimeout(closeTimer))
dropdown.addEventListener('pointerleave',()=>{
  clearTimeout(closeTimer)
  if (!mobile.matches && !$('.menu').contains(document.activeElement)) {
    closeTimer = setTimeout(()=>set(services,false),180)
  }
})
document.addEventListener('click',e=>{
  if (!dropdown.contains(e.target)) set(services,false)
  if (e.target.closest('a') || !header.contains(e.target)) mobileNav(false)
})
document.addEventListener('focusin',e=>{
  if (!dropdown.contains(e.target)) set(services,false)
  if (!header.contains(e.target)) mobileNav(false)
})
document.addEventListener('keydown',e=>{
  if (e.key !== 'Escape') return
  clearTimeout(closeTimer)
  if (expanded(services)) {
    set(services,false)
    services.focus()
  } else if (expanded(toggle)) {
    mobileNav(false)
    toggle.focus()
  }
})
window.addEventListener('pageshow',()=>mobileNav(false))

// Load additional photography only on demand. Ignore out-of-order decodes.
function gallery(selector) {
  const panels = all(selector)
  let pending = 0
  return async function show(index) {
    const current = ++pending
    const target = panels[index]
    const lazy = target.querySelector('template')
    if (lazy) {
      const img = lazy.content.querySelector('img')
      img.loading = 'eager'
      lazy.replaceWith(img)
    }
    const image = target.querySelector('img')
    await image.decode().catch(()=>{})
    if (pending !== current || !image.naturalWidth) return false
    panels.forEach((panel,i)=>{
      panel.classList.toggle('current',i===index)
      panel.setAttribute('aria-hidden',String(i!==index))
    })
    return true
  }
}
if ($('.hero')) {
  const chooseScene = gallery('.scene')
  const photos = all('.scene')
  let index = 0
  async function step(amount) {
    index = (index + amount + photos.length) % photos.length
    if (!await chooseScene(index)) return
    $('.gallery-count b').textContent = String(index+1).padStart(2,'0')
    $('.progress i').style.transform = 'translateX(' + index*100 + '%)'
    $('#scene-label').textContent = photos[index].querySelector('img').alt + ', photograph ' + (index+1) + ' of ' + photos.length
  }
  $('.prev').addEventListener('click',()=>step(-1))
  $('.next').addEventListener('click',()=>step(1))
  const chooseSector = gallery('.sector-image')
  all('.choices details').forEach((item,i)=>{
    item.addEventListener('toggle',()=>{ if (item.open && !all('.sector-image')[i].classList.contains('current')) chooseSector(i) })
  })
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if (!entry.isIntersecting) return
      entry.target.classList.add('reveal')
      io.unobserve(entry.target)
    })
  },{rootMargin:'0px 0px 40px'})
  requestAnimationFrame(()=>all('[data-reveal]').forEach(el=>io.observe(el)))
}
