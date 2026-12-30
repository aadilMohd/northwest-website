/**
 * Static verification of the prerendered output — the SEO equivalent of a test
 * suite. Fails the process if any check fails, so it can run in CI.
 *
 *   npm run verify
 */
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');

const { ROUTES } = await import(pathToFileURL(join(root, 'src', 'seo', 'pages.js')).href);
const { getSeoForPath } = await import(pathToFileURL(join(root, 'src', 'seo', 'routeSeo.js')).href);

const failures = [];
const passes = [];
const check = (ok, label) => (ok ? passes : failures).push(label);

const fileFor = (route) =>
  route === '/' ? join(dist, 'index.html') : join(dist, route.slice(1), 'index.html');

const stripScripts = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ');
const textOf = (html) =>
  stripScripts(html)
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>').replace(/&amp;/g, '&');

for (const route of ROUTES) {
  const file = fileFor(route);
  const label = route;

  if (!existsSync(file)) {
    failures.push(`${label}: prerendered file missing (${file})`);
    continue;
  }

  const html = readFileSync(file, 'utf8');
  const seo = getSeoForPath(route);

  // --- head metadata -------------------------------------------------------
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  check(title === seo.title, `${label}: <title> matches source of truth`);

  const desc = decode(
    (html.match(/<meta name="description" content="([^"]*)" \/>/) || [])[1] || ''
  );
  check(desc === seo.description, `${label}: meta description matches`);

  const canonical = (html.match(/<link rel="canonical" href="([^"]*)" \/>/) || [])[1] || '';
  check(canonical === seo.canonical, `${label}: canonical URL correct`);

  check(
    (html.match(/<meta name="description"/g) || []).length === 1,
    `${label}: exactly one meta description`
  );
  check(
    (html.match(/<meta property="og:title"/g) || []).length === 1,
    `${label}: exactly one og:title`
  );

  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || '';
  check(
    seo.noindex ? robots.includes('noindex') : robots === '',
    `${label}: robots directive matches noindex intent`
  );

  // --- structured data -----------------------------------------------------
  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  check(jsonLdBlocks.length === seo.jsonLd.length, `${label}: ${seo.jsonLd.length} JSON-LD blocks present`);

  let parsed = 0;
  const parsedBlocks = [];
  for (const [, raw] of jsonLdBlocks) {
    try {
      const data = JSON.parse(raw.replace(/\\u003c/g, '<'));
      check(Boolean(data['@context']), `${label}: JSON-LD parses and has @context`);
      parsedBlocks.push(data);
      parsed++;
    } catch (error) {
      failures.push(`${label}: JSON-LD failed to parse — ${error.message}`);
    }
  }
  check(parsed === jsonLdBlocks.length, `${label}: every JSON-LD block is valid JSON`);

  const types = jsonLdBlocks.map(([, raw]) => {
    try {
      const d = JSON.parse(raw.replace(/\\u003c/g, '<'));
      return Array.isArray(d['@type']) ? d['@type'].join('+') : d['@type'];
    } catch {
      return '?';
    }
  });
  for (const required of ['ClothingStore+LocalBusiness', 'Organization', 'WebSite']) {
    check(types.includes(required), `${label}: emits ${required} schema`);
  }

  const jsonLdText = jsonLdBlocks.map(([, raw]) => raw).join('\n');
  check(
    !/"https:\/\/www\.(facebook|instagram|justdial)\.com\/"/.test(jsonLdText),
    `${label}: no placeholder social network roots in sameAs`
  );
  check(!/SearchAction/.test(jsonLdText), `${label}: no fake SearchAction in WebSite schema`);
  check(/"foundingDate":"1990"/.test(jsonLdText), `${label}: founding year is 1990`);
  check(!/1993/.test(html), `${label}: no stale founding year (1993)`);

  const business = parsedBlocks.find((d) => {
    const type = d['@type'];
    return Array.isArray(type) ? type.includes('LocalBusiness') : type === 'LocalBusiness';
  });
  const hours = business?.openingHoursSpecification || [];
  const allDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const hoursOk =
    hours.length === 1 &&
    Array.isArray(hours[0].dayOfWeek) &&
    allDays.every((day) => hours[0].dayOfWeek.includes(day)) &&
    hours[0].opens === '10:30' &&
    hours[0].closes === '21:00';
  check(hoursOk, `${label}: opening hours 10:30–21:00 all 7 days`);

  // --- content -------------------------------------------------------------
  const body = html.slice(html.indexOf('<div id="root">'));
  const text = textOf(body);

  check(text.length > 800, `${label}: ${text.length} chars of crawlable text (>800)`);

  const h1s = [...body.matchAll(/<h1[\s>]/g)].length;
  check(h1s === 1, `${label}: exactly one <h1> (found ${h1s})`);

  const h1Text = decode(textOf((body.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || ''));
  if (route === '/uniforms-in-tamilnadu') {
    check(title.includes('Madurai'), `${label}: <title> targets Madurai`);
    check(h1Text.includes('Madurai'), `${label}: <h1> targets Madurai (${h1Text})`);
  }

  const h2s = [...body.matchAll(/<h2[\s>]/g)].length;
  check(h2s >= 1, `${label}: has <h2> subheadings (${h2s})`);

  const faqSections = [...body.matchAll(/<section[^>]*\bid="faq"/g)].length;
  check(faqSections <= 1, `${label}: at most one FAQ section (found ${faqSections})`);

  // --- assets and links ----------------------------------------------------
  const assetRefs = [...body.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)].map((m) => m[1]);
  const missingAssets = assetRefs.filter((ref) => !existsSync(join(dist, ref.slice(1))));
  check(missingAssets.length === 0, `${label}: all ${assetRefs.length} local assets exist`);

  const localLinks = [...html.matchAll(/href="(\/[^"#?][^"]*)"/g)]
    .map((m) => m[1])
    .filter((h) => !h.startsWith('/assets/'));
  const deadLinks = [...new Set(localLinks)].filter((h) => {
    // A path with an extension is a file at the dist root; anything else is a
    // directory route that must contain its own index.html.
    const target = /\.[a-z0-9]+$/i.test(h)
      ? join(dist, h.slice(1))
      : h === '/'
        ? join(dist, 'index.html')
        : join(dist, h.slice(1), 'index.html');
    return !existsSync(target);
  });
  check(deadLinks.length === 0, `${label}: no dead internal links${deadLinks.length ? ` (${deadLinks})` : ''}`);

  // --- image hygiene -------------------------------------------------------
  const imgs = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const noAlt = imgs.filter((tag) => !/\salt="/.test(tag));
  check(noAlt.length === 0, `${label}: every <img> has alt text (${imgs.length} images, ${noAlt.length} missing)`);
  const noDims = imgs.filter((tag) => !/\swidth="/.test(tag) || !/\sheight="/.test(tag));
  check(noDims.length === 0, `${label}: every <img> declares width/height (CLS)`);
}

// --- site-wide files --------------------------------------------------------
for (const asset of ['robots.txt', 'sitemap.xml', 'llms.txt', 'manifest.json', 'og-image.png', '404.html']) {
  check(existsSync(join(dist, asset)), `dist: ${asset} present`);
}

const robotsTxt = readFileSync(join(dist, 'robots.txt'), 'utf8');
check(/Sitemap:\s*https:\/\//.test(robotsTxt), 'robots.txt: references the sitemap');
check(!/Disallow:\s*\/\s*$/m.test(robotsTxt.replace(/Disallow:\s*\n/g, '')), 'robots.txt: site is not disallowed');

const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(sitemapUrls.length === ROUTES.length, `sitemap.xml: lists all ${ROUTES.length} routes`);
for (const route of ROUTES) {
  const expected = route === '/' ? 'https://northwestmadurai.com/' : `https://northwestmadurai.com${route}`;
  check(sitemapUrls.includes(expected), `sitemap.xml: contains ${expected}`);
}
for (const asset of ['llms.txt', 'manifest.json']) {
  check(
    !/1993/.test(readFileSync(join(dist, asset), 'utf8')),
    `${asset}: no stale founding year (1993)`
  );
}

// --- deployment config (Vercel) ---------------------------------------------
const vercelFile = join(root, 'vercel.json');
check(existsSync(vercelFile), 'vercel.json present');
if (existsSync(vercelFile)) {
  let vercel = null;
  try {
    vercel = JSON.parse(readFileSync(vercelFile, 'utf8'));
    check(true, 'vercel.json is valid JSON');
  } catch (error) {
    check(false, `vercel.json is valid JSON (${error.message})`);
  }
  if (vercel) {
    check(vercel.framework === 'vite', 'vercel.json: framework vite (real 404s via 404.html)');
    check(vercel.buildCommand === 'npm run build', 'vercel.json: buildCommand runs prerender build');
    check(vercel.outputDirectory === 'dist', 'vercel.json: outputDirectory is dist');
    check(vercel.trailingSlash === false, 'vercel.json: trailingSlash false');
    const wwwRedirect = (vercel.redirects || []).find(
      (r) =>
        r.permanent === true &&
        Array.isArray(r.has) &&
        r.has.some((h) => h.type === 'host' && h.value === 'www.northwestmadurai.com') &&
        r.destination === 'https://northwestmadurai.com/:path*'
    );
    check(Boolean(wwwRedirect), 'vercel.json: www redirects to apex with 308');
    const spaRewrite = (vercel.rewrites || []).some((r) => /index\.html/.test(r.destination || ''));
    check(!spaRewrite, 'vercel.json: no catch-all rewrite to index.html');
  }
}

// --- report -----------------------------------------------------------------
console.log(`\nSEO verification — ${passes.length} passed, ${failures.length} failed\n`);
if (failures.length) {
  failures.forEach((f) => console.log(`  ✗ ${f}`));
  process.exitCode = 1;
} else {
  console.log('  ✓ all checks passed');
}
