import { site } from '../data/site'
import { NECESIDADES, OTRO, PREFIERO_CONVERSARLO } from '../data/form'

/* Modelo y mensaje de WhatsApp del formulario "armá tu consulta". Lo usa toda la página: la validación y el
   envío están en envio.ts, que viaja solo con el formulario. */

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
