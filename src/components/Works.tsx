import { useState } from 'react'
import { track } from '../lib/analytics'
import { works, type Work } from '../data/works'

function WorkWindow({ work, open, onToggle }: { work: Work; open: boolean; onToggle: () => void }) {
  const titleId = `win-title-${work.id}`
  const bodyId = `win-body-${work.id}`
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-graphite">
      <div className="box-border flex min-h-16 flex-wrap items-center gap-x-4 gap-y-2.5 py-2.5 pr-3.5 pl-5">
        <div aria-hidden="true" className="flex gap-1.5">
          <span className="h-[11px] w-[11px] rounded-full bg-accent" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#4A4D55]" />
          <span className="h-[11px] w-[11px] rounded-full bg-[#4A4D55]" />
        </div>
        <h3 id={titleId} className="m-0 font-display text-[22px] font-bold tracking-[-0.01em]">{work.name}</h3>
        <span className="rounded-full border border-line px-3 py-1 text-sm text-muted">{work.format}</span>
        <button
          type="button"
          className="win-toggle ml-auto h-11 w-11 cursor-pointer rounded-full border-[1.5px] border-line bg-transparent text-2xl leading-none text-paper"
          aria-expanded={open}
          aria-controls={bodyId}
          aria-labelledby={titleId}
          onClick={onToggle}
        >
          <span aria-hidden="true">{open ? '−' : '+'}</span>
        </button>
      </div>
      <div id={bodyId} role="region" aria-labelledby={titleId} hidden={!open}>
        <div className="box-border flex flex-wrap gap-x-10 gap-y-7 px-5 pt-2 pb-7">
          <div className="box-border aspect-[4/5] max-w-[360px] flex-[1_1_260px] rounded-[14px] border border-line bg-ink p-3.5">
            <span className="text-[13px] tracking-[0.06em] text-muted uppercase">{work.piecePlaceholder}</span>
          </div>
          <dl className="m-0 flex flex-[1_1_320px] flex-col gap-[22px] self-center">
            {[
              ['El desafío', work.challenge],
              ['Lo que hice', work.whatIDid],
              ['El resultado', work.result],
            ].map(([term, text]) => (
              <div key={term}>
                <dt className="mb-1.5 text-[13px] tracking-[0.06em] text-accent uppercase">{term}</dt>
                <dd className="m-0 max-w-[520px] text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  )
}

export function Works() {
  // Como en la maqueta: la primera ventana arranca abierta y cada una se abre y cierra por su cuenta.
  const [open, setOpen] = useState<Record<string, boolean>>({ [works[0].id]: true })
  return (
    <section id="trabajos" className="bg-ink text-paper">
      <div className="mx-auto box-border flex max-w-[1320px] flex-col gap-10 px-[clamp(16px,4vw,56px)] py-[clamp(56px,8vw,104px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="m-0 font-display text-[clamp(36px,5vw,68px)] leading-none font-extrabold tracking-[-0.03em]">Trabajos</h2>
          <p className="m-0 max-w-[380px] text-muted">Abrí cada ventana para ver cómo se pensó y qué resultó.</p>
        </div>
        <div className="flex flex-col gap-3">
          {works.map((w) => (
            <WorkWindow key={w.id} work={w} open={!!open[w.id]} onToggle={() => {
                if (!open[w.id]) track('work_open', { work: w.id })
                setOpen((o) => ({ ...o, [w.id]: !o[w.id] }))
              }} />
          ))}
        </div>
      </div>
    </section>
  )
}
