import { useEffect, useRef } from 'react'
import type { Work } from '../data/works'

/* Cursor circular con "Abrir" y vista previa flotante de la pieza, solo dentro de Trabajos,
   solo con puntero fino y solo sobre una barra cerrada. Sigue al cursor con retraso suave (rAF)
   y escribe `transform` directo en el elemento (sin pasar por React ni variables CSS). */
export function WorksCursor({ work, active }: { work: Work | null; active: boolean }) {
  const dot = useRef<HTMLDivElement>(null)
  const preview = useRef<HTMLDivElement>(null)
  const target = useRef({ x: -300, y: -300 })
  const dotPos = useRef({ x: -300, y: -300 })
  const prevPos = useRef({ x: -300, y: -300 })
  const raf = useRef(0)
  const activeRef = useRef(active)
  const loop = useRef<() => void>(() => {})

  useEffect(() => {
    loop.current = () => {
      const t = target.current
      const d = dotPos.current
      const p = prevPos.current
      d.x += (t.x - d.x) * 0.3
      d.y += (t.y - d.y) * 0.3
      p.x += (t.x - p.x) * 0.12
      p.y += (t.y - p.y) * 0.12
      if (dot.current) dot.current.style.transform = `translate3d(${d.x}px, ${d.y}px, 0)`
      if (preview.current) preview.current.style.transform = `translate3d(${Math.min(p.x + 28, window.innerWidth - 232)}px, ${Math.max(p.y - 150, 8)}px, 0)`
      const moving = Math.abs(t.x - p.x) > 0.3 || Math.abs(t.y - p.y) > 0.3
      raf.current = moving || activeRef.current ? requestAnimationFrame(loop.current) : 0
    }
    const start = () => { if (!raf.current) raf.current = requestAnimationFrame(loop.current) }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      target.current = { x: e.clientX, y: e.clientY }
      start()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf.current)
      raf.current = 0
    }
  }, [])

  useEffect(() => {
    activeRef.current = active
    if (active) {
      // Entra ya en su lugar, sin volar desde donde quedó la última vez.
      dotPos.current = { ...target.current }
      prevPos.current = { ...target.current }
      if (!raf.current) raf.current = requestAnimationFrame(loop.current)
    }
  }, [active])

  return (
    <>
      <div ref={dot} aria-hidden="true" className="works-cursor-pos">
        <div className="works-cursor" data-on={active}>Abrir</div>
      </div>
      <div ref={preview} aria-hidden="true" className="works-preview-pos">
        <div className="works-preview" data-on={active}>
          <span>{work?.piecePlaceholder}</span>
          <strong>{work?.name}</strong>
        </div>
      </div>
    </>
  )
}
