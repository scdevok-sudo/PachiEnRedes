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
    <section className="mx-auto box-border max-w-[1320px] px-[clamp(16px,4vw,56px)] pt-[clamp(96px,10vw,128px)] pb-[clamp(56px,7vw,96px)]">
      <div className="flex flex-wrap items-center gap-x-16 gap-y-12">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col items-start gap-7">
          <p className="m-0 text-[12px] font-semibold tracking-[0.18em] text-suave uppercase">{site.tagline}</p>
          <h1 className="m-0 flex flex-col font-display text-[clamp(44px,5.6vw,72px)] leading-[1.04] font-normal tracking-[-0.01em]">
            <span className="line">
              <span className="line-in" style={vars({ '--i': 0 })}>Antes de comunicar, </span>
            </span>
            <span className="line">
              <span className="line-in" style={vars({ '--i': 1 })}>hay que <em>entender</em>.</span>
            </span>
          </h1>
          <p className="m-0 max-w-[520px] text-[clamp(16px,1.6vw,20px)] font-light text-suave">
            Entiendo tu empresa antes de tocar una publicación: analizo, defino público y objetivo, construyo el mensaje y lo ejecuto con una mirada propia.
          </p>
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-lima inline-flex min-h-[52px] items-center rounded-full px-7 text-[17px] font-semibold bg-lima text-ciruela" href="#contacto">
              Conversemos
            </a>
            <a className="btn btn-ghost inline-flex min-h-[52px] items-center rounded-full px-7 text-[17px] font-semibold border-[1.5px] border-linea-fuerte text-rosado" href="#trabajos">
              Ver casos
            </a>
          </div>
        </div>

        <div className="flex max-w-[520px] min-w-0 flex-[1_1_380px] flex-col">
          <div className="hero-photo-wrap">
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
          </div>
          <NotificationStack />
        </div>
      </div>
    </section>
  )
}
