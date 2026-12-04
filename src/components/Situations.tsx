import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'
import { RevealWords } from './RevealWords'

const QUESTIONS = [
  '¿Sentís que tu marca tiene mucho para comunicar, pero no encontrás la manera de transmitirlo?',
  '¿Publicás, generás contenido y estás presente en distintos canales, pero sentís que falta una dirección?',
  '¿Tu comunicación no refleja realmente lo que ofrecés, lo que sabés hacer o aquello que te diferencia?',
  '¿Tu organización creció, cambió o incorporó nuevos servicios y necesitás ordenar la manera en que se comunica?',
  '¿La información circula de manera desorganizada entre los equipos y necesitás establecer criterios de comunicación interna?',
]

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
          <ul className="m-0 flex list-none flex-col p-0">
            {QUESTIONS.map((q) => (
              <li key={q} className="border-t border-linea-clara py-5 font-display text-[clamp(20px,2vw,24px)] leading-[1.3] last:border-b">{q}</li>
            ))}
          </ul>
        </div>
        <div className="flex max-w-[980px] flex-col gap-6">
          <RevealWords
            className="m-0 font-display text-[clamp(26px,3.6vw,46px)] leading-[1.16] text-balance"
            text="A veces, el problema no es la falta de contenido, de canales o de presencia. Es que todavía no encontramos qué queremos comunicar, a quién y para qué."
          />
          <p className="m-0 text-[17px] font-semibold">Ahí es donde empieza mi trabajo</p>
        </div>
      </div>
    </section>
  )
}
