import { site } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="bg-noche text-suave">
      <div className="mx-auto box-border flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-5 py-10 pr-[calc(clamp(16px,4vw,56px)+64px)] pl-[clamp(16px,4vw,56px)] text-[15px]">
        <a href="#inicio" aria-label={`${site.name}, ${site.role}. Volver al inicio`} className="inline-flex min-h-11 items-center">
          <Logo variant="horizontal" tone="reversa" className="h-12 w-[200px]" />
        </a>
        <span>
          Diseño y desarrollo:{' '}
          <a className="navlink text-rosado" href="https://scdev.com.ar" target="_blank" rel="noopener">
            SCdev<span className="sr-only"> (se abre en una pestaña nueva)</span>
          </a>
        </span>
      </div>
    </footer>
  )
}
