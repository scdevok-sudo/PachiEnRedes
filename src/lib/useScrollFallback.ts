import { useEffect } from 'react'

/* Fallback para navegadores sin animation-timeline (hoy, Safari y Firefox estables).
   Solo se activa ahí y sin prefers-reduced-motion. Marca <html data-io> y agrega data-in
   a cada [data-reveal] la primera vez que entra al viewport. */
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
    return () => {
      io.disconnect()
      delete root.dataset.io
    }
  }, [])
}
