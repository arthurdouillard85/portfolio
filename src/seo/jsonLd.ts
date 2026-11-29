import { CONTACT_EMAIL, LEGAL, SITE_URL, SOCIAL_LINKS } from '@/config'
import type { Locale } from '@/i18n/locales'

/** Person + ProfessionalService structured data for the home page. */
export function buildJsonLd(locale: Locale) {
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: LEGAL.name,
    jobTitle:
      locale === 'fr'
        ? 'Développeur Java / Spring Boot & Vue'
        : 'Java / Spring Boot & Vue developer',
    url: SITE_URL,
    image: `${SITE_URL}/images/arthur-douillard.webp`,
    email: `mailto:${CONTACT_EMAIL}`,
    sameAs: Object.values(SOCIAL_LINKS),
    knowsAbout: ['Java', 'Spring Boot', 'Vue.js', 'Clean architecture', 'Hexagonal architecture'],
  }

  const service = {
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#service`,
    name: `${LEGAL.name}, ${locale === 'fr' ? 'développement d’applications web' : 'web application development'}`,
    url: `${SITE_URL}/${locale}`,
    email: CONTACT_EMAIL,
    image: `${SITE_URL}/og-image.png`,
    founder: { '@id': person['@id'] },
    address: {
      '@type': 'PostalAddress',
      addressLocality: LEGAL.address.city,
      postalCode: LEGAL.address.postalCode,
      addressCountry: 'FR',
    },
    areaServed: [
      { '@type': 'City', name: 'Nantes' },
      { '@type': 'Country', name: 'France' },
    ],
    serviceType:
      locale === 'fr'
        ? ['Applications web sur mesure', 'Maintenance et évolution', 'Refonte']
        : ['Custom web applications', 'Maintenance and evolution', 'Redesign'],
  }

  return { '@context': 'https://schema.org', '@graph': [person, service] }
}
