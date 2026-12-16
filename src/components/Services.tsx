import { whatsappLink } from '../lib/consulta'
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
    <section id="servicios" aria-labelledby="servicios-t" className="stack claro cv-auto cv-services bg-rosado text-ciruela">
      <div className="wrap flex flex-col gap-[clamp(32px,5vw,56px)]">
        <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-suave-ink">Servicios</Eyebrow>
            <KTitle id="servicios-t" className="m-0 font-display text-[clamp(28px,3.4vw,42px)] leading-[1.14] font-normal text-balance">
              {servicesLead}
            </KTitle>
          </div>
          <div className="flex flex-col gap-4 text-[18px] text-suave-ink">
            <p className="m-0">{servicesIntro[0]}</p>
            <details className="more">
              <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
              <div className="mt-3 flex flex-col gap-4">
                {servicesIntro.slice(1).map((p) => <p key={p} className="m-0">{p}</p>)}
                <p className="m-0">{servicesClosing}</p>
              </div>
            </details>
          </div>
        </div>

        <ul className="svc-list m-0 list-none p-0">
          {services.map((s) => (
            <li key={s.id} className="svc">
              <article className="svc-row">
                <div className="svc-head">
                  <span className="svc-n" aria-hidden="true">{s.n}</span>
                  <div className="svc-main">
                    <h3 className="m-0 font-display text-[clamp(28px,3.2vw,40px)] leading-[1.1] font-normal text-balance">{s.title}</h3>
                    <details className="fold">
                      <summary className="navlink cursor-pointer text-[15px] font-semibold">Ver detalle<span className="sr-only"> de {s.title}</span></summary>
                      <div className="mt-2 mb-3 flex flex-col gap-5 text-[17px]">
                        <p className="svc-for m-0 font-semibold">{s.forWho}</p>
                        {s.description.map((p) => <p key={p} className="m-0">{p}</p>)}
                        <p className="svc-res m-0">
                          <strong className="font-semibold">El resultado:</strong> {s.result}
                        </p>
                        <p className="m-0 font-semibold">{s.includesLabel}</p>
                        {s.groupsIntro && <p className="m-0">{s.groupsIntro}</p>}
                        {s.groups.map((g, k) => <Group key={k} g={g} />)}
                        {s.resultMore?.map((p) => <p key={p} className="m-0">{p}</p>)}
                      </div>
                    </details>
                    <a
                      className="svc-cta navlink font-semibold"
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener"
                      data-contact={`servicio-${s.id}`}
                    >
                      Consultar<span className="sr-only"> por {s.title}</span>
                      <svg className="svc-arrow" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}
