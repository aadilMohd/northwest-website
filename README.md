# North West — northwestmadurai.com

Marketing site for **North West**, a textile and uniform specialist in Madurai,
Tamil Nadu (bespoke suits, custom tailoring, corporate/school/industrial uniforms).

Built with **Vite + React 19 + React Router 7 + Tailwind v4**, with a
prerender step so every route ships as real static HTML instead of an empty
`<div id="root">`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Client build → SSR build → prerender every route into `dist/` |
| `npm run preview` | Serve the built `dist/` on port 4173 |
| `npm run images` | Convert `src/images` PNG/JPG → WebP and rewrite imports (idempotent) |

## Architecture

```
index.html                 Vite entry
src/seo/
  site.js                  Single source of truth: NAP, geo, hours, socials
  content.js               FAQ copy shared by the visible FAQ sections
src/entry-server.jsx       server render entry (streaming, supports lazy routes)
scripts/prerender.mjs      writes dist/<route>/index.html + 404.html
```

Route-level `React.lazy()` means a visitor only downloads the page they open,
and `renderToPipeableStream` with `onAllReady` makes sure each prerendered page
still contains its full content rather than an empty Suspense fallback.

### Why prerendering?

The previous Create React App build rendered everything client-side, so any
reader that does not execute JavaScript saw an empty `<div id="root">`.
`scripts/prerender.mjs` now renders each route on the server and writes the
finished HTML into `dist/`, which the client then hydrates.

## Content checklist

- [x] One `<h1>` per page, descriptive `alt`, `width`/`height` on every image
- [x] Visible FAQ sections on Home, Suits and Uniforms
- [x] Internal links from nav, footer and category cards to the service pages
- [x] Footer contact block filled in; no contradictory NAP
- [x] Real 404 route (`src/pages/NotFound.jsx`)
- [x] Images optimised (42 MB → 2.3 MB), route-level code splitting

### Still to do (needs the business, not the code)

1. **Confirm the NAP** — street, phone `+91 452 4524259` and email
   `mdthahir@ymail.com` live in `src/seo/site.js` only. Update that one file if
   any of it is wrong; it flows to the footer and contact page.
2. **Replace placeholder testimonials** in
   `src/components/TestimonialsSection.jsx` with real reviews.
3. **Replace "Client 3/4/5/6"** in `src/components/ClientsSection.jsx` with the
   real client names.
