import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, LazyMotion, m, type FeatureBundle, type Transition, type Variants } from 'motion/react'
import { works, type Work } from '../data/works'
import { track } from '../lib/analytics'
import { useMedia } from '../lib/useMedia'
import { KTitle } from './KTitle'
import { WorksCursor } from './WorksCursor'

// `layout` está en domMax. El chunk de Motion no se pide al cargar: se pide cuando la sección
// Trabajos se acerca al viewport o ante el primer toque dentro de ella. Hasta entonces (y si el chunk
// no llega) las ventanas funcionan igual, solo que sin animación.
let openGate: (bundle: Promise<FeatureBundle>) => void
const gate = new Promise<FeatureBundle>((resolve) => { openGate = resolve })
let requested = false
const requestFeatures = () => {
  if (requested) return
  requested = true
  openGate(import('../lib/motionFeatures').then((mod) => mod.default))
}
const loadFeatures = () => gate

const spring: Transition = { type: 'spring', stiffness: 420, damping: 42, mass: 0.9 }

const bodyV: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: [0.2, 0.8, 0.2, 1] } },
}
const imageV: Variants = {
  hidden: { clipPath: 'inset(0 0 100% 0 round 14px)' },
  visible: { clipPath: 'inset(0 0 0% 0 round 14px)', transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] } },
}
const rowV: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

/** Contenido de una ventana. Se usa animado (abierta) y dentro de <noscript> (cerrada, para quien no tiene JS). */
function WindowContent({ work, animated }: { work: Work; animated: boolean }) {
  const Box = animated ? m.div : 'div'
  const Row = animated ? m.div : 'div'
  const rows: [string, string][] = [
    ['El desafío', work.challenge],
    ['Lo que hice', work.whatIDid],
    ['El resultado', work.result],
  ]
  return (
    <div className="box-border flex flex-wrap gap-x-10 gap-y-7 px-5 pt-2 pb-7">
      <Box {...(animated ? { variants: imageV } : {})} className="box-border aspect-[4/5] max-w-[360px] flex-[1_1_260px] rounded-[14px] border border-line bg-ink p-3.5">
        <span className="text-[13px] tracking-[0.06em] text-muted uppercase">{work.piecePlaceholder}</span>
      </Box>
      <dl className="m-0 flex flex-[1_1_320px] flex-col gap-[22px] self-center">
        {rows.map(([term, text]) => (
          <Row key={term} {...(animated ? { variants: rowV } : {})}>
            <dt className="mb-1.5 text-[13px] tracking-[0.06em] text-accent uppercase">{term}</dt>
            <dd className="m-0 max-w-[520px] text-muted">{text}</dd>
          </Row>
        ))}
      </dl>
    </div>
  )
}

interface WindowProps {
  work: Work
  open: boolean
  anim: boolean
  onToggle: () => void
  onClose: () => void
  onHover: (id: string | null) => void
}

function WorkWindow({ work, open, anim, onToggle, onClose, onHover }: WindowProps) {
  const titleId = `win-title-${work.id}`
  const bodyId = `win-body-${work.id}`
  const btn = useRef<HTMLButtonElement>(null)

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation()
      onClose()
      btn.current?.focus()
    }
  }

  // Sin animación (primer render, reduced motion, chunk sin cargar) los props quedan en su estado final.
  const initial = anim ? 'hidden' : false

  return (
    <m.article
      layout={anim}
      transition={{ layout: spring }}
      style={{ borderRadius: 16 }}
      className="overflow-hidden border border-line bg-graphite"
      onKeyDown={onKeyDown}
    >
      <m.div
        layout={anim ? 'position' : false}
        className="win-bar box-border flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2.5 py-2.5 pr-3.5 pl-5"
        data-closed={!open}
        onClick={onToggle}
        onPointerEnter={(e) => { if (!open && e.pointerType === 'mouse') onHover(work.id) }}
        onPointerLeave={() => onHover(null)}
      >
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="h-[11px] w-[11px] rounded-full bg-accent" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#4A4D55]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#4A4D55]" />
        </div>
        <h3 id={titleId} className="m-0 font-display text-[22px] font-bold tracking-[-0.01em]">{work.name}</h3>
        <span className="rounded-full border border-line px-3 py-1 text-sm text-muted">{work.format}</span>
        <button
          ref={btn}
          type="button"
          data-win-toggle
          className="win-toggle ml-auto h-11 w-11 cursor-pointer rounded-full border-[1.5px] border-line bg-transparent text-2xl leading-none text-paper"
          aria-expanded={open}
          aria-controls={bodyId}
          aria-labelledby={titleId}
        >
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      </m.div>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key="body"
            id={bodyId}
            role="region"
            aria-labelledby={titleId}
            layout={anim ? 'position' : false}
            variants={bodyV}
            initial={initial}
            animate="visible"
            exit={anim ? 'exit' : undefined}
          >
            <WindowContent work={work} animated />
          </m.div>
        )}
      </AnimatePresence>
      {/* Sin JS no hay forma de abrir la ventana: el HTML trae su contenido dentro de <noscript>. */}
      {!open && (
        <noscript>
          <div id={bodyId} role="region" aria-labelledby={titleId}>
            <WindowContent work={work} animated={false} />
          </div>
        </noscript>
      )}
    </m.article>
  )
}

export function Works() {
  // Como en la maqueta: la primera ventana arranca abierta. En desktop quedan varias abiertas;
  // en mobile (< 768 px) es un acordeón exclusivo.
  const [open, setOpen] = useState<Record<string, boolean>>({ [works[0].id]: true })
  const exclusive = useMedia('(max-width: 767px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const fine = useMedia('(hover: hover) and (pointer: fine)')
  const [ready, setReady] = useState(false)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const list = useRef<HTMLDivElement>(null)

  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    let alive = true
    gate.then(() => alive && setReady(true)).catch(() => {})
    const el = section.current
    // Proximidad medida con scroll real (no con IntersectionObserver, que también salta cuando
    // algo agranda el viewport). Pide el chunk cuando Trabajos está a menos de 900 px.
    let ticking = false
    const check = () => {
      ticking = false
      if (el && el.getBoundingClientRect().top < window.innerHeight + 900) {
        requestFeatures()
        window.removeEventListener('scroll', onScroll)
      }
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(check)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { alive = false; window.removeEventListener('scroll', onScroll) }
  }, [])

  // Al pasar a mobile con varias abiertas se deja solo la primera.
  useEffect(() => {
    if (!exclusive) return
    setOpen((o) => {
      const ids = works.map((w) => w.id).filter((id) => o[id])
      return ids.length > 1 ? { [ids[0]]: true } : o
    })
  }, [exclusive])

  const toggle = useCallback((id: string) => {
    const willOpen = !open[id]
    if (willOpen) track('work_open', { work: id })
    setOpen(exclusive ? (willOpen ? { [id]: true } : {}) : { ...open, [id]: willOpen })
    setHoverId(null)
  }, [open, exclusive])

  const close = useCallback((id: string) => setOpen((o) => ({ ...o, [id]: false })), [])

  // Flechas arriba y abajo mueven el foco entre las barras.
  const onListKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const target = e.target as HTMLElement
    if (!target.matches('[data-win-toggle]')) return
    const all = Array.from(list.current?.querySelectorAll<HTMLButtonElement>('[data-win-toggle]') ?? [])
    const next = all[all.indexOf(target as HTMLButtonElement) + (e.key === 'ArrowDown' ? 1 : -1)]
    if (next) {
      e.preventDefault()
      next.focus()
    }
  }

  const anim = ready && !reduced
  const hovered = works.find((w) => w.id === hoverId) ?? null

  return (
    <LazyMotion features={loadFeatures}>
      <section ref={section} id="trabajos" className="bg-ink text-paper" onPointerDown={requestFeatures} onFocus={requestFeatures}>
        <div className="mx-auto box-border flex max-w-[1320px] flex-col gap-10 px-[clamp(16px,4vw,56px)] py-[clamp(56px,8vw,104px)]">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
            <KTitle className="m-0 font-display text-[clamp(36px,5vw,68px)] leading-none font-extrabold tracking-[-0.03em]">Trabajos</KTitle>
            <p className="m-0 max-w-[380px] text-muted">Abrí cada ventana para ver cómo se pensó y qué resultó.</p>
          </div>
          <div ref={list} className="flex flex-col gap-3" onKeyDown={onListKeyDown}>
            {works.map((w) => (
              <WorkWindow
                key={w.id}
                work={w}
                open={!!open[w.id]}
                anim={anim}
                onToggle={() => toggle(w.id)}
                onClose={() => close(w.id)}
                onHover={setHoverId}
              />
            ))}
          </div>
        </div>
        {fine && !reduced && <WorksCursor work={hovered} active={!!hovered} />}
      </section>
    </LazyMotion>
  )
}
