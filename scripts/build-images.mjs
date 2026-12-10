// npm run images
// Genera las variantes web desde src/assets/originals/ (carpeta ignorada por git: los originales no se commitean).
//  - Retrato del hero: a color, con el canal alfa intacto (el fondo lo pone el panel ciruela). 640, 960 y 1280 px.
//  - Fotos: 480, 800 y 1200 px; la variante de 800 px no pasa de 120 KB (si pasa, baja la calidad).
//  - Proyectos (originals/clientes/): imágenes en 480, 800 y 1200 px (≤90 KB la de 800) y videos MP4 con póster.
//    La salida (src/assets/proyectos/) tampoco se commitea mientras el repo sea público.
// AVIF y WebP, sin metadatos: sharp los descarta (EXIF con GPS incluido) y convierte el color a sRGB.
// Si falta un original se avisa y se saltea.
import { mkdirSync, existsSync, statSync, mkdtempSync, rmSync, readFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import ffmpeg from 'ffmpeg-static'
import sharp from 'sharp'
import { mockupBalance, mockupGrow } from './mockups.mjs'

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

// ---- Proyectos ----
const CLIENTS = `${SRC}/clientes`
const WORKS_OUT = 'src/assets/proyectos'
const MAX_WORK_800 = 90 * 1024
// Capturas del perfil: quedan solo 4 filas completas de la grilla. Afuera la barra de estado del
// celular, el encabezado con "Seguir", las pestañas y la barra de navegación de Instagram.
const slides = (dir, prefix, first) => Array.from({ length: 7 }, (_, i) => ({ name: `lamina-${i + 1}`, file: `${dir}/${prefix}${first + i}.png` }))
const VISIBLE_SLIDES = JSON.parse(readFileSync('src/data/visible-slides.json', 'utf8'))
const WORK_IMAGES = {
  'cruz-del-sur': [
    { name: 'identidad', file: 'Cruz/Identidad visual.png' },
    { name: 'feed', file: 'Cruz/Feed.png', region: { left: 0, top: 159, width: 1290, height: 2293 } },
  ],
  'grow-prevencion': [
    { name: 'mockup', file: 'Grow/Carrusel.PNG', compose: mockupGrow }, // sin la lámina "08 / 08"
    ...slides('Grow/Carrusel desarmado', 'Historias - Grow - ', 10),
  ],
  'dermoestetica-city-bell': [
    { name: 'feed', file: 'Dermoestetica/Feeddermo.PNG', region: { left: 0, top: 464, width: 1290, height: 2292 } },
  ],
  balance: [
    // Sin la lámina de "Escríbinos": en su lugar va la de "01 Biografía"
    { name: 'mockup', file: 'Balance/Carrusel.PNG', compose: (f) => mockupBalance(f, `${CLIENTS}/Balance/Carrrusel desarmado/Contenido balance - 31.png`) },
    ...slides('Balance/Carrrusel desarmado', 'Contenido balance - ', 30), // "Carrrusel": así se llama la carpeta
  ],
}
// `cuts`: tramos del original (segundos) que se conservan. Con 700 kbps entran unos 15 s en 1,5 MB.
// `crossfade`: segundos de fundido cruzado entre tramos.
// `ending`: congela la imagen en `holdAt`, completa con silencio hasta `length` y funde a negro los últimos `fade` segundos.
// `poster`: segundo del original que se usa como portada.
const WORK_VIDEOS = {
  // Cortes de apertura + el resultado final. El archivo original además llega truncado en el último medio segundo.
  mirey: { file: 'Mirey/Reel.mp4', cuts: [[0, 8.3], [15.13, 22.23]], crossfade: 0.3, poster: 19.5 },
  // Primera frase completa ("...cambios en la calidad de piel."), que termina en 10,82 s. La imagen se congela
  // antes del destello de transición (10,73 s) y el fundido cae sobre la pausa, sin pisar la última palabra.
  'dermoestetica-city-bell': { file: 'Dermoestetica/Reel.mp4', cuts: [[0, 10.95]], ending: { holdAt: 10.68, length: 11.2, fade: 0.4 }, poster: 1.5 },
}
const VIDEO_KBPS = 700
// Pieza de cada proyecto que además sale en 320 px, para la vista previa flotante (`thumb` en src/data/works.ts)
const THUMBS = { 'cruz-del-sur': 'identidad', 'grow-prevencion': 'mockup', mirey: 'reel-poster', 'dermoestetica-city-bell': 'reel-poster', balance: 'mockup' }
const MAX_VIDEO = 1_500_000

/** 480, 800 y 1200 px en AVIF y WebP (más 320 si es la miniatura). `input` es una ruta o un buffer. */
async function variants(input, dir, name, region, thumb) {
  const at = (w) => {
    const img = sharp(input)
    return (region ? img.extract(region) : img).flatten({ background: '#ffffff' }).resize({ width: w, withoutEnlargement: true })
  }
  for (const [format, start] of [['avif', 58], ['webp', 80]]) {
    const encode = (w, quality) => at(w)[format]({ quality, effort: format === 'avif' ? 7 : 6 })
    let quality = start
    while (quality > 24 && (await encode(800, quality).toBuffer()).length > MAX_WORK_800) quality -= 4
    for (const w of thumb ? [320, ...WIDTHS] : WIDTHS) {
      const out = `${dir}/${name}-${w}.${format}`
      const info = await encode(w, quality).toFile(out)
      console.log(`${out}  ${info.width}x${info.height}  q${quality} ${kb(out)}`)
    }
  }
}

for (const [slug, images] of Object.entries(WORK_IMAGES)) {
  const dir = `${WORKS_OUT}/${slug}`
  for (const { name, file, region, compose } of images) {
    // Una lámina oculta no se genera, y se borra si había quedado de antes: así no puede llegar a dist/
    const slide = Number(name.match(/^lamina-(\d+)$/)?.[1])
    if (slide && !VISIBLE_SLIDES[slug].includes(slide)) {
      for (const w of WIDTHS) for (const ext of ['avif', 'webp']) rmSync(`${dir}/${name}-${w}.${ext}`, { force: true })
      continue
    }
    if (!has(`${CLIENTS}/${file}`)) continue
    mkdirSync(dir, { recursive: true })
    const input = compose ? await compose(`${CLIENTS}/${file}`) : `${CLIENTS}/${file}`
    await variants(input, dir, name, region, THUMBS[slug] === name)
  }
}

/** MP4 H.264 540x960 en dos pasadas, AAC mono 64 kbps, faststart y sin metadatos. */
function encodeVideo(input, out, { cuts, crossfade, ending }) {
  const end = cuts.at(-1)[1]
  const graph = cuts.map(([from, to], i) =>
    `[0:v]trim=${from}:${to},setpts=PTS-STARTPTS,fps=30,settb=AVTB[v${i}];[0:a]atrim=${from}:${to},asetpts=PTS-STARTPTS[a${i}]`)
  // Une los tramos de a dos con fundido cruzado de imagen y sonido
  let [video, audio, length] = ['v0', 'a0', cuts[0][1] - cuts[0][0]]
  for (let i = 1; i < cuts.length; i++) {
    graph.push(`[${video}][v${i}]xfade=transition=fade:duration=${crossfade}:offset=${(length - crossfade).toFixed(3)}[vx${i}]`,
      `[${audio}][a${i}]acrossfade=d=${crossfade}[ax${i}]`)
    ;[video, audio, length] = [`vx${i}`, `ax${i}`, length + cuts[i][1] - cuts[i][0] - crossfade]
  }
  if (ending) {
    const { holdAt, fade } = ending
    length = ending.length
    const start = (length - fade).toFixed(3)
    graph.push(`[${video}]trim=0:${holdAt},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=${(length - holdAt).toFixed(3)},fade=t=out:st=${start}:d=${fade}[vend]`,
      `[${audio}]apad=whole_dur=${length},atrim=0:${length},afade=t=out:st=${start}:d=${fade}[aend]`)
    ;[video, audio] = ['vend', 'aend']
  }
  graph.push(`[${video}]scale=540:960:out_range=tv,format=yuv420p[v]`, `[${audio}]anull[a]`)
  const log = mkdtempSync(join(tmpdir(), 'x264-'))
  const common = [
    '-v', 'error', '-y', '-t', String(end + 0.1), '-i', input, '-filter_complex', graph.join(';'), '-map', '[v]', '-map', '[a]',
    '-c:v', 'libx264', '-preset', 'slow', '-b:v', `${VIDEO_KBPS}k`, '-maxrate', '900k', '-bufsize', '1400k', '-passlogfile', join(log, 'pass'),
  ]
  execFileSync(ffmpeg, [...common, '-pass', '1', '-f', 'null', '-'], { stdio: 'inherit' })
  execFileSync(ffmpeg, [...common, '-pass', '2', '-c:a', 'aac', '-ac', '1', '-b:a', '64k', '-map_metadata', '-1', '-movflags', '+faststart', out], { stdio: 'inherit' })
  rmSync(log, { recursive: true, force: true })
  return length
}

for (const [slug, spec] of Object.entries(WORK_VIDEOS)) {
  const { file, poster } = spec
  const input = `${CLIENTS}/${file}`
  if (!has(input)) continue
  const dir = `${WORKS_OUT}/${slug}`
  mkdirSync(dir, { recursive: true })
  const out = `${dir}/reel.mp4`
  const length = encodeVideo(input, out, spec)
  const bytes = statSync(out).size
  console.log(`${out}  ${length.toFixed(1)} s  ${kb(out)}`)
  if (bytes > MAX_VIDEO) throw new Error(`${out} pesa ${bytes} bytes (tope ${MAX_VIDEO}): acortar los tramos`)
  const frame = execFileSync(ffmpeg, ['-v', 'error', '-ss', String(poster), '-i', input, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 32 * 1024 * 1024 })
  await variants(frame, dir, 'reel-poster', undefined, THUMBS[slug] === 'reel-poster')
}
