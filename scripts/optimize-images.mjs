/**
 * One-off (idempotent) image optimisation.
 *
 * The repo shipped ~42 MB of 2-3 MB PNG photographs. This converts every
 * sizeable PNG/JPG under src/images to WebP, caps it at a sensible display
 * width, and rewrites the imports so the build only ships the optimised file.
 *
 * Originals are left on disk — nothing is deleted.
 *
 *   npm run images
 */
import { readdirSync, readFileSync, writeFileSync, statSync, existsSync } from 'node:fs';
import { join, dirname, extname, basename, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolveRoot();
const imagesDir = join(root, 'src', 'images');

function resolveRoot() {
  return join(dirname(fileURLToPath(import.meta.url)), '..');
}

/** Longest edge per context — beyond this the extra pixels are never displayed. */
const maxWidthFor = (filePath) => {
  const rel = relative(imagesDir, filePath).replace(/\\/g, '/');
  if (rel.startsWith('hero/')) return 1600;
  if (rel.startsWith('clients/')) return 480;
  if (rel.startsWith('categories/')) return 1000;
  return 1200;
};

const MIN_BYTES = 20 * 1024;
const CONVERTIBLE = new Set(['.png', '.jpg', '.jpeg']);

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

const files = walk(imagesDir).filter((f) => CONVERTIBLE.has(extname(f).toLowerCase()));

let savedBefore = 0;
let savedAfter = 0;
const conversions = [];

for (const file of files) {
  const size = statSync(file).size;
  if (size < MIN_BYTES) continue;

  const outFile = file.replace(/\.(png|jpe?g)$/i, '.webp');
  if (existsSync(outFile) && statSync(outFile).mtimeMs >= statSync(file).mtimeMs) {
    // Already converted since the source last changed.
    savedBefore += size;
    savedAfter += statSync(outFile).size;
    conversions.push([file, outFile]);
    continue;
  }

  const maxWidth = maxWidthFor(file);
  const buffer = await sharp(file)
    .resize({ width: maxWidth, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5, smartSubsample: true })
    .toBuffer();

  writeFileSync(outFile, buffer);
  savedBefore += size;
  savedAfter += buffer.length;
  conversions.push([file, outFile]);
  console.log(
    `  ${relative(root, file).padEnd(48)} ${(size / 1024).toFixed(0).padStart(6)} kB -> ${(buffer.length / 1024).toFixed(0).padStart(5)} kB`
  );
}

// Rewrite imports in source so the build picks up the WebP files.
const sourceFiles = [];
function walkSource(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walkSource(full);
    else if (/\.(js|jsx)$/.test(entry.name)) sourceFiles.push(full);
  }
}
walkSource(join(root, 'src'));

let rewrites = 0;
for (const src of sourceFiles) {
  let text = readFileSync(src, 'utf8');
  const original = text;
  for (const [from] of conversions) {
    const rel = relative(dirname(src), from).replace(/\\/g, '/');
    const spec = rel.startsWith('.') ? rel : './' + rel;
    const webpSpec = spec.replace(/\.(png|jpe?g)$/i, '.webp');
    // Match `from '<spec>'` and `import '<spec>'`
    text = text
      .replaceAll(`from '${spec}'`, `from '${webpSpec}'`)
      .replaceAll(`from "${spec}"`, `from "${webpSpec}"`);
  }
  if (text !== original) {
    writeFileSync(src, text, 'utf8');
    rewrites++;
    console.log(`  ↺ rewrote imports in ${relative(root, src)}`);
  }
}

console.log(
  `\n${conversions.length} images converted, ${rewrites} files updated. ` +
    `${(savedBefore / 1024 / 1024).toFixed(1)} MB -> ${(savedAfter / 1024 / 1024).toFixed(1)} MB ` +
    `(${((1 - savedAfter / savedBefore) * 100).toFixed(0)}% smaller)`
);
