// npm run images
// Genera las variantes web desde src/assets/originals/ (carpeta ignorada por git: los originales no se commitean).
//  - Retrato del hero: a color, con el canal alfa intacto (el fondo lo pone el panel ciruela). 640, 960 y 1280 px.
//  - Fotos: 480, 800 y 1200 px; la variante de 800 px no pasa de 120 KB (si pasa, baja la calidad).
// AVIF y WebP, sin metadatos: sharp los descarta (EXIF con GPS incluido) y convierte el color a sRGB.
// Si falta un original se avisa y se saltea: las variantes ya generadas están commiteadas.
import { mkdirSync, existsSync, statSync } from 'node:fs'
import sharp from 'sharp'

const SRC = 'src/assets/originals'
const HERO = { file: 'paz-retrato-color.png', out: 'src/assets/hero', widths: [640, 960, 1280] }
const OUT = 'src/assets/fotos'
const WIDTHS = [480, 800, 1200]
const MAX_800 = 120 * 1024
// `crop` recorta a esa proporción (ancho/alto). `top` dice cuánto del sobrante se quita arriba (0 a 1).
const PHOTOS = [
  { name: 'paz-trabajando-sonriendo', crop: 4 / 5, top: 0.7 }, // Sobre mí: rostro, notebook y manos
  { name: 'paz-retrato-beige' },
  { name: 'paz-trabajando-perfil' },
  { name: 'paz-trabajando-serio' },
]

const kb = (f) => (statSync(f).size / 1024).toFixed(1) + ' KB'
const has = (f) => existsSync(f) || (console.warn(`images: falta ${f}, se saltea`), false)

const hero = `${SRC}/${HERO.file}`
if (has(hero)) {
  mkdirSync(HERO.out, { recursive: true })
  for (const w of HERO.widths) {
    const base = sharp(hero).resize({ width: w, withoutEnlargement: true })
    const avif = `${HERO.out}/paz-hero-${w}.avif`
    const webp = `${HERO.out}/paz-hero-${w}.webp`
    const info = await base.clone().avif({ quality: 54, effort: 8 }).toFile(avif)
    await base.clone().webp({ quality: 80, alphaQuality: 90, effort: 6 }).toFile(webp)
    console.log(`hero ${w}w  ${info.width}x${info.height}  avif ${kb(avif)}  webp ${kb(webp)}`)
  }
}

mkdirSync(OUT, { recursive: true })
for (const { name, crop, top = 0.5 } of PHOTOS) {
  const file = `${SRC}/${name}.png`
  if (!has(file)) continue
  const { width, height } = await sharp(file).metadata()
  const cropHeight = crop ? Math.round(width / crop) : height
  const region = { left: 0, top: Math.round((height - cropHeight) * top), width, height: cropHeight }
  const at = (w) => sharp(file).extract(region).resize({ width: w, withoutEnlargement: true })
  for (const [format, start] of [['avif', 55], ['webp', 80]]) {
    const encode = (w, quality) => at(w)[format]({ quality, effort: format === 'avif' ? 7 : 6 })
    let quality = start
    while (quality > 30 && (await encode(800, quality).toBuffer()).length > MAX_800) quality -= 4
    for (const w of WIDTHS) {
      const out = `${OUT}/${name}-${w}.${format}`
      const info = await encode(w, quality).toFile(out)
      console.log(`${name} ${w}w  ${info.width}x${info.height}  ${format} q${quality} ${kb(out)}`)
    }
  }
}
