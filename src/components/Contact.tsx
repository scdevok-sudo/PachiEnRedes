import { track } from '../lib/analytics'
import { KTitle } from './KTitle'
import { instagramHref, site, whatsappHref } from '../data/site'

export function Contact() {
  return (
    <section id="contacto" className="on-accent bg-accent text-ink">
      <div className="mx-auto box-border flex max-w-[1320px] flex-col items-start gap-8 px-[clamp(16px,4vw,56px)] py-[clamp(64px,9vw,120px)]">
        <KTitle className="m-0 max-w-[960px] font-display text-[clamp(44px,8vw,120px)] leading-[0.95] font-extrabold tracking-[-0.04em] text-balance">
          Contame sobre tu marca.
        </KTitle>
        <p className="m-0 max-w-[480px] text-[19px]">Escribime y vemos por dónde empezar.</p>
        <div className="flex flex-wrap gap-3">
          <a
            className="btn btn-ink inline-flex min-h-14 items-center rounded-full bg-ink px-8 text-[18px] font-bold text-paper"
            href={whatsappHref}
            onClick={() => track('whatsapp_click', { location: 'contacto' })}
          >
            Escribir por WhatsApp
          </a>
          <a
            className="btn inline-flex min-h-14 items-center rounded-full border-2 border-ink px-8 text-[18px] font-bold"
            href={instagramHref}
          >
            @{site.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  )
}
