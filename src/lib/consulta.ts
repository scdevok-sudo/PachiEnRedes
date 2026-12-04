import { site } from '../data/site'
import { NECESIDADES, OTRO, PREFIERO_CONVERSARLO } from '../data/form'

/* Modelo, validación, mensaje de WhatsApp y envío del formulario "armá tu consulta". */

export interface ConsultaData {
  necesidades: string[]
  etapa: string
  web: string
  inversion: string
  nombre: string
  whatsapp: string
  correo: string
  mensaje: string
}

export const emptyConsulta: ConsultaData = {
  necesidades: [], etapa: '', web: '', inversion: '', nombre: '', whatsapp: '', correo: '', mensaje: '',
}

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
  if (step === 1 && d.necesidades.length === 0) e.necesidades = 'Elegí al menos una opción.'
  // El paso 2 es todo opcional: la inversión nunca bloquea el envío.
  if (step === 3) {
    if (!d.nombre.trim()) e.nombre = 'Decime tu nombre y apellido.'
    const wa = d.whatsapp.trim()
    const mail = d.correo.trim()
    if (wa && !validWhatsapp(wa)) e.whatsapp = 'Revisá el número: usá solo dígitos, con o sin código de área (por ejemplo 11 2345 6789).'
    if (mail && !validCorreo(mail)) e.correo = 'Revisá el correo: falta algo (por ejemplo nombre@dominio.com).'
    if (!wa && !mail) e.whatsapp = 'Dejame un correo o un WhatsApp para poder responderte.'
  }
  return e
}

// ---- Mensaje de WhatsApp ------------------------------------------------------------------

const one = (s: string) => s.replace(/\s+/g, ' ').trim()
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)
const list = (a: string[]) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a[a.length - 1]}`)
const SALUDO = `Hola ${site.brand}, te escribo desde tu web.`

/** Texto del mensaje: primera persona, voseo, sin emojis, omite lo que está vacío. */
export function consultaText(d: Partial<ConsultaData> = {}): string {
  const nombre = one(d.nombre ?? '')
  const web = one(d.web ?? '')
  const etapa = one(d.etapa ?? '')
  const inversion = one(d.inversion ?? '')
  const mensaje = (d.mensaje ?? '').trim()
  const elegidas = d.necesidades ?? []
  const concretas = NECESIDADES.filter((n) => n.msg && elegidas.includes(n.value)).map((n) => n.msg)

  const parts: string[] = [nombre ? `${SALUDO} Soy ${nombre}.` : SALUDO]
  if (concretas.length) parts.push(`Necesito ${list(concretas)}.`)
  else if (elegidas.includes(OTRO)) parts.push('Tengo otra consulta para hacerte.')
  if (etapa) parts.push(`Mi proyecto está en etapa: ${lower(etapa)}.`)
  if (web) parts.push(`Mi sitio o redes: ${web}.`)
  if (inversion) parts.push(inversion === PREFIERO_CONVERSARLO ? 'Sobre la inversión, prefiero conversarlo.' : `Mi inversión aproximada: ${inversion}.`)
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
    necesidades: d.necesidades,
    etapa: d.etapa,
    web: d.web.trim(),
    inversion: d.inversion,
    nombre: d.nombre.trim(),
    correo: d.correo.trim(),
    whatsapp: d.whatsapp.trim(),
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
