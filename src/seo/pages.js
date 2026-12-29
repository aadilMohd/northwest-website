/**
 * Per-route metadata. `scripts/prerender.mjs` reads this to write real
 * <title>/<meta>/canonical/OG tags into the static HTML for each route, and the
 * <Seo /> component re-applies the same values during client-side navigation.
 *
 * Titles are kept under ~60 characters so search engines do not truncate them.
 */
import { SITE } from './site.js';

export const PAGES = {
  '/': {
    title: 'Suits, Uniforms & Tailoring in Madurai | North West, Madurai',
    description:
      'North West is Madurai’s leading destination for bespoke suits, custom tailoring and high-quality corporate and school uniforms. Authorised dealers for Raymond and Grasim since 1993.',
    ogTitle: 'Bespoke Suits, Tailoring & Uniforms in Madurai',
    keywords:
      'suits madurai, tailoring madurai, uniform manufacturer tamil nadu, raymond dealer madurai',
  },

  '/suits-and-tailoring-madurai': {
    title: 'Bespoke Suits & Best Tailoring in Madurai | North West',
    description:
      'The best tailoring shop in Madurai for bespoke suits, wedding suits, blazers and formal wear, stitched by master tailors using Raymond and Grasim fabrics.',
    ogTitle: 'Bespoke Suits & Best Tailoring in Madurai',
    keywords: 'best tailoring madurai, bespoke suits madurai, wedding suit madurai, tailor madurai',
  },

  '/uniforms-in-tamilnadu': {
    title: 'Uniform Manufacturer & Supplier in Tamil Nadu | North West',
    description:
      'Leading uniform manufacturer in Tamil Nadu for 30+ years: corporate, school, hospital and industrial uniforms in bulk, with custom designs and reliable delivery.',
    ogTitle: 'Uniform Manufacturer & Supplier in Tamil Nadu',
    keywords:
      'uniform manufacturer tamil nadu, school uniform supplier madurai, corporate uniform madurai',
  },

  '/about-us': {
    title: 'About North West | 30+ Years of Textile Excellence in Madurai',
    description:
      'Founded in Madurai in 1993 by Akbar Omar, North West is a family-run textile and uniform specialist trusted by institutions and businesses across Tamil Nadu.',
    ogTitle: 'About North West',
    keywords: 'textile company madurai, uniform supplier since 1993, north west madurai',
  },

  '/gallery': {
    title: 'Gallery | Suits, Uniforms & Textile Work | North West',
    description:
      'See examples of North West’s work: bespoke corporate suits, hotel and school uniforms, healthcare wear and premium textiles made in Madurai.',
    ogTitle: 'Our Work — Suits, Uniforms & Textiles',
    keywords: 'uniform gallery madurai, custom suit examples, textile work tamil nadu',
  },

  '/contact-us': {
    title: 'Contact North West | Showroom in Madurai Main',
    description:
      'Visit the North West showroom at 36/28 North Chitrai St, Madurai Main, or call 0452 4524259 for enquiries about suits, tailoring and uniforms.',
    ogTitle: 'Contact North West, Madurai',
    keywords: 'north west madurai contact, tailor madurai address, uniform shop madurai',
  },

  '/404': {
    title: 'Page Not Found | North West',
    description:
      'The page you are looking for does not exist. Browse suits, tailoring and uniform pages from North West, Madurai.',
    ogTitle: 'Page Not Found',
    noindex: true,
  },
};

export const canonicalUrl = (path) =>
  path === '/' ? SITE.url + '/' : SITE.url + path;

/** Every routable path, used by the prerender step and sitemap generation. */
export const ROUTES = Object.keys(PAGES).filter((p) => p !== '/404');
