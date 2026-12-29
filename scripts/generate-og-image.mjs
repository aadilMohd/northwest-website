/**
 * Generates public/og-image.png — the 1200x630 card shown when the site is
 * shared on LinkedIn, WhatsApp, X, Facebook and in AI answer citations.
 *
 *   npm run og
 */
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'public', 'og-image.png');

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#111111"/>
      <stop offset="100%" stop-color="#000000"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="48" y="48" width="1104" height="534" fill="none" stroke="#c9a227" stroke-width="2"/>

  <text x="600" y="250" text-anchor="middle" fill="#ffffff"
        font-family="Georgia, 'Times New Roman', serif" font-size="86" letter-spacing="6">NORTH WEST</text>

  <text x="600" y="330" text-anchor="middle" fill="#c9a227"
        font-family="Georgia, 'Times New Roman', serif" font-size="34" letter-spacing="3">
    Bespoke Suits &amp; Custom Tailoring
  </text>

  <text x="600" y="386" text-anchor="middle" fill="#d4d4d4"
        font-family="Arial, Helvetica, sans-serif" font-size="26" letter-spacing="2">
    Corporate &amp; School Uniforms
  </text>

  <line x1="420" y1="440" x2="780" y2="440" stroke="#3f3f46" stroke-width="1"/>

  <text x="600" y="490" text-anchor="middle" fill="#a1a1aa"
        font-family="Arial, Helvetica, sans-serif" font-size="24">
    ${esc('Authorised Raymond & Grasim dealers · Madurai, Tamil Nadu')}
  </text>
  <text x="600" y="536" text-anchor="middle" fill="#71717a"
        font-family="Arial, Helvetica, sans-serif" font-size="22">
    northwestmadurai.com
  </text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);

const { statSync } = await import('node:fs');
console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} kB, 1200x630)`);
