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
vercel.json                Vercel routing: Vite preset, slashless URLs, www → apex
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
- [x] Vercel routing pinned: Vite preset + real 404s, slashless URLs, `www` → apex 308
- [x] Confirmed NAP, hours (10:30–21:00 daily) + founding year (1990); no placeholder `sameAs` or fake `SearchAction`
- [x] Images optimised (42 MB → 2.3 MB), route-level code splitting, web-vitals

### Deployment notes (Vercel)

- Routing is versioned in `vercel.json`:
  - `"framework": "vite"` overrides Vercel's old Create React App preset, which
    rewrote **every** unknown path to `index.html` with HTTP 200. With the Vite
    preset, `dist/404.html` is served with a real **404** status.
  - `"buildCommand": "npm run build"` and `"outputDirectory": "dist"` keep the
    full client + SSR + prerender build explicit.
  - `"trailingSlash": false` redirects `/route/` → `/route` (308), matching the
    canonical URLs and sitemap.
  - `www.northwestmadurai.com/*` → `https://northwestmadurai.com/*` (308).
- **Dashboard step:** in Vercel → Project → Settings → Domains, make
  `northwestmadurai.com` the primary domain (set `www` to redirect to it). If
  the dashboard still redirects apex → `www`, the platform redirect and the
  `vercel.json` redirect can fight each other.
- After deploying, confirm:
  - `curl -I https://northwestmadurai.com/` → `200`
  - `curl -I https://www.northwestmadurai.com/` → `308` → `https://northwestmadurai.com/`
  - `curl -I https://northwestmadurai.com/this-does-not-exist` → **404** (body is the North West 404 page)
  - `curl -I https://northwestmadurai.com/suits-and-tailoring-madurai/` → `308` → `/suits-and-tailoring-madurai`
- Other hosts must serve `dist/<route>/index.html` for `/<route>` without a
  trailing-slash redirect; if a host forces a trailing slash, update
  `canonicalUrl()` in `src/seo/pages.js`.
- `npm run preview` is a convenience only: Vite's SPA fallback serves the root
  `index.html` for slash-less URLs and 200s for unknown paths. Use `npm run verify`
  as the authoritative check on the built output.

### Contact form

`src/components/ContactSection.jsx` sends each enquiry through EmailJS
(service `service_aebnk5w`, template `template_l2gdc4q`) to both
`mdthahir@ymail.com` and `mohammedaadil580@gmail.com` — one send per recipient
so neither depends on comma-separated address parsing. The EmailJS template's
**To Email** field must be `{{to_email}}`. If EmailJS responds
`412 Gmail_API: Invalid grant. Please reconnect your Gmail account`, reconnect
the Gmail service in the EmailJS dashboard.

### Still to do (needs the business, not the code)

1. **Correct old directory citations** — NAP, hours and founding year are
   confirmed and live only in `src/seo/site.js` (phone `+91 452 4524259`, email
   `mdthahir@ymail.com`, open 10:30–21:00 daily, founded 1990). Justdial,
   IndiaMART, AskLaila, Yellow Pages and Infoisinfo still show "Northwest
   Select", `0452 2624259` and "Uniforms: No" — claim and correct them to match
   this NAP.
2. **Replace placeholder testimonials** in
   `src/components/TestimonialsSection.jsx` with real reviews — then enable
   `Review`/`AggregateRating` schema (deliberately not enabled yet: publishing
   reviews you do not have is a Google spam violation).
3. **Replace "Client 3/4/5/6"** in `src/components/ClientsSection.jsx` with the
   real client names.
4. **Google Search Console + Bing Webmaster Tools**: verify the domain and
   submit `https://northwestmadurai.com/sitemap.xml`.
5. **Google Business Profile** — claim the existing listing at 36/28 North
   Chitrai St (it appears on Maps as "Grasim", 3.7★, old phone
   `+91 452 2624259`), rename it to **North West**, fix the phone and set the
   confirmed hours (10:30–21:00 daily), then collect reviews. Add real
   Facebook/Instagram/Justdial profile URLs to
   `SITE.sameAs` in `src/seo/site.js` once they exist (deliberately empty now).
6. **GA4**: set `window.__GA_MEASUREMENT_ID__` before `reportWebVitals()` in
   `src/main.jsx` to start receiving `web_vital` events.
