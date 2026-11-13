import { useEffect } from 'react'

/* Fallback para navegadores sin animation-timeline (hoy, Safari y Firefox estables).
   Solo se activa ahí y sin prefers-reduced-motion. Marca <html data-io>, agrega data-in
   a cada [data-reveal] la primera vez que entra al viewport y mueve la barra de progreso. */
export function useScrollFallback() {
  useEffect(() => {
    if (CSS.supports('animation-timeline: view()')) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    root.dataset.io = '1'
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          ;(e.target as HTMLElement).dataset.in = '1'
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.1 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))

    // Barra de progreso sin animation-timeline: scaleX según el scroll, un solo write por frame.
    const bar = document.querySelector<HTMLElement>('.scroll-progress')
    let raf = 0
    const paint = () => {
      raf = 0
      const max = root.scrollHeight - window.innerHeight
      if (bar && max > 0) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(paint) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    paint()

    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (bar) bar.style.transform = ''
      delete root.dataset.io
    }
  }, [])
}
