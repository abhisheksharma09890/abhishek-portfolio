// Renders the social image from the hero, plus a placeholder résumé if none exists.
// Run with the dev server up: node scripts/social.mjs
import { existsSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: 1440, height: 756 },
  deviceScaleFactor: 1,
  reducedMotion: 'reduce',
});
await p.goto(process.env.URL || 'http://localhost:3117/');
await p.addStyleTag({ content: 'nextjs-portal{display:none}' });
await p.waitForTimeout(1500);
await sharp(await p.screenshot())
  .resize(1200, 630)
  .jpeg({ quality: 86 })
  .toFile('app/opengraph-image.jpg');
if (!existsSync('public/resume.pdf')) {
  await p.setContent(
    '<title>Résumé placeholder</title><body style="font:20px sans-serif;padding:80px"><h1>Abhishek Sharma</h1><p>[ADD: résumé PDF] This is a placeholder file.</p>',
  );
  await p.pdf({ path: 'public/resume.pdf', format: 'A4' });
}
await b.close();
