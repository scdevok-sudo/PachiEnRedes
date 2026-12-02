import { useRef, type KeyboardEvent } from 'react'
import { site } from '../data/site'
import { Logo } from './Logo'

// "Método" se suma cuando exista la sección (Fase B): no se publica un enlace sin destino.
const LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#trabajos', label: 'Casos' },
  { href: '#sobre-mi', label: 'Sobre mí' },
]
const CTA = 'btn btn-solid items-center justify-center rounded-full bg-rosado font-semibold text-ciruela'

/* Píldora flotante, sólida (el vidrio queda reservado a las notificaciones).
   En mobile: símbolo + menú. El menú es un <details>, así abre también sin JS. */
export function Header() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => { if (menu.current) menu.current.open = false }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !menu.current?.open) return
    close()
    menu.current.querySelector('summary')?.focus()
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[25] flex justify-center px-3">
      <div className="pointer-events-auto relative box-border flex w-full items-center justify-between gap-4 rounded-full border border-linea bg-noche py-1.5 pr-1.5 pl-4 md:w-auto md:gap-8 md:pl-6">
        <a href="#inicio" aria-label={`${site.name}, inicio`} className="inline-flex min-h-11 min-w-11 items-center" onClick={close}>
          <Logo variant="simbolo" tone="reversa" className="h-8 w-8 md:hidden" />
          <Logo variant="horizontal" tone="reversa" className="hidden h-10 w-[168px] md:flex" />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 text-[15px] md:flex">
          {LINKS.map((l) => (
            <a key={l.href} className="navlink" href={l.href}>{l.label}</a>
          ))}
          <a className={`${CTA} inline-flex min-h-11 px-5`} href="#contacto">Conversemos</a>
        </nav>
        <details ref={menu} className="menu md:hidden" onKeyDown={onKeyDown}>
          <summary className="flex min-h-11 cursor-pointer items-center rounded-full border border-linea-fuerte px-5 text-[15px] font-semibold">Menú</summary>
          <nav aria-label="Principal" className="absolute inset-x-0 top-[calc(100%+8px)] flex flex-col gap-1 rounded-[28px] border border-linea bg-noche p-4">
            {LINKS.map((l) => (
              <a key={l.href} className="flex min-h-12 items-center px-3" href={l.href} onClick={close}>{l.label}</a>
            ))}
            <a className={`${CTA} mt-2 flex min-h-12`} href="#contacto" onClick={close}>Conversemos</a>
          </nav>
        </details>
      </div>
    </header>
  )
}
