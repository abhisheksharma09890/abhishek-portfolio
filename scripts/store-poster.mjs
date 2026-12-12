// Renders the static store image used on phones. Run with the dev server up: node scripts/store-poster.mjs
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1440, height: 1260 },
  deviceScaleFactor: 1.5,
  reducedMotion: 'reduce',
});
await p.goto(process.env.URL || 'http://localhost:3117/');
const world = p.locator('[data-testid=world]');
await p.locator('#experience').scrollIntoViewIfNeeded();
await world.waitFor({ state: 'attached' });
await p.addStyleTag({
  content: `[data-testid=world]{left:50%!important;top:58%!important;transition:none!important;transform:rotateX(56deg) rotateZ(-38deg) scale3d(.8,.8,.8) translate3d(-360px,-230px,0)!important}
  [data-testid=world] button{visibility:hidden}[data-testid=world]~*{display:none!important}nextjs-portal{display:none}`,
});
await p.waitForTimeout(500);
const shot = await world.locator('..').screenshot();
await sharp(shot).resize(760).webp({ quality: 80 }).toFile('public/images/store.webp');
console.log(
  await sharp('public/images/store.webp')
    .metadata()
    .then((m) => [m.width, m.height]),
);
await b.close();
