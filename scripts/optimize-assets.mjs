import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const srcImagesDir = path.join(root, 'ui-ux', 'zoryx_studios_home', 'images');
const outConceptsDir = path.join(root, 'public', 'images', 'concepts');
const outOgDir = path.join(root, 'public', 'og');
const publicDir = path.join(root, 'public');

fs.mkdirSync(outConceptsDir, { recursive: true });
fs.mkdirSync(outOgDir, { recursive: true });

const conceptMap = [
  { src: 'image_1.png', dest: 'concept-storefront' },
  { src: 'image_2.png', dest: 'concept-brand' },
  { src: 'image_3.png', dest: 'concept-funnel' },
];

const widths = [640, 960, 1280, 1920];

for (const item of conceptMap) {
  const inputPath = path.join(srcImagesDir, item.src);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing source image: ${inputPath}`);
  }

  for (const w of widths) {
    const h = Math.round((w * 10) / 16);
    const base = sharp(inputPath)
      .resize(w, h, { fit: 'cover', position: 'centre' })
      .toColorspace('srgb');

    await base
      .clone()
      .avif({ quality: 58 })
      .toFile(path.join(outConceptsDir, `${item.dest}-${w}.avif`));
    await base
      .clone()
      .webp({ quality: 78 })
      .toFile(path.join(outConceptsDir, `${item.dest}-${w}.webp`));
  }

  // Default 1280 fallback
  const h1280 = Math.round((1280 * 10) / 16);
  const base1280 = sharp(inputPath)
    .resize(1280, h1280, { fit: 'cover', position: 'centre' })
    .toColorspace('srgb');
  await base1280
    .clone()
    .avif({ quality: 58 })
    .toFile(path.join(outConceptsDir, `${item.dest}.avif`));
  await base1280
    .clone()
    .webp({ quality: 78 })
    .toFile(path.join(outConceptsDir, `${item.dest}.webp`));
}

// Generate favicons and PWA icons from ui-ux/zoryx_studios_brand/assets/logos/zoryx-emblem-dark.svg
const emblemDarkSvgPath = path.join(
  root,
  'ui-ux',
  'zoryx_studios_brand',
  'assets',
  'logos',
  'zoryx-emblem-dark.svg',
);
const emblemSvgBuffer = fs.readFileSync(emblemDarkSvgPath);

// Copy clean adaptive icon.svg into public/
const iconSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none">
  <style>
    .bg { fill: #0B0B0B; }
    .star { fill: #FFFFFF; }
    @media (prefers-color-scheme: light) {
      .bg { fill: #FFFFFF; stroke: #E4E4E4; stroke-width: 8px; }
      .star { fill: #0A0A0A; }
    }
  </style>
  <rect class="bg" width="512" height="512" rx="96"/>
  ${emblemSvgBuffer
    .toString('utf8')
    .replace(/<svg[^>]*>/, '')
    .replace(/<\/svg>/, '')
    .replace(/<rect[^>]*\/>/, '')
    .replace(/fill="#FFFFFF"/g, 'class="star"')}
</svg>`;
fs.writeFileSync(path.join(publicDir, 'icon.svg'), iconSvg, 'utf8');

// Apple touch icon (180x180, opaque #0B0B0B background, no transparency)
const flatEmblemSvg = Buffer.from(
  emblemSvgBuffer
    .toString('utf8')
    .replace(
      '<rect width="512" height="512" rx="96" fill="#0B0B0B"/>',
      '<rect width="512" height="512" fill="#0B0B0B"/>',
    ),
);

await sharp(flatEmblemSvg)
  .resize(180, 180)
  .png()
  .toFile(path.join(publicDir, 'apple-touch-icon.png'));
await sharp(emblemSvgBuffer).resize(192, 192).png().toFile(path.join(publicDir, 'icon-192.png'));
await sharp(emblemSvgBuffer).resize(512, 512).png().toFile(path.join(publicDir, 'icon-512.png'));
await sharp(flatEmblemSvg)
  .resize(512, 512)
  .png()
  .toFile(path.join(publicDir, 'icon-512-maskable.png'));

// Build ICO (48x48 + 32x32 + 16x16 PNG-in-ICO container)
async function buildIco(buffers) {
  const count = buffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);

  const entries = [];
  let offset = 6 + count * 16;
  for (const { size, data } of buffers) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size === 256 ? 0 : size, 0);
    entry.writeUInt8(size === 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...buffers.map((b) => b.data)]);
}

const icoSizes = [16, 32, 48];
const icoBuffers = await Promise.all(
  icoSizes.map(async (size) => ({
    size,
    data: await sharp(flatEmblemSvg).resize(size, size).png().toBuffer(),
  })),
);
fs.writeFileSync(path.join(publicDir, 'favicon.ico'), await buildIco(icoBuffers));

// Generate OG image (1200x630 PNG) on #0B0B0B with stacked logo on left and subtle orbital arcs on right
const stackedDarkSvg = fs.readFileSync(
  path.join(root, 'ui-ux', 'zoryx_studios_brand', 'assets', 'logos', 'zoryx-logo-dark.svg'),
  'utf8',
);
const stackedInner = stackedDarkSvg
  .replace(/<svg[^>]*>/, '')
  .replace(/<\/svg>/, '')
  .replace(/<rect[^>]*\/>/, '');

const ogSvg = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <radialGradient id="ogGlow" cx="78%" cy="46%" r="55%">
      <stop offset="0%" stop-color="#D6282F" stop-opacity="0.22"/>
      <stop offset="72%" stop-color="#0B0B0B" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0B0B0B"/>
  <rect width="1200" height="630" fill="url(#ogGlow)"/>
  <ellipse cx="960" cy="315" rx="340" ry="220" transform="rotate(-18 960 315)" stroke="#D6282F" stroke-opacity="0.24" stroke-width="1.5"/>
  <ellipse cx="990" cy="330" rx="420" ry="290" transform="rotate(26 990 330)" stroke="#2C2C2C" stroke-opacity="0.7" stroke-width="1.5"/>
  <g transform="translate(-85, -18) scale(0.74)">
    ${stackedInner}
  </g>
  <text x="96" y="542" fill="#CFCFCF" font-family="Geist, system-ui, -apple-system, sans-serif" font-size="24" font-weight="500" letter-spacing="-0.4">The Future, By Design.</text>
</svg>`);

await sharp(ogSvg).png({ quality: 90 }).toFile(path.join(outOgDir, 'default.png'));

console.log('Asset optimization complete.');
