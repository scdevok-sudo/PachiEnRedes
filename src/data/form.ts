/* Textos y opciones del formulario de contacto. Copy de Paz, sin cambios de redacción.
   Los rangos de inversión viven acá y solo acá: en pesos se desactualizan. Paz no aclaró si son por mes o por
   proyecto (pendiente): hasta confirmarlo no se afirma ninguna de las dos cosas, y en los textos del sitio se
   usa "inversión aproximada". La lista de necesidades también está en apps-script/Code.gs: mantenerlas iguales. */

/** `msg` es el fragmento que va en el mensaje de WhatsApp, en primera persona. */
export const NECESIDADES = [
  { value: 'Diagnosticar y ordenar mi comunicación', msg: 'diagnosticar y ordenar mi comunicación' },
  { value: 'Definir una estrategia de comunicación', msg: 'definir una estrategia de comunicación' },
  { value: 'Desarrollar un manual de comunicación', msg: 'desarrollar un manual de comunicación' },
  { value: 'Trabajar la comunicación interna de mi organización', msg: 'trabajar la comunicación interna de mi organización' },
  { value: 'Gestión de redes', msg: 'gestión de redes' },
  { value: 'Consultoría o asesoramiento', msg: 'consultoría o asesoramiento' },
  { value: 'Propuesta laboral o colaboración profesional', msg: 'plantearte una propuesta laboral o de colaboración profesional' },
  { value: 'Otro', msg: '' },
] as const
export const OTRO = 'Otro'

export const ETAPAS = [
  'Estoy comenzando',
  'Mi marca u organización ya está en funcionamiento',
  'Estoy atravesando un cambio o reposicionamiento',
  'Tengo un equipo de comunicación y necesito apoyo externo',
] as const

export const INVERSION_RANGOS = ['150 a 250 mil', '250 a 350 mil', '350 a 450 mil', '450 a 550 mil', '550 a 650 mil'] as const
export const PREFIERO_CONVERSARLO = 'Prefiero conversarlo'
export const INVERSIONES = [...INVERSION_RANGOS, PREFIERO_CONVERSARLO] as const

export const STEP_TITLES = {
  1: '¿Qué necesitás resolver?',
  2: 'Sobre tu proyecto',
  3: 'Cómo te contacto',
} as const

export const FIELD_LABELS = {
  etapa: '¿En qué etapa se encuentra tu proyecto?',
  web: 'Sitio web o redes sociales de tu marca u organización',
  inversion: '¿Cuánto estás dispuesto a invertir?',
  nombre: 'Nombre y apellido',
  correo: 'Correo electrónico',
  whatsapp: 'WhatsApp',
  mensaje: 'Contame un poco más sobre tu proyecto',
} as const

/** Límites compartidos con apps-script/Code.gs */
export const LIMITS = { nombre: 80, whatsapp: 30, correo: 120, web: 160, etapa: 80, inversion: 40, mensaje: 600 } as const

export const NEXT_STEPS = [
  'Recibo tu consulta y reviso la información que compartiste.',
  'Me contacto con vos para conocer mejor el proyecto y entender qué necesitás.',
  'Si encontramos una oportunidad de trabajo en común, preparo una propuesta con el alcance y la modalidad adecuados.',
]
