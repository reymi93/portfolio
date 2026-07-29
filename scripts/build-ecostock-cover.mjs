import sharp from 'sharp';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '../src/content/works');
/** Match SwiftMoney / JoinMarket cover dimensions (full frame, no crop). */
const outW = 2400;
const outH = 1350;
const gap = 64;
const pad = 96;
const bg = { r: 252, g: 252, b: 250 };

const maxPhoneH = outH - pad * 2;
const maxPhoneW = Math.floor((outW - pad * 2 - gap) / 2);

const resizePhone = (file) =>
  sharp(join(dir, file)).resize({
    width: maxPhoneW,
    height: maxPhoneH,
    fit: 'inside',
  });

const [left, right] = await Promise.all([
  resizePhone('ecostock-cover.jpeg').toBuffer({ resolveWithObject: true }),
  resizePhone('ecostock-inventario.jpeg').toBuffer({ resolveWithObject: true }),
]);

const totalW = left.info.width + gap + right.info.width;
const startX = Math.round((outW - totalW) / 2);
const leftY = Math.round((outH - left.info.height) / 2);
const rightY = Math.round((outH - right.info.height) / 2);

await sharp({
  create: {
    width: outW,
    height: outH,
    channels: 3,
    background: bg,
  },
})
  .composite([
    { input: left.data, left: startX, top: leftY },
    { input: right.data, left: startX + left.info.width + gap, top: rightY },
  ])
  .png()
  .toFile(join(dir, 'ecostock-cover.png'));

console.log('Wrote ecostock-cover.png', outW, outH);
