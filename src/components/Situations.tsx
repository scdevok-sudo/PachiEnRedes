import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

const QUESTIONS = [
  '¿Sentís que tu marca tiene mucho para comunicar, pero no encontrás la manera de transmitirlo?',
  '¿Publicás, generás contenido y estás presente en distintos canales, pero sentís que falta una dirección?',
  '¿Tu comunicación no refleja realmente lo que ofrecés, lo que sabés hacer o aquello que te diferencia?',
  '¿Tu organización creció, cambió o incorporó nuevos servicios y necesitás ordenar la manera en que se comunica?',
  '¿La información circula de manera desorganizada entre los equipos y necesitás establecer criterios de comunicación interna?',
]

const VISIBLE = 2
const CLOSING = 'A veces, el problema no es la falta de contenido, de canales o de presencia. Es que todavía no encontramos qué queremos comunicar, a quién y para qué.'

export function Situations() {
  return (
    <section id="situaciones" aria-labelledby="situaciones-t" className="stack claro bg-rosado text-ciruela">
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-suave-ink">Situaciones</Eyebrow>
            <KTitle id="situaciones-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
              Situaciones que quizás te resulten <em>familiares</em>.
            </KTitle>
          </div>
          <div className="flex flex-col">
            <ul className="m-0 flex list-none flex-col p-0">
              {QUESTIONS.slice(0, VISIBLE).map((q) => (
                <li key={q} className="border-t border-linea-clara py-5 font-display text-[clamp(20px,2vw,24px)] leading-[1.3]">{q}</li>
              ))}
            </ul>
            <details className="more border-t border-linea-clara pt-4">
              <summary className="navlink cursor-pointer text-[15px] font-semibold">Ver las otras situaciones</summary>
              <ul className="m-0 mt-2 flex list-none flex-col p-0">
                {QUESTIONS.slice(VISIBLE).map((q) => (
                  <li key={q} className="border-t border-linea-clara py-5 font-display text-[clamp(20px,2vw,24px)] leading-[1.3] first:border-t-0 last:border-b">{q}</li>
                ))}
              </ul>
              <p className="mt-6 mb-0 font-display text-[clamp(22px,2.6vw,32px)] leading-[1.2] text-balance">{CLOSING}</p>
            </details>
          </div>
        </div>
        <p className="m-0 text-[clamp(20px,2.2vw,26px)] font-display">Ahí es donde empieza mi trabajo</p>
      </div>
    </section>
  )
}
