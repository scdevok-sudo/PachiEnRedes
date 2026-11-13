import { services } from '../data/services'
import { instagramHref, site } from '../data/site'

/** Schema.org ProfessionalService con Person. Sin apellido hasta que el cliente lo confirme. */
export function buildJsonLd(siteUrl?: string): string {
  const person = { '@type': 'Person', name: site.brand, sameAs: [instagramHref] }
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${site.brand}, ${site.descriptor}`,
    description: 'Gestión de redes, contenidos y estrategia de comunicación digital, pensados para conectar con tu audiencia ideal.',
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [instagramHref],
    founder: person,
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.description } })),
  }
  return JSON.stringify(data)
}
