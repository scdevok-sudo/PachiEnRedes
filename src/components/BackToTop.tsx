import { useEffect, useRef, useState } from 'react'

/* Botón fijo "Volver arriba". Aparece al pasar ~1 viewport de scroll: un sentinel absoluto a 100svh
   del tope y un IntersectionObserver (sin listener de scroll). Visible = el sentinel ya quedó arriba. */
export function BackToTop() {
  const sentinel = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1]
      setShown(!e.isIntersecting && e.boundingClientRect.top < 0)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const goTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
    // El foco no puede quedar en un botón que se oculta ni abajo de todo: va al inicio del documento.
    const body = document.body
    body.tabIndex = -1
    body.focus({ preventScroll: true })
    body.addEventListener('blur', () => body.removeAttribute('tabindex'), { once: true })
  }

  return (
    <>
      <div ref={sentinel} aria-hidden="true" className="totop-sentinel" />
      <button type="button" className="totop" data-shown={shown || undefined} aria-label="Volver arriba" onClick={goTop}>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  )
}
