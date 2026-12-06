import type { CSSProperties } from 'react'
import { methodIntro, methodSteps } from '../data/method'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

export function Method() {
  return (
    <section id="metodo" aria-labelledby="metodo-t" className="stack cv-auto cv-method bg-ciruela text-rosado">
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div className="grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-suave">Método</Eyebrow>
            <KTitle id="metodo-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
              Antes de comunicar, hay que <em>entender</em>.
            </KTitle>
          </div>
          <div className="flex max-w-[620px] flex-col gap-4 text-[18px] text-suave">
            <p className="m-0">{methodIntro[0]}</p>
            <details className="more">
              <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
              <div className="mt-3 flex flex-col gap-4">
                {methodIntro.slice(1).map((p) => <p key={p} className="m-0">{p}</p>)}
              </div>
            </details>
          </div>
        </div>

        <ol className="steps m-0 list-none p-0">
          {methodSteps.map((s, i) => (
            <li key={s.n} className="step" style={{ '--i': i } as CSSProperties}>
              <div className="step-card">
                <span className="step-n" aria-hidden="true">{s.n}</span>
                <div className="flex max-w-[680px] min-w-0 flex-col gap-4">
                  <h3 className="m-0 font-display text-[clamp(30px,3.4vw,40px)] leading-[1.1] font-normal">{s.name}</h3>
                  <p className="m-0 font-display text-[22px] italic text-suave">{s.lead}</p>
                  <details className="more">
                    <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
                    <div className="mt-3 flex flex-col gap-4 text-[18px]">
                      <p className="m-0">{s.intro}</p>
                      {s.more.map((p) => <p key={p} className="m-0">{p}</p>)}
                      <p className="m-0 border-l-2 border-linea-fuerte pl-4 text-[17px] text-suave">
                        <strong className="font-semibold text-rosado">Qué obtenemos:</strong> {s.gets}
                      </p>
                    </div>
                  </details>
                </div>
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
