// Genera versiones AVIF y WebP de las fotos de assets/img/ (los JPG originales
// se mantienen como respaldo para navegadores antiguos y para redes sociales).
//
// Uso (una sola vez, o cuando cambie una foto):
//   npm install --no-save sharp
//   node _build/images.js
//
// Después hay que volver a armar index.html:  cd _build && node build.js

const path = require('path');
const sharp = require('sharp');

const IMG = path.join(__dirname, '..', 'assets', 'img');

// name: archivo sin extensión; widths: anchos extra (además del original)
const PHOTOS = [
  { name: 'cover-urbanizamos', widths: [800] },
  { name: 'post-alambre-galvanizado', widths: [] },
  { name: 'post-alambre-puas', widths: [] },
];

const AVIF = { quality: 55, effort: 6 };
const WEBP = { quality: 78, effort: 6 };

async function convert(src, outBase, width) {
  const base = sharp(src);
  const img = width ? base.clone().resize({ width }) : base.clone();
  const results = [];
  for (const [ext, opts] of [['avif', AVIF], ['webp', WEBP]]) {
    const out = `${outBase}.${ext}`;
    const info = await img.clone().toFormat(ext, opts).toFile(out);
    results.push(`${path.basename(out)} ${(info.size / 1024).toFixed(1)} KB`);
  }
  if (width) {
    const out = `${outBase}.jpg`;
    const info = await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(out);
    results.push(`${path.basename(out)} ${(info.size / 1024).toFixed(1)} KB`);
  }
  return results;
}

(async () => {
  for (const { name, widths } of PHOTOS) {
    const src = path.join(IMG, `${name}.jpg`);
    const lines = await convert(src, path.join(IMG, name));
    for (const w of widths) lines.push(...(await convert(src, path.join(IMG, `${name}-${w}`), w)));
    console.log(lines.join('\n'));
  }
})().catch((err) => { console.error(err); process.exit(1); });
