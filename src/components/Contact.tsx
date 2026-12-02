import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'
import { ConsultaIsland } from './ConsultaIsland'
import { KTitle } from './KTitle'
import { instagramHref, site } from '../data/site'

export function Contact() {
  return (
    <section id="contacto" className="bg-ciruela text-rosado">
      <div className="mx-auto box-border flex max-w-[1320px] flex-col items-start gap-8 px-[clamp(16px,4vw,56px)] py-[clamp(64px,9vw,120px)]">
        <KTitle className="m-0 font-display text-[clamp(28px,3.6vw,36px)] leading-[1.1] font-normal max-w-[960px] text-balance">
          Contame sobre tu marca.
        </KTitle>
        <div className="grid w-full items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          <div className="flex flex-col items-start gap-8">
            <p className="m-0 max-w-[480px] text-[19px]">Armá tu consulta en tres pasos o escribime directo, y vemos por dónde empezar.</p>
            <div className="flex flex-wrap gap-3">
              <a
                className="btn btn-solid inline-flex min-h-14 items-center rounded-full bg-rosado px-8 text-[17px] font-semibold text-ciruela"
                href={whatsappLink()}
                target="_blank"
                rel="noopener"
                onClick={() => track('whatsapp_click', { location: 'contacto' })}
              >
                Escribir por WhatsApp<span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <a
                className="btn btn-ghost inline-flex min-h-14 items-center rounded-full border-[1.5px] border-linea-fuerte px-8 text-[17px] font-semibold"
                href={instagramHref}
              >
                @{site.instagramHandle}
              </a>
            </div>
          </div>
          <ConsultaIsland />
        </div>
      </div>
    </section>
  )
}
