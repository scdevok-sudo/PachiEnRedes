import { useEffect, type RefObject } from 'react'

const CYCLE_S = 38 // vuelta completa a velocidad base, igual que la maqueta
const RETURN_MS = 1200 // sin scrollear hacia arriba durante este tiempo, vuelve a la dirección normal

/* Marquee con velocidad atada al scroll:
   - corre lento, acelera con la velocidad de scroll y cambia de dirección al subir;
   - tras 1,2 s sin scrollear hacia arriba vuelve solo a la dirección normal;
   - pausa (con rampa suave) con hover de mouse o foco dentro;
   - solo corre el rAF mientras la franja está en pantalla;
   - mueve únicamente `transform` en el track. */
export function useMarquee(root: RefObject<HTMLElement | null>, track: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current
    const tr = track.current
    if (!el || !tr) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Toma el control desde donde iba la animación CSS, sin salto.
    let x = new DOMMatrixReadOnly(getComputedStyle(tr).transform).m41
    el.dataset.js = 'on'

    const firstSet = tr.firstElementChild as HTMLElement
    let setW = firstSet.offsetWidth || 1
    const ro = new ResizeObserver(() => { setW = firstSet.offsetWidth || 1 })
    ro.observe(firstSet)

    let visible = true
    const io = new IntersectionObserver((entries) => {
      visible = entries[entries.length - 1].isIntersecting
      if (visible) start()
    })
    io.observe(el)

    let paused = false
    const pause = () => { paused = true }
    const resume = () => { paused = false }
    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') pause() }
    const onLeave = (e: PointerEvent) => { if (e.pointerType === 'mouse') resume() }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('focusin', pause)
    el.addEventListener('focusout', resume)

    let raf = 0
    let last = 0
    let lastY = window.scrollY
    let vel = 0 // velocidad de scroll suavizada, px/s
    let dirTarget = 1
    let lastMoveAt = 0 // último instante con scroll apreciable
    let dir = 1
    let run = 1 // 1 corriendo, 0 pausado (rampa)

    const frame = (now: number) => {
      raf = 0
      if (!visible || document.hidden) { last = 0; return }
      const dt = last ? Math.min((now - last) / 1000, 0.064) : 0.016
      last = now
      const y = window.scrollY
      const v = dt > 0 ? (y - lastY) / dt : 0
      lastY = y
      vel += (Math.abs(v) - vel) * (1 - Math.exp(-dt / 0.12))
      if (Math.abs(v) > 40) {
        dirTarget = Math.sign(v) // bajar = izquierda, subir = derecha
        lastMoveAt = now
      } else if (dirTarget < 0 && now - lastMoveAt > RETURN_MS) {
        dirTarget = 1 // dejó de subir: vuelve solo a la dirección normal
      }
      dir += (dirTarget - dir) * (1 - Math.exp(-dt / 0.25))
      run += ((paused ? 0 : 1) - run) * (1 - Math.exp(-dt / 0.2))
      const boost = 1 + Math.min(vel / 250, 5)
      x -= (setW / CYCLE_S) * boost * dir * run * dt
      while (x <= -setW) x += setW
      while (x > 0) x -= setW
      tr.style.transform = `translate3d(${x}px, 0, 0)`
      raf = requestAnimationFrame(frame)
    }
    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(frame) } }
    start()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('focusin', pause)
      el.removeEventListener('focusout', resume)
      tr.style.transform = ''
      delete el.dataset.js
    }
  }, [root, track])
}
