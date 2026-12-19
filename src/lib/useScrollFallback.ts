import { useEffect } from 'react'

/* Fallback para navegadores sin animation-timeline (hoy, Safari y Firefox estables).
   Solo se activa ahí y sin prefers-reduced-motion. Marca <html data-io>, agrega data-in
   a cada [data-reveal] la primera vez que entra al viewport y mueve la barra de progreso. */
export function useScrollFallback() {
  useSeamFallback()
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

/* Costuras entre secciones (.stack). --blur-p (0 a 1) = cuánto de la siguiente ya cubre a cada sección, medido igual
   que la sentinela del CSS: 0 con el pie de la sección asomando por abajo, 1 cuando sale por arriba. El CSS lo traduce
   a scale y velo con los mismos valores que los keyframes. Un solo listener pasivo y un rAF para toda la página: se
   lee con getBoundingClientRect y recién después se escribe, y solo si el valor cambió.
   Se activa si no hay animation-timeline o si, con soporte declarado, la animación no avanza de verdad (se comprueba
   en los primeros scrolls: una costura a mitad de pantalla con transform nulo). Con reduced-motion no hace nada. */
function useSeamFallback() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    const seams = [...document.querySelectorAll<HTMLElement>('.stack:not(.stack-end)')]
    // La franja (.mq) también es una costura; su valor se copia al hero (hermano), que se difumina con ella.
    const mq = document.querySelector<HTMLElement>('.mq')
    const hero = document.querySelector<HTMLElement>('.hero-in')
    const all = mq ? [mq, ...seams] : seams
    const last = new Map<HTMLElement, number>()
    let raf = 0
    const sweep = () => {
      raf = 0
      const vh = window.innerHeight
      const bottoms = all.map((s) => s.getBoundingClientRect().bottom)
      all.forEach((s, i) => {
        const p = Math.round(Math.min(1, Math.max(0, (vh - bottoms[i]) / vh)) * 1000) / 1000
        if (last.get(s) === p) return
        last.set(s, p)
        // --blur-p no hereda (@property): se escribe en la sección, en su contenido interno y, para la franja, en el hero
        const v = String(p)
        s.style.setProperty('--blur-p', v)
        ;(s.firstElementChild as HTMLElement | null)?.style.setProperty('--blur-p', v)
        if (s === mq) hero?.style.setProperty('--blur-p', v)
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep) }
    let on = false
    const start = () => {
      if (on) return
      on = true
      root.dataset.stackJs = '1'
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      sweep()
    }

    let strikes = 0
    const probe = () => {
      const vh = window.innerHeight
      const s = seams.find((el) => { const b = el.getBoundingClientRect().bottom; return b > vh * 0.35 && b < vh * 0.65 })
      if (!s || !s.firstElementChild) return
      const t = getComputedStyle(s.firstElementChild).transform
      if (t !== 'none' && t !== 'matrix(1, 0, 0, 1, 0, 0)') return window.removeEventListener('scroll', probe)
      if (++strikes >= 3) { window.removeEventListener('scroll', probe); start() }
    }
    if (CSS.supports('animation-timeline: view()')) window.addEventListener('scroll', probe, { passive: true })
    else start()

    return () => {
      window.removeEventListener('scroll', probe)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
      delete root.dataset.stackJs
      all.forEach((s) => { s.style.removeProperty('--blur-p'); (s.firstElementChild as HTMLElement | null)?.style.removeProperty('--blur-p') })
      hero?.style.removeProperty('--blur-p')
    }
  }, [])
}
