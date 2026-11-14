export const site = {
  brand: 'Paz',
  /** Nombre completo confirmado por el cliente. Para SEO, alt y metadatos; en pantalla se usa 'Paz'. */
  givenName: 'María Paz',
  familyName: 'Frisenberg',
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

export const fullName = `${site.givenName} ${site.familyName}`

export const whatsappHref = `https://wa.me/${site.whatsappNumber}`
export const instagramHref = `https://instagram.com/${site.instagramHandle}`

// Placeholders del cliente: se muestran tal cual, entre corchetes.
export const placeholders = {
  bio: '[Bio breve: tu recorrido, con qué tipo de marcas trabajás y cómo es tu forma de comunicar.]',
  aboutPhoto: 'Foto de Paz · trabajando',
} as const
