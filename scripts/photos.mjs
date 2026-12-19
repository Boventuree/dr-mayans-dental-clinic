// Turns the untouched originals in assets/reference-photos into web versions.
// Output carries no EXIF or GPS data (sharp drops metadata by default).
import sharp from 'sharp';
const src = 'assets/reference-photos/';
const out = 'public/photos/';
const jobs = [
  // name, file, crop [left, top, width, height], gain [r,g,b], offset, widths
  ['building', 'facade.jpg', [740, 960, 2760, 1840], [1.66, 1.62, 1.55], -8, [800, 1500]],
  ['doorway', 'facade.jpg', [470, 1150, 2040, 1760], [1.66, 1.62, 1.55], -8, [800, 1400]],
  ['entrance', 'entrance.jpg', [0, 250, 3024, 3560], [1.18, 1.17, 1.17], -4, [700, 1300]],
  ['reception', 'reception.jpg', [0, 640, 2160, 2560], [1.38, 1.34, 1.29], -8, [700, 1300]],
  ['waiting', 'waiting.jpg', [0, 560, 3024, 2700], [1.26, 1.24, 1.21], -6, [700, 1300]],
  ['sign', 'sign.jpg', [0, 0, 2975, 3400], [1.02, 1.01, 1], 0, [700, 1300]],
];
for (const [name, file, [left, top, width, height], gain, off, widths] of jobs) {
  for (const w of widths) {
    const info = await sharp(src + file)
      .rotate()
      .extract({ left, top, width, height })
      .linear(gain, [off, off, off])
      .resize(w)
      .sharpen({ sigma: 0.6 })
      .webp({ quality: w > 1500 ? 74 : 78 })
      .toFile(`${out}${name}-${w}.webp`);
    console.log(name, w, info.height, Math.round(info.size / 1024) + 'KB');
  }
}
// Link-preview image
await sharp(src + 'facade.jpg').rotate().extract({ left: 0, top: 760, width: 4080, height: 2142 })
  .linear([1.66, 1.62, 1.55], [-8, -8, -8]).resize(1200, 630).jpeg({ quality: 82 }).toFile('public/og.jpg');
