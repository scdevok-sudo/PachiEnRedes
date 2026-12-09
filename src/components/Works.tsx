import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, LazyMotion, m, type FeatureBundle, type Transition, type Variants } from 'motion/react'
import { works, worksIntro, type Work } from '../data/works'
import { track } from '../lib/analytics'
import { useMedia } from '../lib/useMedia'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'
import { MediaSlots } from './MediaSlots'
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
const rowV: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

/** Deja el elemento donde está en pantalla mientras cambia lo que tiene arriba. En el acordeón de mobile,
    cerrar una ventana alta mandaría la que se acaba de tocar fuera de la vista. Se suelta si la persona scrollea. */
function holdInPlace(el: Element) {
  const top = el.getBoundingClientRect().top
  const until = performance.now() + 700
  let held = true
  const release = () => { held = false }
  for (const type of ['touchstart', 'wheel', 'keydown']) window.addEventListener(type, release, { once: true, passive: true })
  const step = () => {
    if (!held) return
    const delta = el.getBoundingClientRect().top - top
    if (Math.abs(delta) >= 1) window.scrollBy({ top: delta, behavior: 'instant' })
    if (performance.now() < until) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

/** Contenido de una ventana. Se usa animado (abierta) y dentro de <noscript> (cerrada, para quien no tiene JS). */
function WindowContent({ work, animated }: { work: Work; animated: boolean }) {
  const Row = animated ? m.div : 'div'
  const rows: [string, string][] = [
    ['El desafío', work.challenge],
    ['Mi trabajo', work.whatIDid],
  ]
  const text = (
    <dl className="m-0 box-border flex max-w-[760px] flex-col gap-[22px] px-5 pt-2 pb-7">
      {rows.map(([term, text]) => (
        <Row key={term} {...(animated ? { variants: rowV } : {})}>
          <dt className="mb-1.5 text-[13px] tracking-[0.06em] font-semibold text-rosado uppercase">{term}</dt>
          <dd className="m-0 text-suave">{text}</dd>
        </Row>
      ))}
      <Row {...(animated ? { variants: rowV } : {})}>
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {work.areas.map((a) => <li key={a} className="rounded-full border border-linea px-3 py-1 text-[13px] text-suave">{a}</li>)}
        </ul>
      </Row>
      {work.role && (
        <Row {...(animated ? { variants: rowV } : {})}>
          <dd className="m-0 border-t border-linea pt-4 font-display text-[20px] text-rosado italic">{work.role}</dd>
          {work.tags && <dd className="m-0 mt-1.5 text-[15px] text-suave">{work.tags}</dd>}
        </Row>
      )}
      {work.link && (
        <Row {...(animated ? { variants: rowV } : {})}>
          <dd className="m-0">
            <a className="navlink font-semibold text-rosado" href={work.link.href} target="_blank" rel="noopener">
              {work.link.label}<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </dd>
        </Row>
      )}
    </dl>
  )
  // El material va solo en la ventana abierta con JS (`animated`); la copia de <noscript> es texto.
  const media = animated ? work.media : undefined
  return (
    <div className="work-body" data-media={media?.layout}>
      {media && <MediaSlots workId={work.id} media={media} />}
      {text}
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
      className="overflow-hidden border border-linea bg-medio"
      onKeyDown={onKeyDown}
    >
      <m.div
        layout={anim ? 'position' : false}
        className="win-bar box-border flex min-h-16 items-start gap-x-4 gap-y-2.5 py-4 pr-3.5 pl-5"
        data-closed={!open}
        onClick={onToggle}
        onPointerEnter={(e) => { if (!open && e.pointerType === 'mouse') onHover(work.id) }}
        onPointerLeave={() => onHover(null)}
      >
        <div aria-hidden="true" className="flex gap-1.5 self-start pt-2">
          <span className="h-[11px] w-[11px] rounded-full bg-rosado" />
          <span className="h-[11px] w-[11px] rounded-full bg-linea-fuerte" />
          <span className="h-[11px] w-[11px] rounded-full bg-linea-fuerte" />
        </div>
        <div className="flex min-w-0 flex-[1_1_240px] flex-col gap-1.5 py-1">
          <span className="text-[12px] font-semibold tracking-[0.18em] text-suave" aria-hidden="true">{work.n} / {String(works.length).padStart(2, '0')}</span>
          <h3 id={titleId} className="m-0 font-display text-[clamp(22px,2.4vw,28px)] leading-[1.15] font-normal">{work.name}</h3>
          <p className="m-0 text-[15px] text-suave">{work.subtitle}</p>
        </div>
        <button
          ref={btn}
          type="button"
          data-win-toggle
          className="win-toggle ml-auto h-11 w-11 flex-none cursor-pointer rounded-full border-[1.5px] border-linea-fuerte bg-transparent text-2xl leading-none text-rosado"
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
  // La primera ventana arranca abierta en desktop (el HTML prerenderizado la trae así; en mobile se cierra al montar).
  // En desktop pueden quedar varias abiertas; en mobile (< 768 px) es un acordeón exclusivo.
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

  // En mobile (acordeón exclusivo) todas arrancan cerradas; en desktop queda abierta la primera.
  useEffect(() => {
    if (!exclusive) return
    setOpen((o) => (Object.values(o).some(Boolean) ? {} : o))
  }, [exclusive])

  const toggle = useCallback((id: string) => {
    const willOpen = !open[id]
    if (willOpen) track('work_open', { work: id })
    const title = document.getElementById(`win-title-${id}`)
    if (willOpen && exclusive && title) holdInPlace(title)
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
      <section ref={section} id="proyectos" aria-labelledby="proyectos-t" className="stack bg-ciruela text-rosado" onPointerDown={requestFeatures} onFocus={requestFeatures}>
        <div className="mx-auto box-border flex max-w-[1320px] flex-col gap-10 px-[clamp(16px,4vw,56px)] py-[clamp(56px,8vw,104px)]">
          <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="flex flex-col gap-4">
              <Eyebrow className="text-suave">Proyectos</Eyebrow>
              <KTitle id="proyectos-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
                Cada proyecto es un desafío <em>diferente</em>.
              </KTitle>
            </div>
            <div className="flex max-w-[620px] flex-col gap-4 text-[18px] text-suave">
              <p className="m-0">{worksIntro[0]}</p>
              <details className="more">
                <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
                <div className="mt-3 flex flex-col gap-4">
                  {worksIntro.slice(1).map((p) => <p key={p} className="m-0">{p}</p>)}
                </div>
              </details>
            </div>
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
