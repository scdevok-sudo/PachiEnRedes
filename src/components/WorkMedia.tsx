import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { media, type Media } from '../data/media'

// Si faltan los archivos (clon sin el material de clientes) los huecos quedan vacíos y el build no se rompe.
const files = import.meta.glob<string>('../assets/proyectos/*/*.{avif,webp,mp4}', { eager: true, query: '?url&no-inline', import: 'default' })
const file = (path: string) => files[`../assets/proyectos/${path}`]

function Picture({ path, alt, width, height, sizes }: { path: string; alt: string; width: number; height: number; sizes: string }) {
  const srcSet = (ext: string) => [480, 800, 1200].map((w) => `${file(`${path}-${w}.${ext}`)} ${Math.min(w, width)}w`)
    // El póster de video llega hasta 720 px: las variantes de 800 y 1200 son iguales y se declara una sola
    .filter((_, i) => i < 2 || width > 800)
    .join(', ')
  if (!file(`${path}-800.webp`)) return null
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet('webp')} sizes={sizes} />
      <img src={file(`${path}-800.webp`)} alt={alt} width={width} height={height} loading="lazy" decoding="async" draggable={false} />
    </picture>
  )
}

const ICONS = {
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M7 5h4v14H7zM13 5h4v14h-4z" />,
  muted: <path d="M4 9v6h4l5 4V5L8 9H4zm11.5.1 1.4-1.4L19 9.800l2.100-2.100 1.400 1.400-2.100 2.100 2.100 2.100-1.400 1.400L19 12.600l-2.100 2.100-1.400-1.400 2.100-2.100z" />,
  sound: <path d="M4 9v6h4l5 4V5L8 9H4zm11-.5v7a4 4 0 0 0 0-7zm0-4v2.100a6 6 0 0 1 0 10.800v2.100a8 8 0 0 0 0-15z" />,
  prev: <path d="m15.500 5-7 7 7 7 1.400-1.400L11.300 12l5.600-5.600z" />,
  next: <path d="m8.500 5 7 7-7 7-1.400-1.400 5.600-5.600-5.600-5.600z" />,
}
const Icon = ({ name }: { name: keyof typeof ICONS }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">{ICONS[name]}</svg>
)

/* Video sin autoplay del navegador: arranca (en silencio) cuando se ve al menos la mitad y se pausa al salir.
   Con prefers-reduced-motion o Save-Data queda el póster hasta que la persona toque reproducir. */
function Video({ id, ratio, item }: { id: string; ratio: string; item: Extract<Media, { kind: 'video' }> }) {
  const video = useRef<HTMLVideoElement>(null)
  const [still] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData)
  const [playing, setPlaying] = useState(false)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(true)
  const paused = useRef(false) // la persona lo pausó: no vuelve a arrancar solo
  const play = () => void video.current?.play().catch(() => {})

  useEffect(() => {
    const el = video.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) el.pause()
      else if (!still && !paused.current) void el.play().catch(() => {})
    }, { threshold: [0, 0.5] })
    io.observe(el)
    return () => { io.disconnect(); el.pause() }
  }, [still])

  const toggle = () => {
    paused.current = playing
    if (playing) video.current?.pause()
    else play()
  }
  const src = file(`${id}.mp4`)

  return (
    <div className="media-frame" style={{ aspectRatio: ratio }}>
      <Picture {...item} path={`${id}-poster`} alt={started ? '' : item.alt} />
      {src && (
        <>
          <video
            ref={video}
            src={src}
            muted={muted}
            loop
            playsInline
            preload="none"
            aria-label={item.alt}
            data-started={started}
            onClick={toggle}
            onPlaying={() => setStarted(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          {still && !started ? (
            <button type="button" className="media-btn media-play" aria-label="Reproducir video" onClick={toggle}><Icon name="play" /></button>
          ) : (
            <div className="media-controls">
              <button type="button" className="media-btn" aria-label={playing ? 'Pausar video' : 'Reproducir video'} onClick={toggle}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <button type="button" className="media-btn" aria-label={muted ? 'Activar sonido' : 'Silenciar video'} onClick={() => setMuted(!muted)}>
                <Icon name={muted ? 'muted' : 'sound'} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* Carrusel sobre scroll nativo con snap: el swipe es el del sistema; las flechas y el teclado mueven el mismo scroll. */
function Carousel({ id, ratio, item }: { id: string; ratio: string; item: Extract<Media, { kind: 'carousel' }> }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const target = useRef(0) // destino pedido: dos toques seguidos avanzan dos láminas aunque el scroll no haya llegado
  const slides = item.visible.map((n) => ({ n, alt: item.alts[n - 1] }))
  const total = slides.length
  const folder = id.split('/')[0]

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    target.current = Math.max(0, Math.min(total - 1, i))
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: target.current * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
  }
  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowLeft: target.current - 1, ArrowRight: target.current + 1, Home: 0, End: total - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    go(to)
  }

  return (
    <div role="group" aria-roledescription="carrusel" aria-label={item.label} onKeyDown={onKeyDown}>
      <div
        ref={track}
        className="media-frame media-track"
        style={{ aspectRatio: ratio }}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget
          const i = Math.round(el.scrollLeft / el.clientWidth)
          setIndex(i)
          if (Math.abs(el.scrollLeft - i * el.clientWidth) < 2) target.current = i
        }}
      >
        {slides.map(({ n, alt }, i) => (
          <div key={n} role="group" aria-roledescription="lámina" aria-label={`${i + 1} de ${total}`}>
            <Picture {...item} path={`${folder}/lamina-${n}`} alt={alt} />
          </div>
        ))}
      </div>
      <div className="media-bar">
        <button type="button" className="media-btn" aria-label="Lámina anterior" aria-disabled={index === 0} onClick={() => go(target.current - 1)}><Icon name="prev" /></button>
        <div className="media-dots" aria-hidden="true">
          {slides.map(({ n }, i) => <span key={n} data-on={i === index} />)}
        </div>
        <p className="sr-only" aria-live="polite">Lámina {index + 1} de {total}</p>
        <button type="button" className="media-btn" aria-label="Lámina siguiente" aria-disabled={index === total - 1} onClick={() => go(target.current + 1)}><Icon name="next" /></button>
      </div>
    </div>
  )
}

export function Piece({ id, ratio }: { id: string; ratio: string }) {
  const item = media[id]
  if (item.kind === 'video') return <Video id={id} ratio={ratio} item={item} />
  if (item.kind === 'carousel') return <Carousel id={id} ratio={ratio} item={item} />
  return (
    <div className="media-frame" style={{ aspectRatio: ratio }}>
      <Picture {...item} path={id} />
    </div>
  )
}
