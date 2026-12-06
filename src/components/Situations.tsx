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

/* Burbuja de chat. Sin JS o con reduced-motion se ve completa; extras.ts las va "escribiendo" con el scroll. */
function Bubble({ text }: { text: string }) {
  return (
    <li className="bubble" data-bubble>
      <span className="b-text">{text}</span>
    </li>
  )
}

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
          <div className="flex flex-col gap-5">
            <ul className="chat m-0 flex list-none flex-col gap-3 p-0">
              {QUESTIONS.slice(0, VISIBLE).map((q) => <Bubble key={q} text={q} />)}
            </ul>
            <details className="more">
              <summary className="navlink cursor-pointer text-[15px] font-semibold">Ver las otras situaciones</summary>
              <ul className="chat m-0 mt-4 flex list-none flex-col gap-3 p-0">
                {QUESTIONS.slice(VISIBLE).map((q) => <Bubble key={q} text={q} />)}
              </ul>
              <p className="mt-6 mb-0 font-display text-[clamp(22px,2.6vw,32px)] leading-[1.2] text-balance">{CLOSING}</p>
            </details>
            <p className="bubble bubble-out m-0 self-end" data-bubble>
              <span className="b-text">Ahí es donde empieza mi trabajo</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
