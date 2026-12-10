// Plausible. Solo existe si hay dominio: VITE_PLAUSIBLE_DOMAIN o, si no, el host de VITE_SITE_URL.
// Sin ninguno de los dos no se carga nada. El script va con defer y se agrega después del evento
// load, así que nunca compite con el render. Los eventos se encolan hasta que el script esté listo.
type Props = Record<string, string>
type Plausible = (name: string, opts?: { props: Props }) => void
declare global {
  interface Window {
    plausible?: Plausible
  }
}

export type AnalyticsEvent = 'whatsapp_click' | 'work_open' | 'chat_chip' | 'contact_open' | 'form_start' | 'form_step' | 'form_submit'

function resolveDomain(): string | undefined {
  if (import.meta.env.VITE_STAGING) return undefined // build:staging nunca carga analytics
  const explicit = import.meta.env.VITE_PLAUSIBLE_DOMAIN?.trim()
  if (explicit) return explicit
  const url = import.meta.env.VITE_SITE_URL?.trim()
  if (!url) return undefined
  try {
    return new URL(url).host
  } catch {
    return undefined
  }
}

const DOMAIN = resolveDomain()
const queue: [AnalyticsEvent, Props | undefined][] = []
let ready = false
let started = false

function send(name: AnalyticsEvent, props?: Props) {
  window.plausible?.(name, props ? { props } : undefined)
}

/** Llamar una vez, después de hidratar. */
export function initAnalytics() {
  if (!DOMAIN || started || typeof window === 'undefined') return
  started = true
  const load = () => {
    const s = document.createElement('script')
    s.defer = true
    s.dataset.domain = DOMAIN
    s.src = 'https://plausible.io/js/script.js'
    s.onload = () => {
      ready = true
      queue.splice(0).forEach(([n, p]) => send(n, p))
    }
    document.head.appendChild(s)
  }
  if (document.readyState === 'complete') load()
  else window.addEventListener('load', load, { once: true })
}

/** Registra un evento. Antes de que cargue el script queda en cola; sin dominio no hace nada. */
export function track(name: AnalyticsEvent, props?: Props) {
  if (!DOMAIN || typeof window === 'undefined') return
  if (ready) send(name, props)
  else queue.push([name, props])
}
