import React, { useEffect } from 'react';

/**
 * Renders no markup — it exists purely to keep <head> in sync while the user
 * moves between client-side routes.
 *
 * On first paint the tags are already correct because `scripts/prerender.mjs`
 * wrote them into the static HTML. This component only has to refresh them
 * when the SPA changes route, which is the gap that used to be left for
 * crawlers and answer engines that never run JavaScript.
 */
const Seo = ({ seo }) => {
  // Serialise once so the effect does not re-fire on every parent render.
  const key = JSON.stringify(seo);

  useEffect(() => {
    const head = document.head;
    if (!seo) return;

    const upsert = (selector, create) => {
      let el = head.querySelector(selector);
      if (!el) {
        el = create();
        head.appendChild(el);
      }
      return el;
    };

    const setMeta = (attr, name, content) => {
      if (!content) return;
      const el = upsert(`meta[${attr}="${name}"]`, () => {
        const meta = document.createElement('meta');
        meta.setAttribute(attr, name);
        return meta;
      });
      el.setAttribute('content', content);
    };

    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    if (seo.noindex) {
      setMeta('name', 'robots', 'noindex, nofollow');
    } else {
      // Nothing on an indexable page should carry a robots directive; remove any
      // left behind by a previous noindex route.
      head.querySelector('meta[name="robots"]')?.remove();
    }

    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'North West');
    setMeta('property', 'og:locale', 'en_IN');
    setMeta('property', 'og:title', seo.ogTitle);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:image', seo.image);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', seo.ogTitle);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.image);

    if (seo.canonical) {
      const canonical = upsert('link[rel="canonical"]', () => {
        const link = document.createElement('link');
        link.rel = 'canonical';
        return link;
      });
      canonical.href = seo.canonical;
    } else {
      // An unknown URL must not keep pointing at the previous route.
      head.querySelector('link[rel="canonical"]')?.remove();
    }

    // Replace any JSON-LD left over from the previous route — but skip the work
    // entirely when the head already carries exactly what we would write (the
    // prerendered markup, on first load).
    // Same escaping the prerender step applies, so the comparison is exact.
    const desired = (seo.jsonLd || []).map((data) =>
      JSON.stringify(data).replace(/</g, '\\u003c')
    );
    const existing = Array.from(head.querySelectorAll('script[data-seo-jsonld]')).map(
      (script) => script.textContent
    );
    const unchanged =
      existing.length === desired.length &&
      existing.every((value, index) => value === desired[index]);

    if (!unchanged) {
      head.querySelectorAll('script[data-seo-jsonld]').forEach((script) => script.remove());
      desired.forEach((payload) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', '1');
        script.textContent = payload;
        head.appendChild(script);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
};

export default Seo;
