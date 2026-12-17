import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'
import { NECESIDADES, STEP_TITLES } from '../data/form'
import { balanceHref, email, instagramHandle, instagramHref, linkedinHref, site } from '../data/site'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

const LINK = 'navlink inline-flex min-h-11 items-center font-semibold'

/* El formulario ya no va en línea: "Contactar" abre el pop-up (ContactDialog). Sin JS es un enlace a WhatsApp. */
export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="stack stack-end bg-ciruela text-rosado">
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <Eyebrow className="text-suave">Contacto</Eyebrow>
              <KTitle id="contacto-t" className="m-0 max-w-[760px] font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
                Tu marca tiene algo propio. Empecemos por descubrir cómo <em>comunicarlo</em>.
              </KTitle>
            </div>
            <div className="flex max-w-[600px] flex-col gap-5">
              <div className="bubble bubble-dark text-[18px]">
                <p className="m-0">Contame un poco sobre tu proyecto y qué estás buscando. A partir de ahí, podemos pensar el próximo paso.</p>
                <details className="more mt-3 text-[17px] text-suave">
                  <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
                  <p className="mt-3 mb-0">
                    Si sentís que tu comunicación necesita una dirección, si estás por iniciar un proyecto o si querés encontrar nuevas oportunidades para tu marca u organización, me gustaría conocerlo.
                  </p>
                </details>
              </div>
              {/* Respuestas rápidas: abren el pop-up con la necesidad ya elegida. Sin JS son enlaces a WhatsApp con ese mensaje. */}
              <div role="group" aria-label={STEP_TITLES[1]} className="flex flex-col items-end gap-2">
                <p className="m-0 text-[13px] font-semibold tracking-[0.18em] text-suave uppercase">{STEP_TITLES[1]}</p>
                <ul className="m-0 flex list-none flex-col items-end gap-2 p-0">
                  {NECESIDADES.slice(0, 6).map((n) => (
                    <li key={n.value}>
                      <a
                        className="quick"
                        href={whatsappLink({ necesidades: [n.value] })}
                        target="_blank"
                        rel="noopener"
                        data-contact="contacto-respuesta"
                        data-necesidad={n.value}
                      >
                        {n.value}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="composer">
                <span className="composer-text" aria-hidden="true">Hola Paz, quiero contarte sobre mi proyecto</span>
                <a
                  className="btn btn-lima inline-flex min-h-12 flex-none items-center rounded-full bg-lima px-7 text-[17px] font-semibold text-ciruela"
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener"
                  data-contact="contacto"
                  data-magnet
                >
                  Contactar
                </a>
              </div>
            </div>
          </div>

          <ul className="m-0 flex list-none flex-col gap-1 p-0 lg:pt-14">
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
              <a className={LINK} href={instagramHref} target="_blank" rel="noopener">
                Instagram {instagramHandle}<span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
            <li>
              <a className={LINK} href={balanceHref} target="_blank" rel="noopener">
                Conocé mi agencia<span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          </ul>
        </div>

        <p className="m-0 border-t border-linea pt-8 font-display text-[clamp(20px,2.2vw,26px)] leading-[1.3]">
          {site.name} · {site.role} · <span className="whitespace-nowrap">No todo está <em>dicho</em>.</span>
        </p>
      </div>
    </section>
  )
}
