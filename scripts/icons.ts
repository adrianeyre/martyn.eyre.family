// Draws every icon, and the picture shown when the site is shared, into public/. Run `pnpm run icons`
// after changing src/site/mark.svg.

import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const DEEP = '#0c3a46';
const LIGHT = '#8fdcec';

const mark = readFileSync('src/site/mark.svg', 'utf8').replace(/<\/?symbol.*?>/g, '');

/** The same connector with three large contacts, because seven blur together in a browser tab. */
const smallMark = `
  <circle cx="32" cy="32" r="26" fill="none" stroke="currentColor" stroke-width="7" />
  <g fill="currentColor"><circle cx="32" cy="22.5" r="6.5" /><circle cx="22.5" cy="38" r="6.5" /><circle cx="41.5" cy="38" r="6.5" /></g>`;

/** `scale` is how much of the square the mark fills, and `radius` rounds the square's corners. */
function icon({ art = mark, scale = 0.72, radius = 0 } = {}) {
  const offset = 32 * (1 - scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${radius}" fill="${DEEP}"/><g color="${LIGHT}" transform="translate(${offset} ${offset}) scale(${scale})">${art}</g></svg>`;
}

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg), { density: (72 * size) / 64 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/** An .ico file is a short index followed by ordinary PNGs. */
function ico(images: { size: number; data: Buffer }[]) {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  for (const [i, { size, data }] of images.entries()) {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  }
  return Buffer.concat([head, ...images.map(({ data }) => data)]);
}

const rounded = icon({ scale: 0.8, radius: 14 });
const tab = icon({ art: smallMark, scale: 0.86, radius: 12 });

writeFileSync('public/favicon.svg', `${tab}\n`);
writeFileSync(
  'public/favicon.ico',
  ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(tab, size) })))),
);
for (const [name, svg, size] of [
  ['icon-96', rounded, 96],
  ['icon-192', rounded, 192],
  ['icon-512', rounded, 512],
  // Phones cut these to their own shape, so the colour runs to the edges and the mark stays inside.
  ['icon-maskable-192', icon({ scale: 0.58 }), 192],
  ['icon-maskable-512', icon({ scale: 0.58 }), 512],
  ['apple-touch-icon', icon(), 180],
] as const) {
  writeFileSync(`public/${name}.png`, await png(svg, size));
}

const font = readFileSync(
  'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2',
).toString('base64');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<style>
  @font-face { font-family: Archivo; src: url(data:font/woff2;base64,${font}); font-weight: 100 900; font-stretch: 62% 125%; }
  body { box-sizing: border-box; display: flex; flex-direction: column; justify-content: center; height: 630px; margin: 0; padding: 0 88px; overflow: hidden; background: ${DEEP}; color: #fff; font-family: Archivo; }
  svg { position: absolute; right: -90px; top: 65px; width: 500px; color: ${LIGHT}; }
  b { font-size: 104px; font-weight: 700; font-stretch: 112%; letter-spacing: -0.02em; line-height: 1.1; }
  span { margin-top: 12px; color: ${LIGHT}; font-size: 48px; font-stretch: 112%; font-weight: 500; }
  p { width: 560px; margin: 36px 0 0; font-size: 32px; line-height: 1.4; color: #cfe0e4; }
</style><svg viewBox="0 0 64 64">${mark}</svg><b>Martyn Eyre</b><span>Design Engineer</span><p>Subsea, aerospace<br>and military connectors</p>`);
await page.evaluate(() => document.fonts.ready);
writeFileSync(
  'public/share.png',
  await sharp(await page.screenshot())
    .png({ palette: true, quality: 95 })
    .toBuffer(),
);
await browser.close();
