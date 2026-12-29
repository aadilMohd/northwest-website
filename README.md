# North West — northwestmadurai.com

Marketing site for **North West**, a textile and uniform specialist in Madurai,
Tamil Nadu (bespoke suits, custom tailoring, corporate/school/industrial uniforms).

Built with **Vite + React 19 + React Router 7 + Tailwind v4**, with a
prerender step so every route ships as real static HTML for crawlers and answer
engines.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Client build → SSR build → prerender every route into `dist/` |
| `npm run verify` | Static SEO/AEO checks over `dist/` (fails the build on regressions) |
| `npm run preview` | Serve the built `dist/` on port 4173 |
| `npm run images` | Convert `src/images` PNG/JPG → WebP and rewrite imports (idempotent) |
| `npm run og` | Regenerate `public/og-image.png` |

## Architecture

```
index.html                 Vite entry + default <head> (prerender rewrites it per route)
src/seo/
  site.js                  Single source of truth: NAP, geo, hours, socials
  pages.js                 Per-route title / description / canonical / OG
  content.js               FAQ copy shared by the visible page AND FAQPage schema
  jsonld.js                schema.org builders
  routeSeo.js              metadata + JSON-LD graph for a given path
src/components/Seo.jsx     keeps <head> in sync during client-side navigation
src/entry-server.jsx       server render entry (streaming, supports lazy routes)
scripts/prerender.mjs      writes dist/<route>/index.html + 404.html + sitemap.xml
scripts/verify-seo.mjs     the SEO test suite
```

`src/seo/*` is the single source of truth. Both the prerender step and the
client read it, so static HTML and SPA navigation can never disagree.

### Why prerendering?

The app used to render all metadata client-side with `react-helmet`. Crawlers
that do not execute JavaScript — GPTBot, ClaudeBot, PerplexityBot, link
unfurlers — saw an empty `<div id="root">` and the default
`<title>Northwest</title>`. `scripts/prerender.mjs` now renders each route on
the server and writes the finished `<head>` (title, description, canonical,
Open Graph, Twitter card, JSON-LD) into static HTML, which the client then
hydrates.

## SEO / AEO checklist

- [x] Static `<head>` per route (title, description, canonical, OG, Twitter)
- [x] `LocalBusiness` + `Organization` + `WebSite` JSON-LD on every page
- [x] `BreadcrumbList`, `FAQPage`, `Service` schema on the relevant pages
- [x] Visible FAQ sections backing the `FAQPage` schema (never schema-only)
- [x] `sitemap.xml` generated from the route table; referenced in `robots.txt`
- [x] `llms.txt` summarising the business for answer engines
- [x] One `<h1>` per page, descriptive `alt`, `width`/`height` on every image
- [x] Internal links from nav, footer and category cards to the service pages
- [x] 404 page served as a real HTTP 404 document (`dist/404.html`, noindex)
- [x] Images optimised (42 MB → 2.3 MB), route-level code splitting, web-vitals

### Deployment notes

- The host must serve `dist/<route>/index.html` for `/<route>` (standard for
  Netlify, Vercel, Cloudflare Pages, nginx `try_files ... $uri $uri/index.html`).
  If your host **redirects** to a trailing slash, update `canonicalUrl()` in
  `src/seo/pages.js` so canonical + sitemap match the final URL.
- `dist/404.html` is a real 404 document for hosts that support it; confirm your
  host returns HTTP **404** (not 200) for unknown paths, otherwise unknown URLs
  become soft-duplicates of the homepage.
- `npm run preview` is a convenience only: Vite's SPA fallback serves the root
  `index.html` for slash-less URLs. Use `npm run verify` as the authoritative
  check on the built output.

### Still to do (needs the business, not the code)

1. **Confirm the NAP** — street, phone `+91 452 4524259` and email
   `mdthahir@ymail.com` live in `src/seo/site.js` only. Update that one file if
   any of it is wrong; it flows to meta, schema, footer and contact page.
2. **Replace placeholder testimonials** in
   `src/components/TestimonialsSection.jsx` with real reviews — then enable
   `Review`/`AggregateRating` schema (deliberately not enabled yet: publishing
   reviews you do not have is a Google spam violation).
3. **Replace "Client 3/4/5/6"** in `src/components/ClientsSection.jsx` with the
   real client names.
4. **Google Search Console + Bing Webmaster Tools**: verify the domain and
   submit `https://northwestmadurai.com/sitemap.xml`.
5. **Google Business Profile** with exactly the address in `src/seo/site.js`.
6. **GA4**: set `window.__GA_MEASUREMENT_ID__` before `reportWebVitals()` in
   `src/main.jsx` to start receiving `web_vital` events.
