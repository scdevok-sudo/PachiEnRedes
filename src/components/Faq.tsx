import { faq } from '../data/faq'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

export function Faq() {
  return (
    <section id="preguntas" aria-labelledby="preguntas-t" className="stack claro cv-auto bg-rosado text-ciruela" style={{ containIntrinsicSize: 'auto 1100px' }}>
      <div className="wrap grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col gap-4">
          <Eyebrow className="text-suave-ink">Preguntas</Eyebrow>
          <KTitle id="preguntas-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
            Preguntas <em>frecuentes</em>
          </KTitle>
        </div>
        <div className="flex flex-col">
          {faq.map((f) => (
            <details key={f.q} className="faq border-t border-linea-clara last:border-b">
              <summary className="cursor-pointer py-5 font-display text-[clamp(20px,2vw,24px)] leading-[1.3]">{f.q}</summary>
              <p className="m-0 max-w-[640px] pb-6 text-[17px] text-suave-ink">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
