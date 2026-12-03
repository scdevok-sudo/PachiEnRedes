import { site } from '../data/site'

/* Modelo, validación, mensaje de WhatsApp y envío del formulario "armá tu consulta". */

export const SERVICIOS = [
  'Gestión de redes',
  'Creación de contenidos',
  'Consultoría',
  'Estrategia de comunicación digital',
  'Todavía no sé',
] as const
export const NO_SE = 'Todavía no sé'

// `msg` es el fragmento que va en el mensaje de WhatsApp, en primera persona.
export const ETAPAS = [
  { value: 'Recién empiezo', msg: 'estoy recién empezando' },
  { value: 'Tengo redes pero sin estrategia', msg: 'tengo redes pero todavía sin estrategia' },
  { value: 'Quiero crecer lo que ya tengo', msg: 'quiero hacer crecer lo que ya tengo' },
] as const
export const PLAZOS = [
  { value: 'Lo antes posible', msg: 'busco arrancar lo antes posible' },
  { value: 'En el mes', msg: 'busco arrancar en el mes' },
  { value: 'En 1 a 3 meses', msg: 'busco arrancar en 1 a 3 meses' },
  { value: 'Estoy explorando', msg: 'por ahora estoy explorando' },
] as const

export interface ConsultaData {
  servicios: string[]
  marca: string
  web: string
  etapa: string
  plazo: string
  nombre: string
  whatsapp: string
  correo: string
  mensaje: string
}

export const emptyConsulta: ConsultaData = {
  servicios: [], marca: '', web: '', etapa: '', plazo: '', nombre: '', whatsapp: '', correo: '', mensaje: '',
}

// Límites compartidos con apps-script/Code.gs
export const LIMITS = { marca: 80, web: 120, nombre: 80, whatsapp: 30, correo: 120, mensaje: 600 } as const

// ---- Validación ---------------------------------------------------------------------------

export type Errors = Partial<Record<keyof ConsultaData, string>>

/** Teléfono tolerante: acepta +54 9 11 1234-5678, (011) 15 1234 5678, 11 1234 5678, etc. Solo mira
    caracteres permitidos y que haya entre 8 y 15 dígitos (máximo de E.164). No valida prefijos. */
export function validWhatsapp(v: string): boolean {
  const t = v.trim()
  if (!/^\+?[\d\s().-]+$/.test(t)) return false
  const digits = t.replace(/\D/g, '').length
  return digits >= 8 && digits <= 15
}
export const validCorreo = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())

export function validate(step: 1 | 2 | 3, d: ConsultaData): Errors {
  const e: Errors = {}
  if (step === 1 && d.servicios.length === 0) e.servicios = 'Elegí al menos una opción.'
  if (step === 2 && !d.marca.trim()) e.marca = 'Contame el nombre de tu marca o emprendimiento.'
  if (step === 3) {
    if (!d.nombre.trim()) e.nombre = 'Decime tu nombre.'
    const wa = d.whatsapp.trim()
    const mail = d.correo.trim()
    if (wa && !validWhatsapp(wa)) e.whatsapp = 'Revisá el número: usá solo dígitos, con o sin código de área (por ejemplo 11 2345 6789).'
    if (mail && !validCorreo(mail)) e.correo = 'Revisá el correo: falta algo (por ejemplo nombre@dominio.com).'
    if (!wa && !mail) e.whatsapp = 'Dejame un WhatsApp o un correo para poder responderte.'
  }
  return e
}

// ---- Mensaje de WhatsApp ------------------------------------------------------------------

const one = (s: string) => s.replace(/\s+/g, ' ').trim()
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const list = (a: string[]) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`)

const SALUDO = `Hola ${site.brand}, te escribo desde tu web.`

/** Texto del mensaje: primera persona, sin emojis, omite lo que está vacío. */
export function consultaText(d: Partial<ConsultaData> = {}): string {
  const nombre = one(d.nombre ?? '')
  const servicios = d.servicios ?? []
  const marca = one(d.marca ?? '')
  const web = one(d.web ?? '')
  const correo = one(d.correo ?? '')
  const mensaje = (d.mensaje ?? '').trim()
  const etapa = ETAPAS.find((x) => x.value === d.etapa)?.msg
  const plazo = PLAZOS.find((x) => x.value === d.plazo)?.msg

  const parts: string[] = [nombre ? `${SALUDO} Soy ${nombre}.` : SALUDO]
  if (servicios.length) {
    parts.push(
      servicios.length === 1 && servicios[0] === NO_SE
        ? 'Todavía no sé bien qué necesito.'
        : `Me interesa ${list(servicios.map(lower))}.`,
    )
  }
  if (marca) parts.push(`Mi marca es ${marca}${web ? ` (${web})` : ''}.`)
  else if (web) parts.push(`Mi Instagram o web es ${web}.`)
  const situacion = [etapa, plazo].filter(Boolean) as string[]
  if (situacion.length) parts.push(`${upper(situacion.join(' y '))}.`)
  if (correo) parts.push(`Mi correo es ${correo}.`)
  if (mensaje) parts.push(mensaje)
  if (parts.length === 1) parts.push('Quería hacerte una consulta.')
  return parts.join(' ')
}

/** Único lugar donde se arma el link de WhatsApp. El número sale de VITE_WHATSAPP_NUMBER. */
export function whatsappLink(d: Partial<ConsultaData> = {}): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(consultaText(d))}`
}

// ---- Envío --------------------------------------------------------------------------------

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT?.trim()

export interface SendResult { ok: boolean; error?: string }

/** POST al Apps Script con text/plain (request simple: sin preflight CORS). */
export async function sendConsulta(d: ConsultaData, opts: { keepalive?: boolean } = {}): Promise<SendResult> {
  const payload = {
    servicios: d.servicios,
    marca: d.marca.trim(),
    web: d.web.trim(),
    etapa: d.etapa,
    plazo: d.plazo,
    nombre: d.nombre.trim(),
    whatsapp: d.whatsapp.trim(),
    correo: d.correo.trim(),
    mensaje: d.mensaje.trim(),
    origen: typeof location !== 'undefined' ? location.origin + location.pathname : '',
  }
  if (!ENDPOINT) {
    if (import.meta.env.DEV) {
      console.warn('[consulta] VITE_FORM_ENDPOINT no está definida: envío simulado (mock local). Datos:', payload)
      await new Promise((r) => setTimeout(r, 800))
      return { ok: true }
    }
    return { ok: false, error: 'sin endpoint' }
  }
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), 15000)
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      keepalive: opts.keepalive,
      signal: ctrl.signal,
    })
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
    const json = (await res.json()) as { ok?: boolean; error?: string }
    return json.ok ? { ok: true } : { ok: false, error: json.error ?? 'respuesta inválida' }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'error de red' }
  } finally {
    clearTimeout(t)
  }
}
