import type { CSSProperties } from 'react'
import { services, servicesClosing, servicesIntro, servicesLead, type IncludeGroup } from '../data/services'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

function Group({ g }: { g: IncludeGroup }) {
  return (
    <div className="flex flex-col gap-3">
      {g.title && <h4 className="m-0 font-display text-[22px] font-normal">{g.title}</h4>}
      {g.lead && <p className="m-0">{g.lead}</p>}
      {g.label && <p className="m-0 font-semibold">{g.label}</p>}
      <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 marker:text-musgo">
        {g.items.map((i) => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}

export function Services() {
  return (
    <section id="servicios" aria-labelledby="servicios-t" className="stack claro cv-auto bg-rosado text-ciruela" style={{ containIntrinsicSize: 'auto 2400px' }}>
      <div className="wrap flex flex-col gap-[clamp(32px,5vw,56px)]">
        <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-suave-ink">Servicios</Eyebrow>
            <KTitle id="servicios-t" className="m-0 font-display text-[clamp(28px,3.4vw,42px)] leading-[1.14] font-normal text-balance">
              {servicesLead}
            </KTitle>
          </div>
          <div className="flex flex-col gap-4 text-[18px] text-suave-ink">
            {servicesIntro.map((p) => <p key={p} className="m-0">{p}</p>)}
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {services.map((s, i) => (
            <article
              key={s.id}
              data-reveal
              style={{ '--i': i } as CSSProperties}
              className="card flex flex-col gap-5 rounded-[20px] border border-linea-clara p-7"
            >
              <div className="flex flex-col gap-3">
                <span className="text-[13px] font-semibold tracking-[0.18em] text-suave-ink" aria-hidden="true">{s.n}</span>
                <h3 className="m-0 font-display text-[clamp(26px,2.6vw,32px)] leading-[1.1] font-normal">{s.title}</h3>
              </div>
              <p className="m-0 font-semibold">{s.forWho}</p>
              {s.description.map((p) => <p key={p} className="m-0">{p}</p>)}
              <p className="m-0">
                <strong className="font-semibold">El resultado:</strong> {s.result}
              </p>
              <details className="fold">
                <summary className="navlink cursor-pointer text-[15px] font-semibold">{s.includesLabel}</summary>
                <div className="mt-4 flex flex-col gap-5 text-[17px]">
                  {s.groupsIntro && <p className="m-0">{s.groupsIntro}</p>}
                  {s.groups.map((g, k) => <Group key={k} g={g} />)}
                  {s.resultMore?.map((p) => <p key={p} className="m-0">{p}</p>)}
                </div>
              </details>
            </article>
          ))}
        </div>

        <p className="m-0 max-w-[820px] font-display text-[clamp(22px,2.4vw,30px)] leading-[1.25] text-balance">{servicesClosing}</p>
      </div>
    </section>
  )
}
