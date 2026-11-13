// GA4 liviano. Solo existe si hay VITE_GA_ID. El script de gtag.js se carga recién en la
// primera interacción o, si no hay ninguna, en un momento ocioso. Los eventos se encolan
// en dataLayer mientras tanto.
type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

const GA_ID = import.meta.env.VITE_GA_ID
let started = false

function ensureQueue() {
  if (window.gtag) return
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // gtag.js espera objetos Arguments en dataLayer, no arrays
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

function loadScript() {
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID!)}`
  document.head.appendChild(s)
}

/** Llamar una vez, después de hidratar. */
export function initAnalytics() {
  if (!GA_ID || started || typeof window === 'undefined') return
  started = true
  ensureQueue()
  let loaded = false
  const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const
  const go = () => {
    if (loaded) return
    loaded = true
    events.forEach((e) => window.removeEventListener(e, go))
    loadScript()
  }
  events.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }))
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
  if (idle) idle(go, { timeout: 5000 })
  else setTimeout(go, 3000)
}

export type AnalyticsEvent = 'whatsapp_click' | 'work_open' | 'chat_chip_select'

export function track(name: AnalyticsEvent, params?: Record<string, string>) {
  if (!GA_ID || typeof window === 'undefined') return
  ensureQueue()
  window.gtag!('event', name, params)
}
