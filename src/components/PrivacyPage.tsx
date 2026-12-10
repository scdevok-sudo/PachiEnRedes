import { email, privacy, site } from '../data/site'
import { Eyebrow } from './Eyebrow'
import { Footer } from './Footer'
import { Logo } from './Logo'

/* Política de privacidad (/privacidad/). Se renderiza a HTML estático en el build y no lleva JavaScript:
   no usar acá estado, efectos ni manejadores de eventos. El texto es el aprobado por el cliente. */

const Mail = () => (
  <a className="font-semibold break-words underline underline-offset-4" href={`mailto:${email}`}>{email}</a>
)

const H2 = 'mt-10 mb-3 font-display text-[clamp(24px,3vw,30px)] leading-[1.2] font-normal'

export function PrivacyPage() {
  return (
    <div className="page flex min-h-svh flex-col">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="flex justify-center bg-ciruela p-3">
        <div className="box-border flex w-full max-w-[760px] items-center justify-between gap-3 rounded-full border border-linea bg-noche py-2 pr-5 pl-4">
          <a href="/" aria-label={`${site.name}, inicio`} className="inline-flex min-h-11 items-center">
            <Logo variant="horizontal" tone="reversa" className="h-9" />
          </a>
          <a className="navlink text-[15px] font-semibold" href="/">Volver<span className="max-[419px]:sr-only">&nbsp;al inicio</span></a>
        </div>
      </header>

      <main id="contenido" className="claro flex-1 bg-rosado text-ciruela">
        <article className="mx-auto box-border max-w-[760px] px-[clamp(20px,5vw,40px)] py-[clamp(48px,8vw,96px)]">
          <Eyebrow className="text-suave-ink">{site.name}</Eyebrow>
          <h1 className="mt-4 mb-6 font-display text-[clamp(36px,6vw,56px)] leading-[1.06] font-normal text-balance">{privacy.title}</h1>
          <p className="m-0 text-[15px] text-suave-ink">Última actualización: <time dateTime={privacy.updated.iso}>{privacy.updated.label}</time></p>
          <p className="mt-4 mb-0">Responsable: María Paz Frisenberg. Contacto: <Mail /></p>

          <h2 className={H2}>Qué datos recopilamos</h2>
          <p className="m-0">
            Cuando completás el formulario de contacto, guardamos tu nombre, tu correo o WhatsApp, lo que necesitás, la etapa de tu proyecto, tu sitio o redes, el rango de inversión que elijas y tu mensaje. Para enviar la consulta necesitamos tu nombre y apellido y al menos una necesidad. Si no la enviás por WhatsApp, también necesitamos un correo o un número. El resto es opcional.
          </p>

          <h2 className={H2}>Para qué los usamos</h2>
          <p className="m-0">Solo para responder tu consulta y ponernos en contacto con vos. No vendemos tus datos ni los cedemos a terceros con fines comerciales.</p>

          <h2 className={H2}>Dónde se guardan</h2>
          <p className="m-0">
            Al enviar el formulario, tus datos se guardan en una planilla de Google (Google Sheets) a la que acceden Paz y SCdev, que desarrolló y mantiene el sitio, y Paz recibe un aviso por correo. Si elegís enviarlo por WhatsApp, además se abre esa aplicación con un mensaje que ya incluye lo que completaste, por lo que WhatsApp recibe ese texto al abrirse. El mensaje solo le llega a Paz si vos lo enviás desde esa aplicación, que tiene sus propias políticas.
          </p>

          <h2 className={H2}>Medición de visitas</h2>
          <p className="m-0">El sitio usa Plausible Analytics, que mide visitas de forma agregada, sin cookies y sin identificarte.</p>

          <h2 className={H2}>Cuánto tiempo los guardamos</h2>
          <p className="m-0">Mientras sea necesario para atender tu consulta y la relación comercial que surja de ella. Podés pedir que los eliminemos cuando quieras.</p>

          <h2 className={H2}>Tus derechos</h2>
          <p className="m-0">Podés pedir acceso, corrección o eliminación de tus datos escribiendo a <Mail />.</p>
          <p className="mt-6 mb-0 border-t border-linea-clara pt-6 text-[15px] text-suave-ink">
            El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que se interpongan con relación al incumplimiento de las normas sobre protección de datos personales.
          </p>
        </article>
      </main>

      <Footer home="/" />
    </div>
  )
}
