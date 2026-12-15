import { wordmark, icon, button, paths } from './ui.js'
import { photos } from './photos.js'

const services = [
  ['Asset management', paths.assets, 'layers'],
  ['Freight brokerage', paths.freight, 'truck']
]
const company = [['About us', '/about'], ['Our approach', '/approach'], ['Industries','/industries'], ['Contact us', '/contact']]
const partners = [['For shippers', paths.shipper], ['For carriers', paths.carrier], ['Request a quote', paths.quote]]
const legal = [['Privacy policy', '/privacy-policy'],['Terms &amp; conditions','/terms-and-conditions']]
const links = list => list.map(([name, url]) => `<a href="${url}">${name}</a>`).join('')
function header(path) {
  const current = target => target === path ? 'aria-current="page"' : ''
  return `<a class="skip" href="#main">Skip to content</a>
  <header class="header" id="top">
    <div class="wrap navbar">
      ${wordmark}
      <nav class="primary-nav" id="site-nav" aria-label="Main">
        <a href="/" ${current('/')}>Home</a>
        <div class="dropdown">
          <button aria-expanded="false" aria-controls="services-menu" class="services-toggle ${services.some(([,url])=>url===path) ? 'active' : ''}">Services ${icon('chevron',14)}</button>
          <div id="services-menu" class="menu">
            ${services.map(([name, url, glyph])=>`<a href="${url}" ${current(url)}>${icon(glyph,23)}${name}${icon('diagonal',15)}</a>`).join('')}
            <div>${links(partners.slice(0,2))}</div>
          </div>
        </div>
        ${[company[2],company[1],company[0],company[3]].map(([name,url])=>`<a href="${url}" ${current(url)}>${name}</a>`).join('')}
      </nav>
      ${button('Request a quote', paths.quote, 'nav-cta')}
      <button class="nav-toggle" aria-label="Open navigation" aria-controls="site-nav" aria-expanded="false"><span></span><span></span></button>
    </div>
  </header>`
}

function footer() {
  return `<footer class="footer">
    <div class="wrap">
      <div class="foot-grid"><div>${wordmark}<p>Asset management<br>and freight brokerage</p></div>
        <div><h2>Services</h2>${links(services)}</div>
        <div><h2>Partnerships</h2>${links(partners)}</div>
        <div><h2>Company</h2>${links(company)}</div>
      </div>
      <div class="foot-line"><span>© ${new Date().getUTCFullYear()} RD International</span>${links(legal)}
      <a href="#top" class="up">Back to top ${icon('down',16)}</a></div>
    </div>
  </footer>`
}

export function document(page, config, assets) {
  const {origin,indexable} = config
  const {path,title,description,image,body,service,form} = page
  const url = origin + path
  const fullTitle = title + ' | RD International'
  const htmlTitle = fullTitle.replaceAll('&','&amp;')
  const share = origin + '/images/' + image + '.webp'
  const org = { '@type':'Organization', '@id':origin + '/#organization', name:'RD International', url:origin + '/' }
  const graph = [org, {
    '@type':path === '/about' ? 'AboutPage' : path === '/contact' ? 'ContactPage' : 'WebPage',
    name:fullTitle, url, description, about: { '@id':org['@id'] }
  }]
  if (service) graph.push({ '@type':'Service', serviceType:service, name:service, provider:{'@id':org['@id']}, description, url })
  const json = JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${htmlTitle}</title><meta name="description" content="${description}">
<meta name="robots" content="${indexable && path !== '/404' ? 'index,follow' : 'noindex,nofollow'}">
<link rel="canonical" href="${url}"><meta name="theme-color" content="#0b1c26">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<meta property="og:title" content="${htmlTitle}"><meta property="og:description" content="${description}">
<meta property="og:type" content="website"><meta property="og:site_name" content="RD International">
<meta property="og:url" content="${url}"><meta property="og:image" content="${share}">
<meta property="og:image:alt" content="${photos[image][3]}">
<meta name="twitter:card" content="summary_large_image">
${path==='/' ? '<link rel="preload" href="/images/highway-mobile.webp" as="image" media="(max-width:520px)" fetchpriority="high">' : ''}
<link rel="preload" as="font" type="font/woff2" crossorigin href="/fonts/instrument-sans.woff2">
<link rel="stylesheet" href="${assets.styles}">
<script type="application/ld+json">${json}</script>
<script type="module" src="${assets.script}"></script>${form ? '<script type="module" src="/form.js"></script>' : ''}
</head><body class="${page.theme || ''}">
${header(path)}
<main id="main" tabindex="-1">${body(config)}</main>
${footer()}
</body></html>`
}
