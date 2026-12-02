import { site } from '../data/site'

export function Header() {
  return (
    <header className="mx-auto box-border flex max-w-[1320px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-[clamp(16px,4vw,56px)] py-3.5">
      <a
        href="#inicio"
        aria-label={`${site.brand}, inicio`}
        className="inline-flex min-h-11 items-center font-display text-[30px] font-extrabold tracking-[-0.03em]"
      >
        {site.brand}
        <span className="text-rosado">.</span>
      </a>
      <nav aria-label="Principal" className="flex flex-wrap items-center gap-x-7 gap-y-1">
        <a className="navlink" href="#servicios">Servicios</a>
        <a className="navlink" href="#trabajos">Trabajos</a>
        <a className="navlink" href="#sobre-mi">Sobre mí</a>
        <a
          className="btn btn-ghost inline-flex min-h-11 items-center rounded-full border-[1.5px] border-linea px-5 font-bold text-rosado"
          href="#contacto"
        >
          Pedir una propuesta
        </a>
      </nav>
    </header>
  )
}
