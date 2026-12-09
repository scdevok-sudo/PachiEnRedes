/* Validación y envío del formulario. Solo lo importa ConsultaForm: queda en su chunk, fuera del bundle inicial. */
import type { ConsultaData } from './consulta'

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
