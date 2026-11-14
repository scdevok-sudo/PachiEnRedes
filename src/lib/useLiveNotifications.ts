import { useEffect, useState, type RefObject } from 'react'

/* Secuencia en vivo del bloque "Mensajes" del hero.
   - Arranca después de hidratar, una sola vez por carga (resize y volver a la pestaña no la reinician).
   - Antes de cada mensaje aparece un "escribiendo…" en el lugar donde va a entrar; los anteriores
     se corren hacia arriba y, si ya no entran en el alto fijo del bloque, el más viejo sale por arriba.
   - Se pausa (y retoma donde iba) cuando el bloque no está en pantalla o la pestaña está oculta.
   - Con prefers-reduced-motion no arranca: queda la lista estática.
   Solo produce estado; el movimiento lo hace CSS (transform y opacity, ver notifications.css). */

export type Phase = 'pre' | 'in' | 'out'
export interface LiveCard { id: number; idx: number; phase: Phase }
export interface LiveTyping { idx: number; phase: Phase }
export interface LiveLayout { heights: number[]; total: number }

export const GAP = 10 // px, igual a gap-2.5 de la lista estática

const FIRST_TYPING_MS = 100 // + TYPING_MS = el primer mensaje entra a ~0,8 s
const TYPING_MS = 700
const MESSAGE_GAP_MS = 1400 // de un mensaje al siguiente
const LOOP_PAUSE_MS = 3000 // después del último mensaje, antes de repetir
const EXIT_MS = 500

export function useLiveNotifications(root: RefObject<HTMLElement | null>, list: RefObject<HTMLElement | null>, count: number) {
  const [live, setLive] = useState(false)
  const [cards, setCards] = useState<LiveCard[]>([])
  const [typing, setTyping] = useState<LiveTyping | null>(null)
  const [layout, setLayout] = useState<LiveLayout | null>(null)

  useEffect(() => {
    const el = root.current
    const ul = list.current
    if (!el || !ul || count === 0) return
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMq.matches) return

    // Medidas reales de la lista estática (ya renderizada, aunque luego se oculte con visibility)
    const measure = (): LiveLayout | null => {
      const heights = Array.from(ul.children).map((c) => c.getBoundingClientRect().height)
      const total = ul.getBoundingClientRect().height
      return heights.every((h) => h > 0) && total > 0 ? { heights, total } : null
    }
    let lay = measure()
    if (!lay) return
    setLayout(lay)
    setLive(true) // el stack arranca vacío

    // Estado de la secuencia (fuente de verdad); commit() lo copia al estado de React
    let n = 0
    let uid = 0
    let cs: LiveCard[] = []
    let ty: LiveTyping | null = null
    const commit = () => {
      setCards([...cs])
      setTyping(ty ? { ...ty } : null)
    }

    // Temporizadores auxiliares (flip de fase, limpieza de tarjetas que salieron)
    const aux = new Set<number>()
    const later = (ms: number, f: () => void) => {
      const t = window.setTimeout(() => { aux.delete(t); f() }, ms)
      aux.add(t)
    }
    // Un frame después de montar en fase "pre", pasa a "in" para que la transición de CSS corra
    const flip = (f: () => void) => requestAnimationFrame(() => requestAnimationFrame(f))

    // Planificador con pausa: guarda el tiempo restante y lo retoma
    let timer = 0
    let pending: (() => void) | null = null
    let due = 0
    let remaining = 0
    let paused = false
    const run = () => {
      timer = 0
      const f = pending
      pending = null
      f?.()
    }
    const schedule = (ms: number, f: () => void) => {
      pending = f
      due = performance.now() + ms
      if (!paused) timer = window.setTimeout(run, ms)
    }
    const setPaused = (next: boolean) => {
      if (next === paused) return
      paused = next
      if (paused) {
        window.clearTimeout(timer)
        timer = 0
        remaining = Math.max(0, due - performance.now())
      } else if (pending) {
        due = performance.now() + remaining
        timer = window.setTimeout(run, remaining)
      }
    }

    const startTyping = () => {
      const idx = n % count
      const next = lay!.heights[idx]
      // Cuántos de los anteriores siguen entrando en el alto fijo junto con el que viene
      const alive = cs.filter((c) => c.phase !== 'out')
      let used = next
      let full = false
      for (let i = alive.length - 1; i >= 0; i--) {
        const c = alive[i]
        const h = lay!.heights[c.idx]
        if (!full && used + GAP + h <= lay!.total + 1) {
          used += GAP + h
        } else {
          full = true
          c.phase = 'out'
          later(EXIT_MS, () => {
            cs = cs.filter((x) => x !== c)
            commit()
          })
        }
      }
      ty = { idx, phase: 'pre' }
      commit()
      const mine = ty
      flip(() => {
        if (ty === mine) { mine.phase = 'in'; commit() }
      })
      schedule(TYPING_MS, showMessage)
    }

    const showMessage = () => {
      const idx = ty ? ty.idx : n % count
      const card: LiveCard = { id: ++uid, idx, phase: 'pre' }
      if (ty) ty.phase = 'out'
      cs.push(card)
      commit()
      flip(() => { card.phase = 'in'; commit() })
      const gone = ty
      later(250, () => {
        if (ty === gone) { ty = null; commit() }
      })
      n++
      schedule(idx === count - 1 ? LOOP_PAUSE_MS : MESSAGE_GAP_MS - TYPING_MS, startTyping)
    }

    // Pausa si el bloque no se ve o la pestaña está oculta
    let visible = true
    const evaluate = () => setPaused(!visible || document.hidden)
    // Puede llegar más de una entrada junta: vale la última (el estado actual)
    const io = new IntersectionObserver((entries) => { visible = entries[entries.length - 1].isIntersecting; evaluate() })
    io.observe(el)
    document.addEventListener('visibilitychange', evaluate)

    // Resize: solo se vuelven a medir las tarjetas, la secuencia sigue donde estaba
    const ro = new ResizeObserver(() => {
      const m = measure()
      if (m) { lay = m; setLayout(m) }
    })
    ro.observe(el)

    // Si el usuario activa reduced motion en pleno loop: se detiene y vuelve la lista estática
    const onReduced = () => {
      if (!reducedMq.matches) return
      stop()
      setLive(false)
      setCards([])
      setTyping(null)
    }
    reducedMq.addEventListener('change', onReduced)

    const stop = () => {
      window.clearTimeout(timer)
      timer = 0
      pending = null
      aux.forEach((t) => window.clearTimeout(t))
      aux.clear()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', evaluate)
      reducedMq.removeEventListener('change', onReduced)
    }

    schedule(FIRST_TYPING_MS, startTyping)
    return stop
  }, [root, list, count])

  return { live, cards, typing, layout }
}
