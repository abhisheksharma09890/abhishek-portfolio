// Visual check helper: node scripts/shot.mjs <name> <width> <height> <selector|y> [scrollExtra] [reduced]
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const [name, w, h, target = '0', extra = '0', reduced = ''] = process.argv.slice(2);
mkdirSync('.shots', { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({
  viewport: { width: +w, height: +h },
  reducedMotion: reduced ? 'reduce' : 'no-preference',
  hasTouch: +w < 800,
});
p.on(
  'console',
  (m) => ['error', 'warning'].includes(m.type()) && console.log(m.type(), m.text().slice(0, 300)),
);
p.on('pageerror', (e) => console.log('PAGEERROR', e.message));
await p.goto(process.env.URL || 'http://localhost:3117/', { waitUntil: 'load' });
await p.waitForTimeout(1200);
const y = /^\d+$/.test(target)
  ? +target
  : await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().top + scrollY, target);
const goal = y + +extra;
for (let k = 1; k <= 12; k++) {
  await p.evaluate((v) => window.scrollTo(0, v), (goal * k) / 12);
  await p.waitForTimeout(40);
}
await p.waitForTimeout(1800);
await p.screenshot({ path: `.shots/${name}.png` });
console.log(
  'y',
  await p.evaluate(() => scrollY),
  'doc',
  await p.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight]),
);
await b.close();
