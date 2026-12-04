import { services } from '../data/services'
import { fullName, site } from '../data/site'

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export const OG_IMAGE = { width: 1200, height: 630 } as const

/** Etiquetas del <head> que agrega el prerender: robots, canonical, Open Graph y Twitter.
    El título y la descripción salen de site.ts (también los usa index.html por medio de vite.config.ts).
    - staging: noindex, sin canonical ni og:url ni imagen.
    - producción: canonical y og:url desde VITE_SITE_URL; og:image y twitter:image si existe public/og-image.* */
export function buildHeadTags(opts: { siteUrl?: string; ogFile?: string; staging?: boolean }): string[] {
  const { siteUrl, ogFile, staging } = opts
  const tags = [
    ...(staging ? ['<meta name="robots" content="noindex, nofollow" />'] : []),
    `<meta name="author" content="${attr(fullName)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${attr(site.name)}" />`,
    `<meta property="og:locale" content="${site.locale}" />`,
    `<meta property="og:title" content="${attr(site.title)}" />`,
    `<meta property="og:description" content="${attr(site.description)}" />`,
    `<meta name="twitter:card" content="${siteUrl && ogFile ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${attr(site.title)}" />`,
    `<meta name="twitter:description" content="${attr(site.description)}" />`,
  ]
  if (siteUrl) {
    tags.push(`<link rel="canonical" href="${attr(siteUrl)}/" />`, `<meta property="og:url" content="${attr(siteUrl)}/" />`)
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

/** Schema.org ProfessionalService con Person, con el nombre completo confirmado. */
export function buildJsonLd(siteUrl?: string): string {
  const person = {
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    givenName: site.givenName,
    familyName: site.familyName,
    alternateName: fullName,
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${site.name} | ${site.role}`,
    description: site.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    founder: person,
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })),
  }
  return JSON.stringify(data)
}
