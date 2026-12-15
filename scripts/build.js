import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { siteConfig } from '../src/config.js'
import { pages } from '../src/pages/index.js'
import { document } from '../src/document.js'

const config = siteConfig()
const write = (file, content) => writeFile('dist/' + file, content)
await rm('dist', { recursive: true, force: true })
await cp('public', 'dist', { recursive: true })
await mkdir('dist/fonts', { recursive: true })

for (const [name, folder, suffix] of [
  ['instrument-sans', '@fontsource-variable', 'wght'],
  ['dm-sans', '@fontsource-variable', 'wght'],
  ['ibm-plex-mono', '@fontsource', '500']
]) {
  const dir = 'node_modules/' + folder + '/' + name
  await cp(dir + '/files/' + name + '-latin-' + suffix + '-normal.woff2', 'dist/fonts/' + name + '.woff2')
  await cp(dir + '/LICENSE', 'dist/fonts/' + name + '-license.txt')
}

async function bundle(extension, files) {
  const contents = (await Promise.all(files.map(file => readFile('src/' + file + '.' + extension, 'utf8')))).join('\n')
  const digest = createHash('sha256').update(contents).digest('hex').slice(0, 10)
  const file = 'rd-' + digest + '.' + extension
  await write(file, contents)
  return '/' + file
}
const assets = {
  styles: await bundle('css', ['styles/base', 'styles/home', 'styles/pages', 'styles/forms', 'styles/mobile']),
  script: await bundle('js', ['client/site'])
}
await cp('src/fields.js', 'dist/fields.js')
await cp('src/client/form.js', 'dist/form.js')

for (const page of pages) {
  const file = page.path === '/' ? 'index' : page.path.slice(1)
  await write(file + '.html', document(page, config, assets))
}
const urls = pages.filter(p => p.path !== '/404').map(page =>
  '  <url><loc>' + config.origin + page.path + '</loc></url>').join('\n')
await write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n')
await write('robots.txt', 'User-agent: *\n' + (config.indexable ? 'Allow: /\nDisallow: /api/\nSitemap: ' + config.origin + '/sitemap.xml\n' : 'Disallow: /\n'))
console.log('Rendered %d pages including the error page. Indexing %s. Form mode %s.',
  pages.length, config.indexable ? 'enabled' : 'disabled', config.delivery ? 'email' : 'draft')
