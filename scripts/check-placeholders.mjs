// Revisa lo que el cliente todavía no entregó.
//  - textos entre corchetes, por ejemplo "[Cliente 1]" o "[Bio breve: ...]"
//  - el número de WhatsApp (VITE_WHATSAPP_NUMBER) y el endpoint del formulario (VITE_FORM_ENDPOINT)
//  - recuadros de foto que todavía no tienen imagen, el PDF del currículum y los logos en SVG
//  - el material de los proyectos (se genera con npm run images)
//  - decisiones de Paz sin confirmar (scripts/confirmaciones-paz.json)
//  - política de privacidad: que el build tenga la página /privacidad/
//  - SEO que depende del deploy o del cliente: VITE_SITE_URL y og-image
// Uso:
//   node scripts/check-placeholders.mjs            -> revisa dist/ (producción). Sale con 1 si hay pendientes
//                                                     o si el build lleva protecciones de staging (noindex).
//   node scripts/check-placeholders.mjs --staging  -> revisa dist/ de build:staging. Lista lo pendiente SIN fallar
//                                                     por eso, pero falla si el build NO está protegido
//                                                     (falta noindex, robots Disallow: / o trae Plausible).
//   node scripts/check-placeholders.mjs --warn     -> revisa src/ y solo avisa (para desarrollo)
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { loadEnv } from 'vite'

const warnOnly = process.argv.includes('--warn')
const staging = process.argv.includes('--staging')
const root = warnOnly ? 'src' : 'dist'
const exts = new Set(['.html', '.js', '.css', '.ts', '.tsx', '.json', '.xml', '.txt'])

// Corchete que abre con mayúscula y tiene al menos un espacio (texto de frase). No matchea código minificado ([e,t], [Pi++]).
const bracketRe = /\[(?=[^\[\]]* )[A-ZÁÉÍÓÚÑ][^\[\]\n"'`<>{}]{3,}\]/g
// wa.me sin número: termina en la barra o va seguido de ?text=
const waRe = /https:\/\/wa\.me\/(?=["'`)\s?]|$)/g
// Recuadros de imagen que esperan material del cliente (no llevan corchetes).
const imageRe = /Foto de Paz ·[^<"'`]*/g

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
}

if (!existsSync(root)) {
  console.error(`check:placeholders: no existe ${root}/. ${warnOnly ? '' : 'Corré npm run build primero.'}`)
  process.exit(warnOnly ? 0 : 1)
}

const found = []
for (const file of walk(root)) {
  if (!exts.has(extname(file))) continue
  const text = readFileSync(file, 'utf8')
  for (const m of text.matchAll(bracketRe)) found.push({ file, kind: 'placeholder', value: m[0] })
  for (const m of text.matchAll(waRe)) found.push({ file, kind: 'wa.me sin número', value: m[0] })
  if (extname(file) === '.html') for (const m of text.matchAll(imageRe)) found.push({ file, kind: 'imagen pendiente', value: m[0].trim() })
}

// El número de WhatsApp y el endpoint del formulario salen de variables de build (VITE_*): se revisan en el entorno.
{
  const env = loadEnv('production', process.cwd(), 'VITE_')
  if (!env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '')) found.push({ file: '.env', kind: 'wa.me sin número', value: 'falta VITE_WHATSAPP_NUMBER (botones y mensaje de WhatsApp)' })
  if (!env.VITE_FORM_ENDPOINT?.trim()) found.push({ file: '.env', kind: 'formulario', value: 'falta VITE_FORM_ENDPOINT (URL de la Web App de Apps Script; sin ella el formulario no guarda)' })
}

// Logos en SVG: hoy son PNG extraídos del manual (baja resolución). Se piden los tres originales de Paz.
{
  const brand = existsSync('src/assets/brand') ? readdirSync('src/assets/brand') : []
  if (!brand.some((f) => /^paz-.*\.svg$/i.test(f))) found.push({ file: 'src/assets/brand/', kind: 'logos', value: 'faltan los logos originales en SVG de Paz (color, reversa y símbolo); hoy se usan SVG provisorios trazados del manual (src/assets/brand/svg/)' })
}

// Decisiones de Paz que no se ven en el build (scripts/confirmaciones-paz.json)
if (existsSync('scripts/confirmaciones-paz.json')) {
  const conf = JSON.parse(readFileSync('scripts/confirmaciones-paz.json', 'utf8'))
  for (const [k, v] of Object.entries(conf)) {
    if (k.startsWith('_') || v.confirmado === true || v.detectadoPorBuild) continue
    found.push({ file: 'scripts/confirmaciones-paz.json', kind: 'confirmación de Paz', value: v.pendiente ?? k })
  }
}

// Currículum: el botón "Descargar mi currículum" se oculta hasta que exista el PDF.
if (!existsSync('public/cv-paz-frisenberg.pdf')) found.push({ file: 'public/', kind: 'currículum', value: 'falta public/cv-paz-frisenberg.pdf (el botón "Descargar mi currículum" no se muestra)' })

// Material de proyectos: si falta algún archivo, el build sale con los huecos vacíos.
{
  const slides = Object.entries(JSON.parse(readFileSync('src/data/visible-slides.json', 'utf8')))
  const missing = [
    'cruz-del-sur/identidad-800.avif', 'cruz-del-sur/feed-800.avif', 'grow-prevencion/mockup-800.avif',
    'mirey/reel.mp4', 'dermoestetica-city-bell/reel.mp4', 'dermoestetica-city-bell/feed-800.avif', 'balance/mockup-800.avif', 'balance/mockup-320.avif',
    ...slides.flatMap(([slug, visible]) => visible.map((n) => `${slug}/lamina-${n}-800.avif`)),
  ].filter((f) => !existsSync(`src/assets/proyectos/${f}`))
  const hidden = slides.flatMap(([slug, visible]) => [1, 2, 3, 4, 5, 6, 7].filter((n) => !visible.includes(n)).map((n) => `${slug}/lamina-${n}-800.avif`))
    .filter((f) => existsSync(`src/assets/proyectos/${f}`))
  if (hidden.length) found.push({ file: 'src/assets/proyectos/', kind: 'láminas ocultas', value: `${hidden.join(', ')} no debería estar: correr npm run images` })
  if (missing.length) found.push({ file: 'src/assets/proyectos/', kind: 'material de proyectos', value: `faltan ${missing.join(', ')}: copiar los originales a src/assets/originals/clientes/ y correr npm run images` })
}

// Política de privacidad: página propia generada por el prerender.
if (!warnOnly && !existsSync('dist/privacidad/index.html')) found.push({ file: 'dist/', kind: 'privacidad', value: 'falta la página /privacidad/ (la enlazan el pie y el formulario)' })

// SEO que depende de datos del cliente o del deploy.
{
  const env = loadEnv('production', process.cwd(), 'VITE_')
  if (!env.VITE_SITE_URL) found.push({ file: '.env', kind: 'SEO', value: 'falta VITE_SITE_URL (canonical, og:url y sitemap.xml)' })
  const hasOg = existsSync('public') && readdirSync('public').some((f) => /^og-image\.(png|jpe?g|webp)$/i.test(f))
  if (!hasOg) found.push({ file: 'public/', kind: 'SEO', value: 'falta og-image (png, jpg o webp) para og:image' })
}

// Protecciones de staging: un staging indexable es un error, y un staging en producción también.
const problems = []
if (!warnOnly && existsSync('dist/index.html')) {
  const robots = existsSync('dist/robots.txt') ? readFileSync('dist/robots.txt', 'utf8') : ''
  // Todas las páginas indexables (la 404 lleva noindex a propósito)
  const pages = walk('dist').filter((f) => extname(f) === '.html' && !f.endsWith('404.html'))
  const noindex = pages.map((f) => /<meta name="robots" content="noindex/i.test(readFileSync(f, 'utf8')))
  const hasNoindex = noindex.some(Boolean)
  const allNoindex = noindex.every(Boolean)
  const disallowAll = /^Disallow:\s*\/\s*$/m.test(robots)
  const hasPlausible = walk('dist').some((f) => extname(f) === '.js' && readFileSync(f, 'utf8').includes('plausible.io'))
  if (staging) {
    if (!allNoindex) problems.push('hay HTML que no tiene <meta name="robots" content="noindex, nofollow">')
    if (!disallowAll) problems.push('robots.txt no tiene "Disallow: /"')
    if (hasPlausible) problems.push('el build carga Plausible (debe estar desactivado en staging)')
  } else {
    if (hasNoindex) problems.push('el HTML de producción tiene noindex (¿se publicó un build de staging?)')
    if (disallowAll) problems.push('robots.txt de producción tiene "Disallow: /" (¿se publicó un build de staging?)')
  }
}

const unique = [...new Map(found.map((f) => [`${f.kind}|${f.value}`, f])).values()]
const byKind = {}
for (const f of unique) (byKind[f.kind] ||= []).push(f)

if (unique.length === 0 && problems.length === 0) {
  console.log('check:placeholders: sin pendientes.')
  process.exit(0)
}

const label = warnOnly ? 'AVISO' : staging ? 'STAGING (no bloquea)' : 'ERROR'
if (unique.length) {
  console.log(`check:placeholders ${label}: ${unique.length} pendiente(s) del cliente`)
  for (const [kind, items] of Object.entries(byKind)) {
    console.log(`  ${kind} (${items.length})`)
    for (const f of items) console.log(`    - ${f.value}  [${f.file}]`)
  }
}
if (problems.length) {
  console.log(`check:placeholders ERROR: ${staging ? 'el build de staging NO está protegido' : 'el build de producción tiene protecciones de staging'}`)
  for (const p of problems) console.log(`  - ${p}`)
}
process.exit(problems.length || (!warnOnly && !staging && unique.length) ? 1 : 0)
