import { useEffect, type CSSProperties } from 'react'
import { heroImage } from '../data/hero-image'
import { whatsappLink } from '../lib/consulta'
import { site } from '../data/site'
import avif640 from '../assets/hero/paz-hero-640.avif'
import avif960 from '../assets/hero/paz-hero-960.avif'
import avif1280 from '../assets/hero/paz-hero-1280.avif'
import webp640 from '../assets/hero/paz-hero-640.webp'
import webp960 from '../assets/hero/paz-hero-960.webp'
import webp1280 from '../assets/hero/paz-hero-1280.webp'
import { Eyebrow } from './Eyebrow'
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
    <section className="mx-auto box-border max-w-[1320px] px-[clamp(16px,4vw,56px)] pt-[clamp(96px,10vw,128px)] pb-[clamp(56px,7vw,96px)]">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col items-start gap-7">
          <Eyebrow className="text-suave">{site.tagline}</Eyebrow>
          <h1 className="m-0 font-display text-[clamp(44px,5.6vw,72px)] leading-[1.04] font-normal tracking-[-0.01em]">
            <span className="line">
              <span className="line-in" style={vars({ '--i': 0 })}>No todo está</span>
            </span>
            <span className="line">
              <span className="line-in" style={vars({ '--i': 1 })}><em className="draw">dicho</em>.</span>
            </span>
          </h1>
          <p className="m-0 max-w-[560px] font-display text-[clamp(22px,2.4vw,30px)] leading-[1.2] text-balance text-rosado">
            Tu marca tiene algo propio. Hagamos que se sepa.
          </p>
          <div className="flex max-w-[520px] flex-col gap-3 text-[clamp(16px,1.5vw,18px)] font-light text-suave">
            <p className="m-0">Cada marca y organización tiene algo que la hace diferente.</p>
            <details className="more">
              <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
              <div className="mt-3 flex flex-col gap-4">
                <p className="m-0">Mi trabajo es descubrirlo, darle dirección y convertirlo en una comunicación con identidad, estrategia y creatividad.</p>
                <p className="m-0">
                  Analizo, planifico y desarrollo estrategias de comunicación que conectan lo que una organización es con lo que necesita transmitir.
                </p>
              </div>
            </details>
          </div>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-lima inline-flex min-h-[52px] items-center rounded-full px-7 text-[17px] font-semibold bg-lima text-ciruela" href={whatsappLink()} target="_blank" rel="noopener" data-contact="hero" data-magnet>
              Contactar
            </a>
            <a className="btn btn-ghost inline-flex min-h-[52px] items-center rounded-full px-7 text-[17px] font-semibold border-[1.5px] border-linea-fuerte text-rosado" href="#metodo">
              Ver cómo trabajo
            </a>
          </div>
        </div>

        <div className="hero-col flex max-w-[520px] min-w-0 flex-[1_1_380px] flex-col">
          <div className="hero-photo">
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
          <NotificationStack />
        </div>
      </div>
    </section>
  )
}
