import { photos } from './photos.js'

const glyphs = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  diagonal: 'M5 19 19 5M6 5h13v13',
  down: 'M12 3v18m-7-7 7 7 7-7',
  chevron: 'm5 9 7 7 7-7',
  plus: 'M3 12h18M12 3v18',
  layers: 'm2 7 10-5 10 5-10 5-10-5Zm0 5 10 5 10-5M2 17l10 5 10-5',
  truck: 'M5 18H2V5h12v13H9m5-10h4l4 5v5h-2m-4 0h-2m-5 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm11 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm-3-9v4h5',
  route: 'M6 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5Zm12 15a2.5 2.5 0 1 0 0-5 2.5 2.5 0 1 0 0 5ZM8.5 4.5H17a3.75 3.75 0 0 1 0 7.5H7a3.75 3.75 0 0 0 0 7.5h8.5',
  check: 'm3 12 6 6L21 6',
  file: 'M5 2h10l4 4v16H5zM9 11h6m-6 4h6M14 2v5h5',
  focus: 'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5m13-4a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  download: 'M12 2v14m-5-5 5 5 5-5M3 16v5h18v-5'
}
export const icon = (key = 'arrow', size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key]}"/></svg>`

export const wordmark = `<a href="/" class="brand" aria-label="RD International home">
  <svg viewBox="0 0 111 47" fill="currentColor" aria-hidden="true">
    <path fill-rule="evenodd" d="M10 2h34q17 0 13 16-2 9-13 12l9 15H36L24 22h13q5 0 6-5t-4-5H22l-7 33H1z"/>
    <path d="M66 2h22c17 0 24 8 21 22-3 14-15 21-31 21H56l7-32h14l-5 21h9c7 0 12-4 13-11 2-7-2-11-9-11H64z"/>
    <path fill="var(--accent)" d="M66 2h16L71 45H56z"/>
  </svg><span>International</span></a>`

export function photo(name, { priority = false, sizes = '100vw', deferred = false } = {}) {
  const [w, h, small, alt] = photos[name]
  const url = '/images/' + name
  const set = small ? `srcset="${url}-sm.webp 800w, ${url}.webp ${w}w" sizes="${sizes}"` : ''
  const tag = `<img class="photo image-${name}" ${set} src="${url}.webp" alt="${alt}" width="${w}" height="${h}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
  if (name === 'highway') {
    return `<picture>
      <source media="(max-width:520px)" srcset="/images/highway-mobile.webp">
      <source media="(min-width:1001px) and (max-width:1540px) and (max-resolution:1.2dppx)" srcset="/images/highway-md.webp">
      ${tag}
    </picture>`
  }
  return deferred ? '<template>' + tag + '</template>' : tag
}

export const label = text => `<span class="label"><i aria-hidden="true"></i>${text}</span>`
export const button = (title, url, type = 'primary', glyph = 'diagonal') =>
  `<a href="${url}" class="btn ${type}">${title} ${icon(glyph)}</a>`
export const link = (title, url) => `<a class="text-link" href="${url}">${title}${icon('arrow',18)}</a>`
export const num = n => String(n + 1).padStart(2, '0')
export const paths = {
  assets: '/asset-management', freight: '/freight-brokerage', shipper: '/freight-brokerage#shippers',
  carrier: '/freight-brokerage#carriers', quote: '/request-a-quote',
  assetForm: '/contact?topic=assets', carrierForm: '/contact?topic=carrier',
  shipperForm: '/contact?topic=shipping', partnerForm: '/contact?topic=partnership'
}
export function endcap(title, action, url, tag = 'Get in touch') {
  return `<section class="endcap"><div class="wrap" data-reveal>
    <div>${label(tag)}<h2>${title}</h2></div>${button(action, url, 'ink')}
    </div></section>`
}
export function rows(items) {
  return `<ol class="rows">${items.map(([name, body], i) =>
    `<li data-reveal><span class="num">${num(i)}</span><div><h3>${name}</h3><p>${body}</p></div></li>`).join('')}</ol>`
}
export function innerHero(eyebrow, title, paragraph, image, action = '') {
  return `<section class="inner-hero ink-panel">
    ${photo(image,{priority:true})}<div class="wrap intro-copy">${label(eyebrow)}
    <h1>${title}<span class="accent">.</span></h1><p>${paragraph}</p>${action}</div></section>`
}
