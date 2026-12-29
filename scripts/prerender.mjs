/**
 * Post-build prerender step.
 *
 * Takes the Vite client bundle and, for every route, renders the app to HTML
 * on the server and writes a real HTML file with that route's <head> (title,
 * description, canonical, Open Graph, JSON-LD) already filled in.
 *
 * Result: crawlers and answer engines that never execute JavaScript — GPTBot,
 * ClaudeBot, PerplexityBot, many RSS/link unfurlers — receive the finished
 * page instead of an empty <div id="root">.
 *
 * Runs as the last step of `npm run build`.
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDist = join(root, 'dist-ssr');

if (!existsSync(join(dist, 'index.html'))) {
  throw new Error('dist/index.html not found — run `vite build` before prerendering.');
}
if (!existsSync(join(ssrDist, 'entry-server.js'))) {
  throw new Error('dist-ssr/entry-server.js not found — run the SSR build first.');
}

const asUrl = (p) => pathToFileURL(p).href;

const { render } = await import(asUrl(join(ssrDist, 'entry-server.js')));
const { ROUTES, canonicalUrl } = await import(asUrl(join(root, 'src', 'seo', 'pages.js')));
const { SITE } = await import(asUrl(join(root, 'src', 'seo', 'site.js')));
const { getSeoForPath } = await import(asUrl(join(root, 'src', 'seo', 'routeSeo.js')));

const template = readFileSync(join(dist, 'index.html'), 'utf8');

const escapeAttr = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

/** JSON-LD is embedded in HTML, so a literal "</script>" must never survive. */
const serialiseJsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

/**
 * Strip every meta/title/canonical the template carried, keeping only the
 * structural tags Vite and the browser need (charset, viewport, theme colour).
 */
const stripHeadTags = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta[^>]*>\s*/gi, (match) =>
      /charset|viewport|theme-color|format-detection/i.test(match) ? match : ''
    )
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '');

const buildHead = (seo) => {
  const tags = [`<title>${escapeAttr(seo.title)}</title>`];

  tags.push(`<meta name="description" content="${escapeAttr(seo.description)}" />`);
  if (seo.noindex) tags.push('<meta name="robots" content="noindex, nofollow" />');
  if (seo.canonical) tags.push(`<link rel="canonical" href="${escapeAttr(seo.canonical)}" />`);

  const og = [
    ['og:type', 'website'],
    ['og:site_name', SITE.name],
    ['og:locale', 'en_IN'],
    ['og:title', seo.ogTitle],
    ['og:description', seo.description],
    ['og:url', seo.canonical],
    ['og:image', seo.image],
    ['og:image:alt', seo.ogTitle],
  ];
  og.forEach(([property, content]) => {
    if (content) tags.push(`<meta property="${property}" content="${escapeAttr(content)}" />`);
  });

  const twitter = [
    ['twitter:card', 'summary_large_image'],
    ['twitter:title', seo.ogTitle],
    ['twitter:description', seo.description],
    ['twitter:image', seo.image],
  ];
  twitter.forEach(([name, content]) => {
    if (content) tags.push(`<meta name="${name}" content="${escapeAttr(content)}" />`);
  });

  seo.jsonLd.forEach((data) => {
    // `data-seo-jsonld` lets <Seo />'s effect recognise and replace these during
    // client-side navigation instead of appending a duplicate copy.
    tags.push(
      `<script type="application/ld+json" data-seo-jsonld="1">${serialiseJsonLd(data)}</script>`
    );
  });

  return tags.join('\n    ');
};

const renderRoute = async (path) => {
  const seo = getSeoForPath(path);

  let appHtml = (await render(path === '/' ? '/' : path)).trim();
  // The Fizz renderer has no document shell, but be defensive about it anyway.
  appHtml = appHtml.replace(/^\s*<!DOCTYPE[^>]*>\s*/i, '');

  let html = stripHeadTags(template);
  html = html.replace('</head>', `  ${buildHead(seo)}\n  </head>`);

  const rootDiv = '<div id="root"></div>';
  if (!html.includes(rootDiv)) {
    throw new Error(`Could not find ${rootDiv} in dist/index.html`);
  }
  return html.replace(rootDiv, `<div id="root">${appHtml}</div>`);
};

const writeRoute = async (path) => {
  const html = await renderRoute(path);
  const outFile =
    path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, html, 'utf8');

  const text = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
  const chars = text.replace(/\s+/g, ' ').trim().length;
  console.log(
    `  ✓ ${path.padEnd(32)} ${(Buffer.byteLength(html) / 1024).toFixed(1)} kB HTML, ${chars} chars of text`
  );
  return { path, text: chars };
};

console.log('Prerendering routes:');
const results = [];
for (const route of ROUTES) {
  results.push(await writeRoute(route));
}

// A real 404 document for hosts that serve it (Netlify, Vercel, GitHub Pages).
writeFileSync(join(dist, '404.html'), await renderRoute('/404'), 'utf8');
console.log('  ✓ 404.html');

// Sitemap generated from the same route table the prerender uses.
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: canonicalUrl('/'), priority: '1.0', changefreq: 'weekly' },
  ...ROUTES.filter((r) => r !== '/').map((r) => ({
    loc: canonicalUrl(r),
    priority: '0.8',
    changefreq: 'monthly',
  })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap, 'utf8');

rmSync(ssrDist, { recursive: true, force: true });

const thinPages = results.filter((r) => r.path !== '/' && r.text < 500);
console.log(`\nWrote ${ROUTES.length} prerendered pages + 404.html + sitemap.xml to dist/`);
if (thinPages.length) {
  console.log(
    `⚠ Thin pages (<500 chars of text): ${thinPages.map((p) => p.path).join(', ')}`
  );
}
