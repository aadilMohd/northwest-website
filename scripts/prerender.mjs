/**
 * Post-build prerender step.
 *
 * Takes the Vite client bundle and, for every route, renders the app to HTML
 * on the server and writes a real HTML file for that route.
 *
 * Result: visitors and crawlers that never execute JavaScript receive the
 * finished page instead of an empty <div id="root">, and the client then
 * hydrates that markup instead of rebuilding it — so there is no flash on load
 * and the first paint already contains the page's real content.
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

// Mirrors the <Routes> declared in src/App.jsx.
const ROUTES = [
  '/',
  '/suits-and-tailoring-madurai',
  '/uniforms-in-tamilnadu',
  '/about-us',
  '/gallery',
  '/contact-us',
];

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const rootDiv = '<div id="root"></div>';
if (!template.includes(rootDiv)) {
  throw new Error(`Could not find ${rootDiv} in dist/index.html`);
}

const renderRoute = async (path) => {
  let appHtml = (await render(path)).trim();
  // The Fizz renderer has no document shell, but be defensive about it anyway.
  appHtml = appHtml.replace(/^\s*<!DOCTYPE[^>]*>\s*/i, '');
  return template.replace(rootDiv, `<div id="root">${appHtml}</div>`);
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

rmSync(ssrDist, { recursive: true, force: true });

const thinPages = results.filter((r) => r.path !== '/' && r.text < 500);
console.log(`\nWrote ${ROUTES.length} prerendered pages + 404.html to dist/`);
if (thinPages.length) {
  console.log(
    `⚠ Thin pages (<500 chars of text): ${thinPages.map((p) => p.path).join(', ')}`
  );
}
