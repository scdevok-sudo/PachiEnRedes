// Prerender estático: inyecta el HTML renderizado por el bundle SSR en dist/index.html
// y completa el <head> de SEO a partir de VITE_SITE_URL (canonical, og:url, sitemap, robots).
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
// En staging no hay canonical, og:url ni sitemap: el sitio no debe indexarse.
const staging = !!env.VITE_STAGING
const siteUrl = staging ? '' : (env.VITE_SITE_URL || '').replace(/\/+$/, '')
const { render, renderPrivacy, renderNotFound, buildHeadTags, buildJsonLd, buildPrivacyDocument, buildNotFoundDocument, privacy } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

let html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no encontré <div id="root"></div> en dist/index.html')
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)

const ogFile = existsSync('public') ? readdirSync('public').find((f) => /^og-image\.(png|jpe?g|webp)$/i.test(f)) : undefined
// /privacidad/ y 404.html: mismos íconos, CSS y fuentes que la portada; sin la precarga del retrato ni scripts.
const assetLinks = (html.slice(0, html.indexOf('</head>')).match(/<link [^>]*>/g) ?? []).filter((l) => !/as="image"|modulepreload/.test(l))

const tags = buildHeadTags({ siteUrl: siteUrl || undefined, ogFile, staging })
tags.push(`<script type="application/ld+json">${buildJsonLd(siteUrl || undefined).replace(/</g, '\\u003c')}</script>`)
html = html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
writeFileSync('dist/index.html', html)
mkdirSync(`dist${privacy.href}`, { recursive: true })
writeFileSync(`dist${privacy.href}index.html`, buildPrivacyDocument({ body: renderPrivacy(), assetLinks, siteUrl: siteUrl || undefined, ogFile, staging }))
writeFileSync('dist/404.html', buildNotFoundDocument({ body: renderNotFound(), assetLinks }))

if (staging) {
  writeFileSync('dist/robots.txt', 'User-agent: *\nDisallow: /\n')
  console.log('prerender: STAGING (noindex, nofollow, robots Disallow: /, sin sitemap ni canonical)')
} else if (siteUrl) {
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n  <url><loc>${siteUrl}${privacy.href}</loc></url>\n</urlset>\n`)
  const robots = readFileSync('dist/robots.txt', 'utf8').trimEnd()
  writeFileSync('dist/robots.txt', `${robots}\nSitemap: ${siteUrl}/sitemap.xml\n`)
} else {
  console.warn('prerender: falta VITE_SITE_URL, no se generan canonical, og:url ni sitemap.xml')
}
rmSync('dist-ssr', { recursive: true, force: true })
console.log(`prerender: dist/index.html y dist${privacy.href}index.html listos`)
