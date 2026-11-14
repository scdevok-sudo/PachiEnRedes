import { services } from '../data/services'
import { fullName, instagramHref, site } from '../data/site'

/** Schema.org ProfessionalService con Person, con el nombre completo confirmado. */
export function buildJsonLd(siteUrl?: string): string {
  const person = {
    '@type': 'Person',
    name: fullName,
    givenName: site.givenName,
    familyName: site.familyName,
    alternateName: site.brand,
    sameAs: [instagramHref],
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${fullName}, ${site.descriptor}`,
    alternateName: `${site.brand}, ${site.descriptor}`,
    description: 'Gestión de redes, contenidos y estrategia de comunicación digital, pensados para conectar con tu audiencia ideal.',
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [instagramHref],
    founder: person,
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })),
  }
  return JSON.stringify(data)
}
