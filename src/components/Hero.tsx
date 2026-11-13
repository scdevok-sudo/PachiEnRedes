import { useEffect, type CSSProperties } from 'react'
import { placeholders, site } from '../data/site'
import { ChatIcon } from './Icons'

const vars = (v: Record<string, number>) => v as unknown as CSSProperties

export function Hero() {
  // La entrada ya se mostró: en recargas de esta sesión no se repite.
  useEffect(() => {
    try { sessionStorage.setItem('paz-intro', '1') } catch { /* sin storage: se repite, no pasa nada */ }
  }, [])

  return (
    <section className="mx-auto box-border max-w-[1320px] px-[clamp(16px,4vw,56px)] pt-[clamp(24px,4vw,56px)] pb-[clamp(56px,7vw,96px)]">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
        <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7">
          <p className="m-0 flex items-center gap-2.5 text-[15px] tracking-[0.04em] text-muted uppercase">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-accent" />
            {site.brand} · {site.descriptor}
          </p>
          <h1 className="m-0 flex flex-col font-display text-[clamp(42px,6.4vw,96px)] leading-[0.98] font-extrabold tracking-[-0.035em]">
            <span className="line">
              <span className="line-in" style={vars({ '--i': 0 })}><span className="kw">Que</span> <span className="kw">tu marca</span> </span>
            </span>
            <span className="line">
              <span className="line-in" style={vars({ '--i': 1 })}><span className="kw">y tu audiencia</span> </span>
            </span>
            <span className="line">
              <span className="line-in" style={vars({ '--i': 2 })}><span className="kw">hablen</span> <span className="kw">el mismo</span> </span>
            </span>
            <span className="line">
              <span className="line-in" style={vars({ '--i': 3 })}>
                <span className="kw relative font-voice text-[1.1em] font-normal tracking-[-0.01em] text-accent italic">
                  idioma.
                  <svg className="underline-draw" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 11 C 70 3, 150 14, 296 5" pathLength="1" />
                  </svg>
                </span>
              </span>
            </span>
          </h1>
          <p className="m-0 max-w-[520px] text-[19px] text-muted">
            Gestión de redes, contenidos y estrategia de comunicación digital, pensados para conectar con tu audiencia ideal.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              className="btn btn-accent inline-flex min-h-[52px] items-center rounded-full bg-accent px-7 text-[17px] font-bold text-ink"
              href="#contacto"
            >
              Pedir una propuesta
            </a>
            <a
              className="btn btn-ghost inline-flex min-h-[52px] items-center rounded-full border-[1.5px] border-line px-7 text-[17px] font-bold text-paper"
              href="#trabajos"
            >
              Ver trabajos
            </a>
          </div>
        </div>

        <div className="flex max-w-[520px] min-w-0 flex-[1_1_380px] flex-col">
          <div className="hero-photo-wrap">
            <div className="hero-photo box-border flex aspect-[4/5] items-start rounded-[22px] border border-line bg-graphite p-[18px]">
              <span className="text-[13px] tracking-[0.06em] text-muted uppercase">{placeholders.heroPhoto}</span>
            </div>
          </div>
          <ul className="m-0 -mt-[72px] flex list-none flex-col gap-2.5 px-[clamp(8px,3vw,28px)] py-0">
            {site.heroNotifications.map((text, n) => (
              <li
                key={text}
                style={vars({ '--n': n })}
                className="notif flex gap-3 rounded-[18px] border border-white/[.14] bg-[rgba(40,43,49,.82)] px-4 py-3.5 backdrop-blur-[14px]"
              >
                <div aria-hidden="true" className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[10px] bg-accent text-ink">
                  <ChatIcon />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2 text-xs tracking-[0.05em] text-muted uppercase">
                    <span>Mensajes</span>
                    <span>ahora</span>
                  </div>
                  <div className="text-[15px] font-bold">{site.brand}</div>
                  <div className="notif-text text-[15px] leading-[1.4]">{text}</div>
                </div>
                <div aria-hidden="true" className="typing">
                  <i style={vars({ '--k': 0 })} />
                  <i style={vars({ '--k': 1 })} />
                  <i style={vars({ '--k': 2 })} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
