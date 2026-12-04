import { useRef, type KeyboardEvent } from 'react'
import { track } from '../lib/analytics'
import { whatsappLink } from '../lib/consulta'
import { site } from '../data/site'
import { WhatsAppIcon } from './Icons'
import { Logo } from './Logo'

const LINKS = [
  { href: '#metodo', label: 'Método' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
]
// Relleno blanco rosado con texto ciruela: el único lima de la pantalla es el del hero.
const CTA = 'btn btn-solid items-center justify-center rounded-full bg-rosado font-semibold text-ciruela'
const WA = 'btn btn-ghost btn-wa inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border-[1.5px] border-linea-fuerte text-rosado'

/* Píldora flotante, sólida (el vidrio queda reservado a las notificaciones).
   En mobile: símbolo, WhatsApp, Contactar y menú. El menú es un <details>, así abre también sin JS. */
export function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => { if (menu.current) menu.current.open = false }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !menu.current?.open) return
    close()
    menu.current.querySelector('summary')?.focus()
  }
  const wa = (location: string) => ({
    href: whatsappLink(),
    target: '_blank',
    rel: 'noopener',
    'aria-label': 'Escribir por WhatsApp',
    onClick: () => track('whatsapp_click', { location }),
  })

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 z-[25] flex justify-center">
      <div className="pointer-events-auto relative box-border flex w-full items-center justify-between gap-2 rounded-full border border-linea bg-noche py-2 pr-2 pl-3 md:w-auto md:gap-6 md:pl-6">
        <div className="scroll-progress" aria-hidden="true" />
        <a href="#inicio" aria-label={`${site.name}, inicio`} className="inline-flex min-h-11 min-w-11 items-center" onClick={close}>
          <Logo variant="simbolo" tone="reversa" className="h-8 md:hidden" />
          <Logo variant="horizontal" tone="reversa" className="hidden h-9 md:block" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-6 text-[15px] md:flex">
          {LINKS.map((l) => (
            <a key={l.href} className="navlink" href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a className={WA} {...wa('header')}><WhatsAppIcon /></a>
          <a className={`${CTA} inline-flex min-h-11 px-4 text-[15px] max-[359px]:px-3 md:px-5`} href={whatsappLink()} target="_blank" rel="noopener" data-contact="header" onClick={close}>Contactar</a>
          <details ref={menu} className="menu md:hidden" onKeyDown={onKeyDown}>
            <summary className="flex min-h-11 cursor-pointer items-center rounded-full border border-linea-fuerte px-4 text-[15px] font-semibold max-[359px]:px-3">Menú</summary>
            <nav aria-label="Principal (menú)" className="absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-[28px] border border-linea bg-noche p-4">
              {LINKS.map((l) => (
                <a key={l.href} className="flex min-h-12 items-center px-3" href={l.href} onClick={close}>{l.label}</a>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a className={`${CTA} flex min-h-12`} href={whatsappLink()} target="_blank" rel="noopener" data-contact="menu" onClick={close}>Contactar</a>
                <a className="btn btn-ghost btn-wa flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-linea-fuerte font-semibold" {...wa('header')} onClick={() => { track('whatsapp_click', { location: 'header' }); close() }}>
                  <WhatsAppIcon />WhatsApp
                </a>
              </div>
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}
