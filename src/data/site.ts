export const site = {
  brand: 'Paz',
  descriptor: 'Marketing y Comunicación Digital',
  /** Número de WhatsApp en formato internacional sin "+" ni espacios. Pendiente del cliente. */
  whatsappNumber: '',
  instagramHandle: 'pachionline',
  heroNotifications: [
    'Tu marca y tu audiencia todavía no hablan el mismo idioma.',
    'Si todavía no empezaste, estás a tiempo.',
    'Armemos la estrategia. ¿Hablamos?',
  ],
} as const

export const whatsappHref = `https://wa.me/${site.whatsappNumber}`
export const instagramHref = `https://instagram.com/${site.instagramHandle}`

// Placeholders del cliente: se muestran tal cual, entre corchetes.
export const placeholders = {
  bio: '[Bio breve: tu recorrido, con qué tipo de marcas trabajás y cómo es tu forma de comunicar.]',
  heroPhoto: 'Foto de Paz · retrato en blanco y negro',
  aboutPhoto: 'Foto de Paz · trabajando',
} as const
