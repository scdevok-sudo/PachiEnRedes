import { services } from '../data/services'
import { fullName, instagramHref, site } from '../data/site'

/** Schema.org ProfessionalService con Person, con el nombre completo confirmado. */
export function buildJsonLd(siteUrl?: string): string {
  const person = {
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    givenName: site.givenName,
    familyName: site.familyName,
    alternateName: fullName,
    sameAs: [instagramHref],
  }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${site.name} | ${site.role}`,
    description: site.description,
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [instagramHref],
    founder: person,
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })),
  }
  return JSON.stringify(data)
}
