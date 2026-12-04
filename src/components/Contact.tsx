import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'
import { NEXT_STEPS } from '../data/form'
import { balanceHref, email, linkedinHref, site } from '../data/site'
import { ConsultaIsland } from './ConsultaIsland'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

const LINK = 'navlink inline-flex min-h-11 items-center font-semibold'

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="bg-ciruela text-rosado">
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Eyebrow className="text-suave">Contacto</Eyebrow>
              <KTitle id="contacto-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
                Tu marca tiene algo propio. Empecemos por descubrir cómo <em>comunicarlo</em>.
              </KTitle>
            </div>
            <div className="flex max-w-[480px] flex-col gap-4 text-[18px] text-suave">
              <p className="m-0">
                Si sentís que tu comunicación necesita una dirección, si estás por iniciar un proyecto o si querés encontrar nuevas oportunidades para tu marca u organización, me gustaría conocerlo.
              </p>
              <p className="m-0">Contame un poco sobre tu proyecto y qué estás buscando. A partir de ahí, podemos pensar el próximo paso.</p>
            </div>

            <div className="flex max-w-[480px] flex-col gap-4">
              <h3 className="m-0 font-display text-[28px] leading-[1.15] font-normal">¿Qué pasa después?</h3>
              <ol className="m-0 flex list-none flex-col gap-4 p-0">
                {NEXT_STEPS.map((t, i) => (
                  <li key={t} className="flex items-start gap-4">
                    <span aria-hidden="true" className="grid h-9 w-9 flex-none place-items-center rounded-full border-[1.5px] border-linea-fuerte text-[13px] font-bold">{i + 1}</span>
                    <span className="pt-1 text-suave">{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <ul className="m-0 flex list-none flex-col gap-1 p-0">
              <li>
                <a className={LINK} href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <a
                  className={LINK}
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener"
                  onClick={() => track('whatsapp_click', { location: 'contacto' })}
                >
                  Escribime por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a className={LINK} href={linkedinHref} target="_blank" rel="noopener">
                  LinkedIn<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
              <li>
                <a className={LINK} href={balanceHref} target="_blank" rel="noopener">
                  Conocé mi agencia<span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
            </ul>
          </div>
          <ConsultaIsland />
        </div>

        <p className="m-0 border-t border-linea pt-8 font-display text-[clamp(20px,2.2vw,26px)] leading-[1.3]">
          {site.name} · {site.tagline} · No todo está <em>dicho</em>.
        </p>
      </div>
    </section>
  )
}
