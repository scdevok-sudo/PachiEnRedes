import { methodIntro, methodSteps } from '../data/method'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

export function Method() {
  const last = methodSteps.length - 1
  return (
    <section id="metodo" aria-labelledby="metodo-t" className="stack cv-auto bg-ciruela text-rosado" style={{ containIntrinsicSize: 'auto 2600px' }}>
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-suave">Método</Eyebrow>
            <KTitle id="metodo-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
              Antes de comunicar, hay que <em>entender</em>.
            </KTitle>
          </div>
          <div className="flex max-w-[620px] flex-col gap-4 text-[18px] text-suave">
            {methodIntro.map((p) => <p key={p} className="m-0">{p}</p>)}
          </div>
        </div>

        <ol className="thread m-0 flex list-none flex-col gap-[var(--gap)] p-0">
          {methodSteps.map((s, i) => (
            <li key={s.n} data-reveal className="step pl-[60px] md:pl-[96px]">
              <span className={`node ${i === last ? 'node-last' : ''}`} aria-hidden="true">{s.n}</span>
              <div className="flex max-w-[680px] flex-col gap-4">
                <h3 className="m-0 font-display text-[clamp(30px,3.4vw,40px)] leading-[1.1] font-normal">{s.name}</h3>
                <p className="m-0 font-display text-[22px] italic text-suave">{s.lead}</p>
                <p className="m-0 text-[18px]">{s.intro}</p>
                <details className="more">
                  <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
                  <div className="mt-3 flex flex-col gap-4 text-[18px]">
                    {s.more.map((p) => <p key={p} className="m-0">{p}</p>)}
                  </div>
                </details>
                <p className="m-0 border-l-2 border-linea-fuerte pl-4 text-[17px] text-suave">
                  <strong className="font-semibold text-rosado">Qué obtenemos:</strong> {s.gets}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="m-0 max-w-[820px] font-display text-[clamp(28px,3.6vw,46px)] leading-[1.14] text-balance">
          <span className="block">No se trata de hacer más.</span>
          <span className="block">Se trata de hacer con <em>sentido</em>.</span>
        </p>
      </div>
    </section>
  )
}
