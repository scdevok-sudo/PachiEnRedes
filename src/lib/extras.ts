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

/** Conteo de años y redes desde 0 al entrar en pantalla. El valor final ya está en el HTML: si este código
    no corre (sin JS, reduced-motion, Save-Data) se ve el número final desde el primer cuadro. El final sale de
    `data-count`, nunca del texto en pantalla (que puede estar a mitad de la cuenta). Se fija el ancho antes de
    contar para no mover el layout. */
function counters() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return
  const els = document.querySelectorAll<HTMLElement>('[data-count]')
  if (!els.length) return
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      const el = e.target as HTMLElement
      const final = el.dataset.count! // los años van sin "+" y las redes con: solo aparece si el dato lo trae
      const to = Number(final)
      const show = (n: number) => { el.textContent = final.startsWith('+') ? `+${n}` : `${n}` }
      el.style.display = 'inline-block'
      el.style.minWidth = `${el.getBoundingClientRect().width}px`
      const t0 = performance.now()
      let done = false
      const step = (t: number) => {
        if (done) return
        const p = Math.max(0, Math.min(1, (t - t0) / 1300))
        show(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(step)
      }
      show(0)
      requestAnimationFrame(step)
      // Si el navegador frena los cuadros (pestaña en segundo plano, ahorro de batería), igual llega al final
      setTimeout(() => { done = true; show(to) }, 1500)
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

/** Vista previa en Servicios: al pasar el puntero por una fila, una ventanita junto al cursor muestra para quién es y el
    resultado. El texto sale del propio HTML (el desplegable "Ver detalle"), no se duplica. Decorativa (aria-hidden): quien
    no usa mouse tiene el mismo contenido en el desplegable. Solo puntero fino; en mobile y sin JS no existe. */
function peek() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  const rows = document.querySelectorAll<HTMLElement>('.svc')
  if (!rows.length) return
  const card = document.createElement('div')
  card.className = 'peek'
  card.setAttribute('aria-hidden', 'true')
  const bar = document.createElement('div')
  bar.className = 'peek-bar'
  bar.innerHTML = '<i></i><i></i><i></i>'
  const forEl = document.createElement('p')
  forEl.className = 'peek-for'
  const resEl = document.createElement('p')
  resEl.className = 'peek-res'
  card.append(bar, forEl, resEl)
  document.body.append(card)
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0, on = false
  const place = () => {
    const w = card.offsetWidth, h = card.offsetHeight
    const px = Math.min(x + 28, window.innerWidth - w - 16)
    const py = Math.min(Math.max(y - h / 2, 12), window.innerHeight - h - 12)
    card.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`
  }
  const loop = () => {
    x += (tx - x) * 0.22
    y += (ty - y) * 0.22
    place()
    raf = on || Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0
  }
  rows.forEach((row) => {
    row.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || row.querySelector('details')?.open) return
      forEl.textContent = row.querySelector('.svc-for')?.textContent ?? ''
      resEl.textContent = row.querySelector('.svc-res')?.textContent ?? ''
      tx = x = e.clientX
      ty = y = e.clientY
      place()
      on = true
      card.dataset.on = 'true'
      if (!raf) raf = requestAnimationFrame(loop)
    })
    row.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY })
    row.addEventListener('pointerleave', () => { on = false; delete card.dataset.on })
    row.addEventListener('toggle', () => { on = false; delete card.dataset.on }, true)
  })
}

/** Situaciones como conversación: cada burbuja que todavía no se vio muestra "escribiendo…" y después aparece su texto.
    Solo cambia opacity y transform sobre cajas que ya ocupan su lugar (CLS 0). Las burbujas visibles al cargar no se
    tocan, así que no hay parpadeo; sin este código (o con reduced-motion) todas se ven completas. */
function chat() {
  const bubbles = Array.from(document.querySelectorAll<HTMLElement>('[data-bubble]'))
  if (!bubbles.length) return
  const vh = window.innerHeight
  const pending = bubbles.filter((b) => {
    const r = b.getBoundingClientRect()
    return r.height === 0 || r.top > vh
  })
  pending.forEach((b) => { b.dataset.chat = 'pre' })
  let chain: Promise<void> = Promise.resolve()
  const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      io.unobserve(e.target)
      const b = e.target as HTMLElement
      chain = chain.then(async () => {
        b.dataset.chat = 'typing'
        await wait(650)
        b.dataset.chat = 'done'
        await wait(180)
      })
    }
  }, { threshold: 0.6, rootMargin: '0px 0px -8% 0px' })
  pending.forEach((b) => io.observe(b))
}

let started = false

export function init() {
  // Una sola vez: en desarrollo React corre los efectos dos veces y cada extra quedaba duplicado
  if (started || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  started = true
  marquee()
  counters()
  magnet()
  peek()
  chat()
}
