// npm run brand
// Deriva, solo con sharp y los archivos de src/assets/brand/ (sin banco de imágenes ni fuentes del sistema):
//  - src/assets/brand/apple-touch-icon.png  180x180 OPACO (iOS rellena en negro lo transparente), desde paz-icono-512.png
//  - public/favicon.ico                      16 y 32 px (PNG embebidos), desde paz-icono-512.png
//  - public/og-image.png                     1200x630: logo horizontal reversa a tamaño NATIVO (480x111, sin agrandar)
//                                            + retrato del hero sobre el panel ciruela medio, paleta del manual.
// Los logos son rasters de baja resolución (extraídos del manual): nada se escala hacia arriba.
// Cuando lleguen los SVG de Paz, regenerar esto desde los vectores.
import { writeFileSync } from 'node:fs'
import sharp from 'sharp'

const B = 'src/assets/brand'
const CIRUELA = '#3D0031'
const MEDIO = '#46172F'

// ---- apple-touch-icon opaco
await sharp(`${B}/paz-icono-512.png`).resize(180, 180).flatten({ background: CIRUELA }).png().toFile(`${B}/apple-touch-icon.png`)

// ---- favicon.ico (formato ICO con PNG embebidos)
const sizes = [16, 32]
const pngs = await Promise.all(sizes.map((s) => sharp(`${B}/paz-icono-512.png`).resize(s, s).flatten({ background: CIRUELA }).png().toBuffer()))
const head = Buffer.alloc(6)
head.writeUInt16LE(1, 2) // tipo: icono
head.writeUInt16LE(sizes.length, 4)
let offset = 6 + 16 * sizes.length
const dirs = pngs.map((png, i) => {
  const d = Buffer.alloc(16)
  d.writeUInt8(sizes[i], 0)
  d.writeUInt8(sizes[i], 1)
  d.writeUInt16LE(1, 4) // planos
  d.writeUInt16LE(32, 6) // bits por píxel
  d.writeUInt32LE(png.length, 8)
  d.writeUInt32LE(offset, 12)
  offset += png.length
  return d
})
writeFileSync('public/favicon.ico', Buffer.concat([head, ...dirs, ...pngs]))

// ---- og-image 1200x630
const W = 1200, H = 630
const pw = 440, ph = 550, px = 690, py = 40 // panel 4:5, a la derecha
const r1 = 120, r2 = 32
const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="g" cx="70%" cy="15%" r="95%"><stop offset="0" stop-color="#6A2A4C"/><stop offset="0.62" stop-color="${MEDIO}"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="${CIRUELA}"/>
  <path fill="url(#g)" d="M${px + r1} ${py}H${px + pw - r2}A${r2} ${r2} 0 0 1 ${px + pw} ${py + r2}V${py + ph - r2}A${r2} ${r2} 0 0 1 ${px + pw - r2} ${py + ph}H${px}V${py + r1}A${r1} ${r1} 0 0 1 ${px + r1} ${py}Z"/>
</svg>`
const retrato = await sharp('src/assets/hero/paz-hero-1280.webp').resize(pw, ph, { fit: 'cover', position: 'centre' }).png().toBuffer()
const logo = `${B}/paz-logo-horizontal-reversa.png` // 480x111: tamaño nativo
await sharp(Buffer.from(panel))
  .composite([
    { input: retrato, left: px, top: py },
    { input: logo, left: 80, top: Math.round((H - 111) / 2) },
  ])
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png')
console.log('brand: apple-touch-icon.png, favicon.ico y og-image.png generados')
