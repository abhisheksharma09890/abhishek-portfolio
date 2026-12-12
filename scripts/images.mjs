// Pre-sizes the portraits to AVIF/WebP. Static export has no runtime image optimiser.
import sharp from 'sharp';

const dir = 'public/images/';
const jobs = [
  ['portrait-bw.png', [380, 573]],
  ['portrait.jpg', [160]],
];
for (const [src, widths] of jobs) {
  const base = src.replace(/\.\w+$/, '');
  const { width, height } = await sharp(dir + src).metadata();
  console.log(src, width, height);
  for (const w of widths) {
    let img = sharp(dir + src).resize({ width: w, withoutEnlargement: true });
    if (src === 'portrait.jpg')
      img = sharp(dir + src)
        .extract({ left: 225, top: 240, width: 430, height: 430 })
        .resize(w, w);
    await img.clone().avif({ quality: 62 }).toFile(`${dir}${base}-${w}.avif`);
    await img.clone().webp({ quality: 82 }).toFile(`${dir}${base}-${w}.webp`);
  }
}
