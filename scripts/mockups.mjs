// Recompone las portadas de los carruseles para que no muestren láminas ocultas (src/data/visible-slides.json).
// Las medidas son en píxeles de los originales de Paz: si manda mockups nuevos, revisar si todavía hace falta.
import sharp from 'sharp'

/* Grow: el abanico original muestra las 7 láminas. Se borran las dos de las puntas (la portada y el cierre
   "08 / 08", para que quede simétrico) rellenando con el fondo, que es un degradé liso, y se recorta. */
export async function mockupGrow(file) {
  const { data, info } = await sharp(file).flatten({ background: '#ffffff' }).raw().toBuffer({ resolveWithObject: true })
  const { width, height, channels } = info
  // `left` y `right`: columnas del hueco entre la tarjeta que se borra y la que queda
  const [top, bottom, left, right, fade] = [380, 1080, 398, 2402, 70]
  for (let y = top; y <= bottom; y++) {
    const t = (y - top) / (bottom - top)
    for (let c = 0; c < channels; c++) {
      const at = (x, row) => (row * width + x) * channels + c
      const background = (x) => data[at(x, top)] * (1 - t) + data[at(x, bottom)] * t
      for (const [edge, step] of [[left, -1], [right, 1]]) {
        // La sombra de la tarjeta que queda se continúa sobre el fondo y se desvanece de a poco
        const shadow = data[at(edge, y)] - background(edge)
        for (let x = edge + step; x >= 0 && x < width; x += step) {
          const near = Math.max(0, 1 - Math.abs(x - edge) / fade)
          data[at(x, y)] = Math.round(background(x) + shadow * near * near)
        }
      }
    }
  }
  return sharp(data, { raw: info }).extract({ left: 290, top: 110, width: 2220, height: Math.min(1300, height - 110) }).png().toBuffer()
}

/* Balance: la tarjeta de la derecha es la lámina de "Escríbinos". Encima va la de "01 Biografía", con la
   misma posición, giro y barra de Instagram; la tarjeta central vuelve a quedar por delante. */
export async function mockupBalance(file, slide) {
  const card = { x: 1690.9, y: 1290.9, angle: 8.7, width: 658, height: 939, radius: 38 }
  const front = { left: 721, top: 959, width: 729, height: 1022, radius: 28 }
  const uri = async (img) => `data:image/png;base64,${(await img.png().toBuffer()).toString('base64')}`
  const { width, height } = await sharp(file).metadata()
  const slideHeight = Math.round(card.width * 1.25)
  const photo = await uri(sharp(slide).resize(card.width, slideHeight))
  const bar = await uri(sharp(file).extract({ left: front.left, top: 1872, width: front.width, height: 108 }))
  const [w, h] = [card.width / 2, card.height / 2]
  const place = `translate(${card.x} ${card.y}) rotate(${card.angle})`
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs>
      <clipPath id="card"><rect x="${-w}" y="${-h}" width="${card.width}" height="${card.height}" rx="${card.radius}" transform="${place}"/></clipPath>
      <filter id="blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="24"/></filter>
    </defs>
    <g clip-path="url(#card)">
      <g transform="${place}">
        <image href="${photo}" x="${-w}" y="${-h}" width="${card.width}" height="${slideHeight}"/>
        <image href="${bar}" x="${-w}" y="${-h + slideHeight}" width="${card.width}" height="${card.height - slideHeight}" preserveAspectRatio="none"/>
      </g>
      <rect x="${front.left}" y="${front.top}" width="${front.width}" height="${front.height}" fill="#14102a" opacity=".28" filter="url(#blur)"/>
    </g>
  </svg>`
  const mask = `<svg xmlns="http://www.w3.org/2000/svg" width="${front.width}" height="${front.height}"><rect width="100%" height="100%" rx="${front.radius}"/></svg>`
  const cutout = await sharp(file).extract(front).ensureAlpha().composite([{ input: Buffer.from(mask), blend: 'dest-in' }]).png().toBuffer()
  return sharp(file).composite([{ input: Buffer.from(overlay) }, { input: cutout, left: front.left, top: front.top }]).png().toBuffer()
}
