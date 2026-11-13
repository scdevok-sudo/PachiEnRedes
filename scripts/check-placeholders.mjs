// Falla si el build de producción conserva placeholders del cliente:
//  - textos entre corchetes, por ejemplo "[Cliente 1]" o "[Bio breve: ...]"
//  - el href https://wa.me/ sin número
// Uso:
//   node scripts/check-placeholders.mjs          -> revisa dist/ y sale con código 1 si hay pendientes
//   node scripts/check-placeholders.mjs --warn   -> revisa src/ y solo avisa (para desarrollo)
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'
import { loadEnv } from 'vite'

const warnOnly = process.argv.includes('--warn')
const root = warnOnly ? 'src' : 'dist'
const exts = new Set(['.html', '.js', '.css', '.ts', '.tsx', '.json', '.xml', '.txt'])

// Corchete que abre con mayúscula y tiene al menos un espacio (texto de frase). No matchea código minificado ([e,t], [Pi++]).
const bracketRe = /\[(?=[^\[\]]* )[A-ZÁÉÍÓÚÑ][^\[\]\n"'`<>{}]{3,}\]/g
// wa.me sin número: termina en la barra o va seguido de ?text=
const waRe = /https:\/\/wa\.me\/(?=["'`)\s?]|$)/g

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
}

// El href de WhatsApp se arma en runtime con template string, así que el número se revisa en su fuente.
{
  const site = readFileSync('src/data/site.ts', 'utf8')
  if (/whatsappNumber:\s*''/.test(site)) found.push({ file: 'src/data/site.ts', kind: 'wa.me sin número', value: "whatsappNumber: ''" })
}

// SEO que depende de datos del cliente o del deploy.
{
  const env = loadEnv('production', process.cwd(), 'VITE_')
  if (!env.VITE_SITE_URL) found.push({ file: '.env', kind: 'SEO', value: 'falta VITE_SITE_URL (canonical, og:url y sitemap.xml)' })
  const hasOg = existsSync('public') && readdirSync('public').some((f) => /^og-image\.(png|jpe?g|webp)$/i.test(f))
  if (!hasOg) found.push({ file: 'public/', kind: 'SEO', value: 'falta og-image (png, jpg o webp) para og:image' })
}

const unique = [...new Map(found.map((f) => [`${f.file}|${f.value}`, f])).values()]
if (unique.length === 0) {
  console.log('check:placeholders: sin pendientes.')
  process.exit(0)
}

const label = warnOnly ? 'AVISO' : 'ERROR'
console.log(`check:placeholders ${label}: ${unique.length} pendiente(s) del cliente`)
for (const f of unique) console.log(`  [${f.kind}] ${f.file}: ${f.value}`)
process.exit(warnOnly ? 0 : 1)
