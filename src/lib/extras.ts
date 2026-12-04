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

/** Conteo de +6 años y +20 redes desde 0 al entrar en pantalla. El valor final ya está en el HTML: si este código
    no corre (sin JS, reduced-motion) se ve el número final. Se fija el ancho antes de contar para no mover el layout. */
function counters() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]')
  if (!els.length) return
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      const el = e.target as HTMLElement
      const final = el.textContent ?? ''
      const to = Number(el.dataset.count)
      const prefix = final.replace(/[0-9].*$/, '')
      el.style.display = 'inline-block'
      el.style.minWidth = `${el.getBoundingClientRect().width}px`
      const t0 = performance.now()
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300)
        el.textContent = `${prefix}${Math.round(to * (1 - Math.pow(1 - p, 3)))}`
        if (p < 1) requestAnimationFrame(step)
        else el.textContent = final
      }
      el.textContent = `${prefix}0`
      requestAnimationFrame(step)
    }
  }, { threshold: 0.6 })
  els.forEach((el) => io.observe(el))
}

/** Botón magnético: el botón principal se acerca apenas al puntero (máx. 7 px). Solo puntero fino. */
function magnet() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  document.querySelectorAll<HTMLElement>('[data-magnet]').forEach((el) => {
    const reach = 90
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2 + reach)
      const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2 + reach)
      el.style.translate = `${(dx * 7).toFixed(1)}px ${(dy * 7).toFixed(1)}px`
    })
    el.addEventListener('pointerleave', () => { el.style.translate = '' })
  })
}

export function init() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  marquee()
  counters()
  magnet()
}
