// Turn a photo into ASCII art for the hero poster.
// Usage: npm run ascii -- path/to/photo.jpg [--cols 64] [--out src/assets/ascii/hero.txt]
// Tip: shoot the nut on plain white paper in daylight; white becomes empty space.

import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const flag = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};

if (!input) {
  console.error('Usage: npm run ascii -- <image> [--cols 64] [--out path]');
  process.exit(1);
}

const cols = Number(flag('cols', 64));
const out = flag('out', 'src/assets/ascii/hero.txt');
const ramp = ' .:-=+*#%@'; // light → dark

// Apply EXIF rotation and grayscale first, so we know the real aspect ratio
const base = await sharp(input)
  .rotate()
  .grayscale()
  .normalise()
  .toBuffer({ resolveWithObject: true });
// Characters are roughly twice as tall as they are wide
const rows = Math.round((cols * base.info.height) / base.info.width / 2);

const { data, info } = await sharp(base.data)
  .resize(cols, rows, { fit: 'fill' })
  .raw()
  .toBuffer({ resolveWithObject: true });

const lines = [];
for (let y = 0; y < rows; y++) {
  let line = '';
  for (let x = 0; x < cols; x++) {
    const v = data[(y * cols + x) * info.channels]; // 0 = black, 255 = white
    const ink = 1 - v / 255;
    line += ramp[Math.round(ink * (ramp.length - 1))];
  }
  lines.push(line.trimEnd());
}

await writeFile(out, `${lines.join('\n')}\n`);
console.log(`Wrote ${cols}×${rows} ASCII to ${out}`);
