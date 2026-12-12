// Renders the still used on phones and while the 3D hall loads. Run with the dev server up: node scripts/temple-poster.mjs
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1360, height: 840 },
  deviceScaleFactor: 1.5,
  reducedMotion: 'reduce',
});
await p.goto(process.env.URL || 'http://localhost:3117/');
await p.locator('#stillness').scrollIntoViewIfNeeded();
const world = p.locator('[data-testid=temple-world]');
await world.waitFor({ state: 'attached' });
await p.addStyleTag({
  content:
    '[data-testid=temple-world]{transform:translateZ(620px)!important}nextjs-portal,[data-track] p,[data-track] h3,[data-track] div:has(>h3),[data-track] div:has(>p.mt-2),[data-track] i[class*=ray],[data-track] i[class*=tint],[data-track] span[class*=label]{display:none!important}',
});
await p.waitForTimeout(800);
const shot = await world.locator('..').screenshot();
await sharp(shot).resize(1280).webp({ quality: 72 }).toFile('public/images/temple.webp');
await sharp(shot).resize(1280).avif({ quality: 50 }).toFile('public/images/temple.avif');
console.log(
  await sharp('public/images/temple.webp')
    .metadata()
    .then((m) => [m.width, m.height, m.size]),
);
await b.close();
