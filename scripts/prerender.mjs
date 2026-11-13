// Prerender estático: toma el HTML renderizado por el bundle SSR y lo inyecta en dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const ssrEntry = resolve('dist-ssr/entry-server.js')
const { render } = await import(pathToFileURL(ssrEntry).href)

const html = readFileSync('dist/index.html', 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no encontré <div id="root"></div> en dist/index.html')
writeFileSync('dist/index.html', html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerender: dist/index.html listo')
