import { balanceHref, cv, fullName } from '../data/site'
import avif480 from '../assets/fotos/paz-trabajando-sonriendo-480.avif'
import avif800 from '../assets/fotos/paz-trabajando-sonriendo-800.avif'
import avif1200 from '../assets/fotos/paz-trabajando-sonriendo-1200.avif'
import webp480 from '../assets/fotos/paz-trabajando-sonriendo-480.webp'
import webp800 from '../assets/fotos/paz-trabajando-sonriendo-800.webp'
import webp1200 from '../assets/fotos/paz-trabajando-sonriendo-1200.webp'
import { Eyebrow } from './Eyebrow'
import { KTitle } from './KTitle'

const srcSet = (a: string, b: string, c: string) => `${a} 480w, ${b} 800w, ${c} 1200w`
/** La columna de la foto mide como máximo 440 px */
const PHOTO_SIZES = '(min-width: 480px) 440px, calc(100vw - 32px)'

const STATS: { value: string; label: string; small?: boolean; count?: number }[] = [
  { value: '+6', count: 6, label: 'años de experiencia en comunicación digital' },
  { value: '+20', count: 20, label: 'redes sociales administradas' },
  { value: 'Salud, deporte, bienestar, gastronomía, comercio y servicios', label: 'Experiencia en', small: true },
]

const BIO = [
  'Soy Técnica Superior Universitaria en Comunicación Digital y estudiante avanzada de la licenciatura en Comunicación Social. Me desarrollo en el campo de la comunicación estratégica y el marketing, combinando análisis, planificación, creatividad y producción.',
  'Me gusta hacer preguntas, encontrar conexiones y descubrir oportunidades que a veces quedan escondidas detrás de lo evidente. Creo que cada marca y organización tiene algo propio para comunicar, pero encontrar la manera de hacerlo requiere observación, criterio y una buena dosis de creatividad.',
  'Mi forma de trabajar combina pensamiento y ejecución. Me involucro en los proyectos desde la comprensión de la organización y la definición de una dirección estratégica hasta la producción de las acciones que permiten llevarla adelante. Me interesa que las ideas no se queden en el papel y que cada decisión tenga un propósito.',
  'Creo en la autenticidad, en la curiosidad y en las ideas que se animan a salir de lo establecido sin perder el fundamento.',
]

export function About() {
  return (
    <section id="sobre-mi" aria-labelledby="sobre-mi-t" className="stack claro cv-auto cv-about bg-crema text-ciruela">
      <div className="wrap flex flex-col gap-[clamp(40px,6vw,72px)]">
        <div>
          <h2 className="sr-only">Respaldo profesional</h2>
          <dl className="m-0 grid gap-x-10 gap-y-8 border-y border-linea-clara py-8 md:grid-cols-3">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col gap-2">
                <dt className={`text-[15px] text-suave-ink ${s.small ? 'order-1' : 'order-2'}`}>{s.label}</dt>
                <dd data-count={s.count} className={`stat m-0 font-display leading-[1.1] ${s.small ? 'order-2 ' : 'order-1 '}${s.small ? 'text-[clamp(22px,2.2vw,28px)]' : 'text-[clamp(44px,5vw,64px)]'}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-wrap items-start gap-x-[72px] gap-y-12">
          {/* data-reveal va en el contenedor y el recorte en <picture>: así el observador siempre lo ve */}
          <div data-reveal="clip" className="max-w-[440px] flex-[1_1_320px]">
            <picture className="block">
              <source type="image/avif" srcSet={srcSet(avif480, avif800, avif1200)} sizes={PHOTO_SIZES} />
              <source type="image/webp" srcSet={srcSet(webp480, webp800, webp1200)} sizes={PHOTO_SIZES} />
              <img
                src={webp800}
                alt={`${fullName} trabajando con su notebook`}
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/5] h-auto w-full rounded-[22px] object-cover"
              />
            </picture>
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            <Eyebrow className="text-suave-ink">Sobre mí</Eyebrow>
            <KTitle id="sobre-mi-t" className="m-0 font-display text-[clamp(32px,4vw,48px)] leading-[1.08] font-normal text-balance">
              Soy Paz. Me interesa lo que pasa <em>antes</em> de comunicar.
            </KTitle>
            <div className="flex max-w-[620px] flex-col gap-4 text-[18px]">
              <p className="m-0">{BIO[0]}</p>
              <details className="more">
                <summary className="navlink cursor-pointer text-[15px] font-semibold">Leer más</summary>
                <div className="mt-3 flex flex-col gap-4">
                  <p className="m-0 text-[17px] text-suave-ink">Mi recorrido profesional combina planificación, estrategia, gestión de redes sociales, producción de contenidos y análisis de métricas.</p>
                  {BIO.slice(1).map((p) => <p key={p} className="m-0">{p}</p>)}
                  <div className="flex flex-col gap-4 border-t border-linea-clara pt-6">
                    <h3 className="m-0 text-[13px] font-semibold tracking-[0.18em] uppercase">Formación académica</h3>
                    <p className="m-0">
                      <strong className="font-semibold">Tecnicatura Superior Universitaria en Comunicación Digital</strong>
                      <br />Universidad Nacional de La Plata. Finalizada.
                    </p>
                    <p className="m-0">
                      <strong className="font-semibold">Licenciatura en Comunicación Social</strong>
                      <br />Universidad Nacional de La Plata. En curso desde 2023.
                    </p>
                  </div>
                  <p className="m-0 font-display text-[22px] leading-[1.3]">
                    Creé Balance junto a dos colegas, una agencia que integra comunicación, marketing, estrategia de marca y tecnología para acompañar a empresas, instituciones, organizaciones y profesionales.
                  </p>
                </div>
              </details>
            </div>

            <a className="navlink font-semibold" href={balanceHref} target="_blank" rel="noopener">
              Conocé mi agencia<span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>

            {cv.available && (
              <a className="btn btn-solid inline-flex min-h-14 items-center self-start rounded-full bg-ciruela px-8 text-[17px] font-semibold text-rosado" href={cv.href} download={cv.filename}>
                Descargar mi currículum
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
