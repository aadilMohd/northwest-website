/**
 * Builds the complete SEO payload for a route: head metadata plus the JSON-LD
 * graph that goes with it.
 *
 * Used in two places, so they can never disagree:
 *  - `src/App.jsx` renders `<Seo seo={getSeoForPath(path)} />` for SPA navigation
 *  - `scripts/prerender.mjs` calls the same function to write static HTML
 *
 * Every FAQPage node emitted here is backed by a <FaqSection /> the visitor can
 * actually read — search engines reject schema that is not present on the page.
 */
import { SITE, NAV_LINKS } from './site.js';
import { PAGES, canonicalUrl } from './pages.js';
import { SUIT_FAQ, UNIFORM_FAQ, HOME_FAQ } from './content.js';
import * as jsonld from './jsonld.js';

const breadcrumbFor = (path) => {
  const items = [{ name: 'Home', url: SITE.url + '/' }];
  const link = NAV_LINKS.find((l) => l.path === path);
  if (link && path !== '/') items.push({ name: link.label, url: canonicalUrl(path) });
  return jsonld.breadcrumb(items);
};

/** The three entities that describe the business on every single page. */
const baseGraph = () => [jsonld.localBusiness(), jsonld.organization(), jsonld.webSite()];

export function getSeoForPath(path) {
  const page = PAGES[path];
  // Any path we do not have metadata for is an unknown URL: noindex, no canonical.
  const is404 = !page;
  const meta = page || PAGES['/404'];

  const jsonLd = [...baseGraph()];
  if (!is404) jsonLd.push(breadcrumbFor(path));

  if (path === '/') {
    jsonLd.push(
      jsonld.faqPage(HOME_FAQ),
      jsonld.servicePage({
        name: 'Bespoke suits and tailoring in Madurai',
        description:
          'Master-tailored bespoke suits, wedding suits, blazers and formal wear in Madurai, using authorised Raymond and Grasim fabrics.',
      }),
      jsonld.servicePage({
        name: 'Uniform manufacturing and supply in Tamil Nadu',
        description:
          'Corporate, school, healthcare and industrial uniforms manufactured and delivered in bulk across Tamil Nadu.',
      })
    );
  }

  if (path === '/suits-and-tailoring-madurai') {
    jsonLd.push(
      jsonld.faqPage(SUIT_FAQ),
      jsonld.servicePage({
        name: 'Bespoke suit tailoring',
        description:
          'Bespoke suits, wedding suits, blazers and formal wear tailored in Madurai with fittings and alterations included.',
      })
    );
  }

  if (path === '/uniforms-in-tamilnadu') {
    jsonLd.push(
      jsonld.faqPage(UNIFORM_FAQ),
      jsonld.servicePage({
        name: 'Uniform manufacturing in Tamil Nadu',
        description:
          'Bulk corporate, school, healthcare and industrial uniform supply across Tamil Nadu with custom colours and logos.',
      })
    );
  }

  return {
    path,
    title: meta.title,
    description: meta.description,
    ogTitle: meta.ogTitle || meta.title,
    canonical: is404 || meta.noindex ? null : canonicalUrl(path),
    image: SITE.ogImage,
    noindex: is404 || Boolean(meta.noindex),
    jsonLd,
  };
}
