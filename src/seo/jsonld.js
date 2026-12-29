/**
 * JSON-LD builders (schema.org) — the structured-data layer that search engines
 * and answer engines (ChatGPT, Perplexity, Google AI Overviews) read to answer
 * questions about the business.
 *
 * Every builder returns a plain object; the <JsonLd /> component serialises it
 * into a script tag, and `scripts/prerender.mjs` embeds the same objects in the
 * static HTML for crawlers that never execute JavaScript.
 */
import { SITE, BRANDS } from './site.js';

export const localBusiness = () => ({
  '@context': 'https://schema.org',
  '@type': ['ClothingStore', 'LocalBusiness'],
  '@id': `${SITE.url}/#localbusiness`,
  name: SITE.name,
  alternateName: SITE.alternateName,
  description: SITE.description,
  url: SITE.url,
  logo: SITE.logo,
  image: SITE.ogImage,
  telephone: SITE.telephone,
  email: SITE.email,
  priceRange: SITE.priceRange,
  currenciesAccepted: SITE.currenciesAccepted,
  paymentAccepted: SITE.paymentAccepted,
  foundingDate: SITE.foundingDate,
  founder: { '@type': 'Person', name: SITE.founder },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.streetAddress,
    addressLocality: SITE.address.addressLocality,
    addressRegion: SITE.address.addressRegion,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.addressCountry,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  },
  openingHoursSpecification: SITE.openingHours,
  areaServed: SITE.areaServed.map((area) => ({
    '@type': 'City',
    name: area,
  })),
  brand: BRANDS.map((brand) => ({ '@type': 'Brand', name: brand })),
  sameAs: SITE.sameAs,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Suits, Tailoring and Uniforms',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Bespoke suit tailoring' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Wedding and formal wear tailoring' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Corporate and hospitality uniforms' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'School and college uniforms' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Industrial and healthcare workwear' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fabric retail — Raymond and Grasim' } },
    ],
  },
});

export const organization = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: SITE.url,
  logo: SITE.logo,
  description: SITE.description,
  foundingDate: SITE.foundingDate,
  founder: { '@type': 'Person', name: SITE.founder },
  memberOf: { '@type': 'Organization', name: 'Raymond' },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: SITE.telephone,
    email: SITE.email,
    contactType: 'customer service',
    areaServed: 'IN',
    availableLanguage: ['English', 'Tamil'],
  },
});

export const webSite = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  alternateName: SITE.alternateName,
  url: SITE.url,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE.url}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE.url}/?s={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

export const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

export const servicePage = ({ name, description }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}/#service-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  name,
  description,
  serviceType: name,
  provider: { '@id': `${SITE.url}/#localbusiness` },
  areaServed: SITE.areaServed,
  brand: BRANDS,
});
