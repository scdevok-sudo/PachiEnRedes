export const site = {
  brand: 'Paz',
  /** Nombre completo confirmado por el cliente. Para SEO, alt y metadatos; en pantalla se usa 'Paz'. */
  givenName: 'María Paz',
  familyName: 'Frisenberg',
  /** Nombre y descriptor de la marca, como en el logo */
  name: 'Paz Frisenberg',
  role: 'Comunicadora estratégica',
  /** Etiqueta del hero (copy a aprobar) */
  tagline: 'Comunicación estratégica para empresas',
  /** Meta description y JSON-LD (copy a aprobar). Repetida en index.html: cambiar las dos. */
  description: 'Comunicación estratégica para empresas: entiendo tu empresa, defino público y objetivo, construyo el mensaje y lo ejecuto con una mirada propia.',
  /** Número de WhatsApp en formato internacional, sin "+" ni espacios. Sale de VITE_WHATSAPP_NUMBER (pendiente del cliente). */
  whatsappNumber: (import.meta.env?.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  instagramHandle: 'pachionline',
  heroNotifications: [
    'Te escribo porque vi que están por lanzar su nueva línea.',
    'Te dejo tres preguntas para ordenar la reunión del jueves.',
    'Propuesta enviada: diagnóstico, definición y ejecución.',
  ],
} as const

export const fullName = `${site.givenName} ${site.familyName}`

export const instagramHref = `https://instagram.com/${site.instagramHandle}`

// Placeholders del cliente: se muestran tal cual, entre corchetes.
export const placeholders = {
  bio: '[Bio breve: tu recorrido, con qué tipo de marcas trabajás y cómo es tu forma de comunicar.]',
  aboutPhoto: 'Foto de Paz · trabajando',
  privacy: '[Enlace a la política de privacidad: pendiente]',
} as const
