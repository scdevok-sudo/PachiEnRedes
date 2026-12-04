/* Extras de movimiento que necesitan JS. Es un chunk aparte: se pide cuando la página ya cargó y el hilo
   principal está libre (ver App.tsx), nunca antes del primer paint. Todo es opcional: sin este archivo el
   sitio se ve y funciona igual (las animaciones base son CSS), solo que sin estos detalles. */

/** Marquee: la velocidad sigue la del scroll y el sentido se invierte al subir. */
function marquee() {
  const root = document.querySelector<HTMLElement>('.mq')
  if (!root) return
  // El sentido de cada fila lo da el CSS (animation-direction); acá solo se escala y se invierte el conjunto.
  const rows = Array.from(root.querySelectorAll<HTMLElement>('.mq-row')).map((row) => ({
    row,
    anim: () => row.querySelector<HTMLElement>('.mq-track')?.getAnimations()[0],
  }))
  let rate = 1 // velocidad actual (se acerca al objetivo)
  let dir = 1
  let last = window.scrollY
  let lastT = performance.now()
  let target = 1
  let raf = 0
  const tick = (t: number) => {
    raf = 0
    const dt = Math.max(1, t - lastT)
    lastT = t
    const y = window.scrollY
    const v = Math.abs(y - last) / dt // px por ms
    if (y !== last) dir = y > last ? 1 : -1
    last = y
    target = Math.min(1 + v * 4, 7) // hasta 7 veces la velocidad base
    rate += (target - rate) * 0.12
    for (const r of rows) {
      const a = r.anim()
      if (a) a.playbackRate = dir * rate
    }
    // Sigue mientras haya movimiento o la velocidad no volvió a la base
    if (Math.abs(rate - 1) > 0.02 || v > 0) raf = requestAnimationFrame(tick)
    else for (const r of rows) { const a = r.anim(); if (a) a.playbackRate = dir }
  }
  const kick = () => { if (!raf) { lastT = performance.now(); raf = requestAnimationFrame(tick) } }
  window.addEventListener('scroll', kick, { passive: true })
}

export function init() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  marquee()
}
