import { site } from '../data/site'

export function Footer() {
  return (
    <footer className="bg-ink text-muted">
      <div className="mx-auto box-border flex max-w-[1320px] flex-wrap justify-between gap-x-6 gap-y-2 px-[clamp(16px,4vw,56px)] py-7 text-[15px]">
        <span>{site.brand} · {site.descriptor}</span>
        <span>
          Diseño y desarrollo:{' '}
          <a className="navlink text-paper" href="https://scdev.com.ar">SCdev</a>
        </span>
      </div>
    </footer>
  )
}
