import { faq } from '../data/faq'
import { services } from '../data/services'
import { email, fullName, instagramHref, linkedinHref, privacy, site } from '../data/site'

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export const OG_IMAGE = { width: 1200, height: 630 } as const

/** Etiquetas del <head> que agrega el prerender: robots, canonical, Open Graph y Twitter.
    El título y la descripción salen de site.ts (también los usa index.html por medio de vite.config.ts).
    - staging: noindex, sin canonical ni og:url ni imagen.
    - producción: canonical y og:url desde VITE_SITE_URL; og:image y twitter:image si existe public/og-image.* */
export function buildHeadTags(opts: { siteUrl?: string; ogFile?: string; staging?: boolean; path?: string; title?: string; description?: string }): string[] {
  const { siteUrl, ogFile, staging, path = '/', title = site.title, description = site.description } = opts
  const tags = [
    ...(staging ? ['<meta name="robots" content="noindex, nofollow" />'] : []),
    `<meta name="author" content="${attr(fullName)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${attr(description)}" />`,
    `<meta name="twitter:card" content="${siteUrl && ogFile ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${attr(title)}" />`,
    `<meta name="twitter:description" content="${attr(description)}" />`,
  ]
  if (siteUrl) {
    const url = `${siteUrl}${path}`
    tags.push(`<link rel="canonical" href="${attr(url)}" />`, `<meta property="og:url" content="${attr(url)}" />`)
    if (ogFile) {
      const img = `${siteUrl}/${ogFile}`
      const alt = `${site.name}, ${site.role}`
      tags.push(
        `<meta property="og:image" content="${attr(img)}" />`,
        `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
        `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
        `<meta property="og:image:alt" content="${attr(alt)}" />`,
        `<meta name="twitter:image" content="${attr(img)}" />`,
        `<meta name="twitter:image:alt" content="${attr(alt)}" />`,
      )
    }
  }
  return tags
}

/** Documento de las páginas estáticas (privacidad y 404). Reutiliza del index compilado los íconos, el CSS y las
    fuentes (`assetLinks`); no incluye ningún script. */
function staticDocument(title: string, assetLinks: string[], headTags: string[], body: string): string {
  const tags = [
    '<meta charset="UTF-8" />',
    '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />',
    '<meta name="theme-color" content="#210209" />',
    `<title>${attr(title)}</title>`,
    ...assetLinks,
    ...headTags,
  ]
  return `<!doctype html>\n<html lang="es">\n  <head>\n    ${tags.join('\n    ')}\n  </head>\n  <body>\n    ${body}\n  </body>\n</html>\n`
}

export function buildPrivacyDocument(opts: { body: string; assetLinks: string[]; siteUrl?: string; ogFile?: string; staging?: boolean }): string {
  const { body, assetLinks, ...head } = opts
  const title = `${privacy.title} | ${site.name}`
  const tags = [
    `<meta name="description" content="${attr(privacy.description)}" />`,
    ...buildHeadTags({ ...head, path: privacy.href, title, description: privacy.description }),
  ]
  return staticDocument(title, assetLinks, tags, body)
}

/** La 404 nunca se indexa: sin canonical ni Open Graph. */
export function buildNotFoundDocument(opts: { body: string; assetLinks: string[] }): string {
  return staticDocument(`No encontramos esa página | ${site.name}`, opts.assetLinks, ['<meta name="robots" content="noindex" />'], opts.body)
}

/** Datos estructurados (schema.org) en un solo @graph: Person, ProfessionalService con los 4 servicios y
    FAQPage con las 8 preguntas. Todo sale de los mismos módulos de datos que la página, así que el texto
    coincide con lo visible. Instagram: el personal de Paz (@pazfrisenberg). */
export function buildJsonLd(siteUrl?: string): string {
  const base = siteUrl ?? ''
  const personId = `${base}/#paz`
  const person = {
    '@type': 'Person',
    '@id': personId,
    name: site.name,
    givenName: site.givenName,
    familyName: site.familyName,
    alternateName: fullName,
    jobTitle: site.role,
    email,
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [linkedinHref, instagramHref],
    alumniOf: { '@type': 'EducationalOrganization', name: 'Universidad Nacional de La Plata' },
  }
  const service = {
    '@type': 'ProfessionalService',
    '@id': `${base}/#servicios`,
    name: `${site.name} | ${site.role}`,
    description: site.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    email,
    founder: { '@id': personId },
    makesOffer: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.description.join(' ') },
    })),
  }
  const questions = {
    '@type': 'FAQPage',
    '@id': `${base}/#preguntas`,
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, service, questions] })
}
