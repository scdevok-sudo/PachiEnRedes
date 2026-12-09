import { useEffect, useRef, useState } from 'react'
import type { WorkMediaSpec } from '../data/works'
import type { Piece } from './WorkMedia'

/** Distancia al viewport a la que se pide el material */
const MARGIN = 600

/* Huecos con proporción fija donde va el material de un proyecto. El contenido (y la lista de archivos)
   vive en un chunk aparte que se pide recién cuando una ventana abierta se acerca al viewport:
   nada de esto se descarga con la página, y como los huecos ya miden lo que van a medir, nada salta. */
export function MediaSlots({ workId, media }: { workId: string; media: WorkMediaSpec }) {
  const ref = useRef<HTMLDivElement>(null)
  const [Content, setContent] = useState<typeof Piece | null>(null)

  useEffect(() => {
    let alive = true
    let frame = 0
    const stop = () => window.removeEventListener('scroll', check)
    // Con scroll real y no con IntersectionObserver, por lo mismo que en Works
    function check() {
      const box = ref.current?.getBoundingClientRect()
      if (!box || box.top > window.innerHeight + MARGIN || box.bottom < -MARGIN) return
      stop()
      import('./WorkMedia').then((m) => { if (alive) setContent(() => m.Piece) }).catch(() => {})
    }
    window.addEventListener('scroll', check, { passive: true })
    // Al cargar la página arriba de todo no se mide nada: alcanza con esperar el scroll. Se mide enseguida solo
    // si la persona abrió la ventana o si la página arranca a mitad de camino (ancla, recarga o "atrás").
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (navigator.userActivation?.hasBeenActive !== false || location.hash || (nav && nav.type !== 'navigate')) {
      frame = requestAnimationFrame(check)
    }
    return () => { alive = false; cancelAnimationFrame(frame); stop() }
  }, [])

  return (
    <div ref={ref} className="win-media" data-layout={media.layout}>
      {media.slots.map(([name, ratio]) => (
        <div key={name} className="media-slot" data-slot={name}>
          {Content ? (
            <Content id={`${workId}/${name}`} ratio={ratio} />
          ) : (
            <>
              <div className="media-frame" style={{ aspectRatio: ratio }} />
              {name === 'laminas' && <div className="media-bar" />}
            </>
          )}
        </div>
      ))}
    </div>
  )
}
