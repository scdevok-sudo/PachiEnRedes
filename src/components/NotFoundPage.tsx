import { site } from '../data/site'
import { Eyebrow } from './Eyebrow'
import { Footer } from './Footer'
import { Logo } from './Logo'

/* Página 404 (dist/404.html). Como la de privacidad, es HTML estático sin JavaScript. */
export function NotFoundPage() {
  return (
    <div className="page flex min-h-svh flex-col">
      <header className="flex justify-center p-3">
        <a href="/" aria-label={`${site.name}, inicio`} className="inline-flex min-h-14 items-center rounded-full border border-linea bg-noche px-6">
          <Logo variant="horizontal" tone="reversa" className="h-9" />
        </a>
      </header>

      <main className="mx-auto box-border flex w-full max-w-[760px] flex-1 flex-col items-center justify-center gap-6 px-5 py-16 text-center">
        <Eyebrow className="text-suave">Error 404</Eyebrow>
        <h1 className="m-0 font-display text-[clamp(40px,8vw,72px)] leading-[1.06] font-normal text-balance">
          No encontramos esa <em>página</em>
        </h1>
        <p className="m-0 max-w-[440px] text-[18px] text-suave text-balance">El enlace que seguiste no existe o cambió de lugar.</p>
        <a className="btn btn-lima mt-2 inline-flex min-h-14 items-center rounded-full bg-lima px-8 text-[17px] font-semibold text-ciruela" href="/">
          Volver al inicio
        </a>
      </main>

      <Footer home="/" />
    </div>
  )
}
