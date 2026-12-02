import type { CSSProperties } from 'react'
import { services } from '../data/services'
import { ServiceIconView } from './Icons'
import { KTitle } from './KTitle'

export function Services() {
  return (
    <section id="servicios" className="claro bg-rosado text-ciruela">
      <div className="mx-auto box-border flex max-w-[1320px] flex-col gap-12 px-[clamp(16px,4vw,56px)] py-[clamp(56px,8vw,104px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <KTitle className="m-0 font-display text-[clamp(28px,3.6vw,36px)] leading-[1.1] font-normal max-w-[640px] text-balance">
            Lo que puedo hacer por tu marca
          </KTitle>
          <p className="m-0 max-w-[380px] text-suave-ink">
            Cada marca habla distinto. Empiezo por escuchar la tuya y armo el trabajo a medida.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {services.map((s, i) => {
            const featured = i === 0
            return (
              <article
                key={s.id}
                data-reveal
                style={{ '--i': i } as CSSProperties}
                className={
                  'card flex min-h-[300px] flex-col justify-between gap-10 rounded-[20px] border p-7 ' +
                  (featured ? 'border-ciruela bg-ciruela text-rosado' : 'border-linea-clara')
                }
              >
                <ServiceIconView name={s.icon} className={featured ? 'text-rosado' : 'text-ciruela'} />
                <div className="flex flex-col gap-2.5">
                  <h3 className="m-0 font-display text-[28px] font-normal">{s.title}</h3>
                  <p className={'m-0 ' + (featured ? 'text-suave' : 'text-suave-ink')}>{s.description}</p>
                  <a
                    className={'navlink self-start font-bold ' + (featured ? 'text-rosado' : '')}
                    href="#contacto"
                    aria-label={`Consultar por ${s.title}`}
                  >
                    Consultar
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
