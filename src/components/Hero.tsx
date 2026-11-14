import { useEffect, type CSSProperties } from 'react'
import { heroImage } from '../data/hero-image'
import { site } from '../data/site'
import avif640 from '../assets/hero/paz-hero-640.avif'
import avif960 from '../assets/hero/paz-hero-960.avif'
import avif1280 from '../assets/hero/paz-hero-1280.avif'
import webp640 from '../assets/hero/paz-hero-640.webp'
import webp960 from '../assets/hero/paz-hero-960.webp'
import webp1280 from '../assets/hero/paz-hero-1280.webp'
import { NotificationStack } from './NotificationStack'

const avifSet = `${avif640} 640w, ${avif960} 960w, ${avif1280} 1280w`
const webpSet = `${webp640} 640w, ${webp960} 960w, ${webp1280} 1280w`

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
            <div className="hero-photo box-border rounded-[22px] border border-line bg-graphite">
              {/* Imagen principal (LCP): sin lazy, fetchpriority alto y preload en el <head> */}
              <picture>
                <source type="image/avif" srcSet={avifSet} sizes={heroImage.sizes} />
                <source type="image/webp" srcSet={webpSet} sizes={heroImage.sizes} />
                <img
                  src={webp960}
                  alt={heroImage.alt}
                  width={heroImage.width}
                  height={heroImage.height}
                  fetchPriority="high"
                  decoding="async"
                  style={{ objectPosition: heroImage.objectPosition }}
                />
              </picture>
            </div>
          </div>
          <NotificationStack />
        </div>
      </div>
    </section>
  )
}
