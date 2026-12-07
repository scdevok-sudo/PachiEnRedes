export const site = {
  brand: 'Paz',
  /** Nombre completo confirmado por el cliente. Para SEO, alt y metadatos; en pantalla se usa 'Paz'. */
  givenName: 'María Paz',
  familyName: 'Frisenberg',
  /** Nombre y descriptor de la marca, como en el logo */
  name: 'Paz Frisenberg',
  /** Descriptor confirmado por Paz: único para logo, hero, cierre y metadatos. */
  role: 'Comunicadora estratégica',
  /** Título de la pestaña, Open Graph y Twitter. Única fuente: index.html y el prerender la toman de acá. */
  title: 'Paz Frisenberg | Comunicadora estratégica',
  /** Meta description, Open Graph, Twitter y JSON-LD. Única fuente (basada en el hero de Paz). Tope razonable: 160 caracteres. */
  description: 'Descubro lo que hace diferente a tu marca u organización, le doy dirección y lo convierto en una comunicación con identidad, estrategia y creatividad.',
  locale: 'es_AR',
  /** Número de WhatsApp en formato internacional, sin "+" ni espacios. Sale de VITE_WHATSAPP_NUMBER (pendiente del cliente). */
  whatsappNumber: (import.meta.env?.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, ''),
  heroNotifications: [
    'Te escribo porque vi que están por lanzar su nueva línea.',
    'Te dejo tres preguntas para ordenar la reunión del jueves.',
    'Propuesta enviada: diagnóstico, definición y ejecución.',
  ],
} as const

/** PDF del currículum: el botón se muestra solo si el archivo existe al compilar. */
export const cv = { href: '/cv-paz-frisenberg.pdf', filename: 'CV-Paz-Frisenberg.pdf', available: typeof __HAS_CV__ !== 'undefined' && __HAS_CV__ } as const
export const balanceHref = 'https://www.somosbalance.com.ar'
export const linkedinHref = 'https://linkedin.com/in/mpazfrisenberg'
export const email = 'frisenbergpaz@gmail.com'

/** Política de privacidad: página estática propia (components/PrivacyPage.tsx). Cambiar la fecha si cambia el texto. */
export const privacy = {
  href: '/privacidad/',
  title: 'Política de privacidad',
  description: 'Qué datos guarda el formulario de contacto de Paz Frisenberg, para qué se usan y cómo pedir que se corrijan o eliminen.',
  updated: { iso: '2026-12-07', label: '7 de diciembre de 2026' },
} as const

export const fullName = `${site.givenName} ${site.familyName}`

// Placeholders del cliente: se muestran tal cual, entre corchetes.
export const placeholders = {
  aboutPhoto: 'Foto de Paz · trabajando',
  privacy: '[Enlace a la política de privacidad: pendiente]',
} as const
