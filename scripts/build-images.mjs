// npm run images
// Genera las variantes del retrato del hero desde src/assets/originals/paz-retrato-color.png:
//  - a color, con el canal alfa intacto (el fondo lo pone el panel ciruela del sitio)
//  - AVIF y WebP en 640, 960 y 1280 px de ancho
//  - sin metadatos (sharp los descarta por defecto: EXIF, ubicación, ICC)
// El original queda en src/assets/originals/ (ignorado por git).
import { mkdirSync, existsSync, statSync } from 'node:fs'
import sharp from 'sharp'

const SRC = 'src/assets/originals/paz-retrato-color.png'
const OUT = 'src/assets/hero'
const WIDTHS = [640, 960, 1280]

if (!existsSync(SRC)) {
  console.error(`images: falta ${SRC}. Las variantes ya generadas están en ${OUT}/ y se commitean; el original no.`)
  process.exit(1)
}
mkdirSync(OUT, { recursive: true })

const kb = (f) => (statSync(f).size / 1024).toFixed(1) + ' KB'
const meta = await sharp(SRC).metadata()
console.log(`original: ${meta.width}x${meta.height}, alfa: ${meta.hasAlpha}`)

for (const w of WIDTHS) {
  const base = sharp(SRC).resize({ width: w, withoutEnlargement: true })
  const avif = `${OUT}/paz-hero-${w}.avif`
  const webp = `${OUT}/paz-hero-${w}.webp`
  const info = await base.clone().avif({ quality: 54, effort: 8 }).toFile(avif)
  await base.clone().webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(webp)
  console.log(`${w}w  ${info.width}x${info.height}  avif ${kb(avif)}  webp ${kb(webp)}`)
}
