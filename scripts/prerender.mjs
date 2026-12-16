import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const output = 'dist'
const origin = 'https://jeymz.dev'
const preview = process.env.PORTFOLIO_PREVIEW === '1' || process.env.GITHUB_EVENT_NAME === 'pull_request'
const template = await readFile(join(output, 'index.html'), 'utf8')
const escape = (text) => text.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])
const root = '<div id="root"></div>'
if (!template.includes(root)) throw new Error('Missing app root in Vite output')

function html(page, markup) {
  const url = page.path !== '/404.html' ? `<link rel="canonical" href="${origin}${escape(page.path)}" />` : ''
  const robots = preview || !page.index ? '<meta name="robots" content="noindex, follow" />' : ''
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escape(page.title)}</title>`)
    .replace(/<meta\s+name="description"[^>]*>/, () => `<meta name="description" content="${escape(page.description)}" />`)
    .replace(/<meta property="og:title"[^>]*>/, () => `<meta property="og:title" content="${escape(page.title)}" />`)
    .replace(/<meta property="og:description"[^>]*>/, () => `<meta property="og:description" content="${escape(page.description)}" />`)
    .replace('</head>', () => `  ${[url, robots].filter(Boolean).join('\n    ')}\n  </head>`)
    .replace(root, () => `<div id="root">${markup}</div>`)
}

const renderOutput = await mkdtemp('.portfolio-render-')
try {
  await build({ build: { ssr: 'src/prerender.jsx', outDir: renderOutput, copyPublicDir: false, rollupOptions: { output: { entryFileNames: 'render.mjs' } } } })
  const { pages, renderPage } = await import(pathToFileURL(resolve(renderOutput, 'render.mjs')).href)
  const routeNames = new Set()
  for (const page of pages) {
    if (routeNames.has(page.path)) throw new Error(`Duplicate route: ${page.path}`)
    routeNames.add(page.path)
    const file = join(output, page.path.slice(1), 'index.html')
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html(page, renderPage(page.path)))
  }
  const notFound = { path: '/404.html', title: 'Page not found | James Catalan', description: 'This portfolio page does not exist.', index: false }
  await writeFile(join(output, '404.html'), html(notFound, renderPage(notFound.path)))
  const configPath = join(output, 'staticwebapp.config.json')
  const config = JSON.parse(await readFile(configPath, 'utf8'))
  config.routes = pages.filter(({ path }) => path !== '/').flatMap(({ path }) => [
    { route: path, rewrite: `${path}/index.html` },
    { route: `${path}/index.html`, redirect: path, statusCode: 301 },
  ])
  if (preview) config.globalHeaders = { ...config.globalHeaders, 'X-Robots-Tag': 'noindex, nofollow' }
  await writeFile(configPath, JSON.stringify(config, null, 2) + '\n')
  const sitemapPath = join(output, 'sitemap.xml')
  if (preview) await rm(sitemapPath, { force: true })
  else await writeFile(sitemapPath, [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.filter(({ index }) => index).map(({ path }) => `  <url><loc>${origin}${escape(path)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n'))
  console.log(`Prerendered ${pages.length} portfolio routes and a 404 page.`)
} finally {
  await rm(renderOutput, { recursive: true, force: true })
}

