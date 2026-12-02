import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="bg-noche text-suave">
      <div className="mx-auto box-border flex max-w-[1320px] flex-wrap justify-between gap-x-6 gap-y-2 pl-[clamp(16px,4vw,56px)] pr-[calc(clamp(16px,4vw,56px)+64px)] py-7 text-[15px]">
        <span>{site.brand} · {site.descriptor}</span>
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
