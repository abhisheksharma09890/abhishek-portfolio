import { expect, test, type Page } from '@playwright/test';

const ids = [
  'top',
  'experience',
  'data',
  'roles',
  'cases',
  'projects',
  'off-the-pitch',
  'stillness',
  'flight',
];

async function goTo(page: Page, id: string) {
  await page.evaluate(
    (x) => document.getElementById(x)!.scrollIntoView({ block: 'start', behavior: 'instant' }),
    id,
  );
  await page.waitForTimeout(400);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('page has nine sections in order, one h1 and no console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.reload();
  expect(await page.locator('main > section').evaluateAll((n) => n.map((x) => x.id))).toEqual(ids);
  await expect(page.locator('h1')).toHaveCount(1);
  for (const id of ids) await goTo(page, id);
  expect(errors).toEqual([]);
});

test('no horizontal overflow and no phone number', async ({ page }) => {
  const [doc, win] = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  expect(doc).toBeLessThanOrEqual(win);
  await expect(page.locator('a[href^="tel:"], input[type="tel"]')).toHaveCount(0);
});

test('hero: portrait and both orbit rings render', async ({ page }) => {
  // The ring itself has no size; its cards are placed in 3D around it.
  await expect(page.locator('[data-orbit="front"]').getByText('Query')).toBeVisible();
  await expect(page.locator('[data-orbit]')).toHaveCount(2);
  expect(
    await page
      .locator('#top img')
      .first()
      .evaluate((i: HTMLImageElement) => i.naturalWidth),
  ).toBeGreaterThan(0);
});

test('flight log: validation, failure and success stamp', async ({ page }) => {
  const form = page.getByRole('form', { name: 'Contact form' });
  await form.scrollIntoViewIfNeeded();
  await form.getByRole('button').click();
  await expect(form.getByRole('alert')).toContainText('valid email');
  await expect(form.locator('[name=email]')).toBeFocused();

  let ok = false;
  await page.route('https://formspree.io/**', (r) => r.fulfill({ status: ok ? 200 : 500, json: { ok } }));
  await form.locator('[name=email]').fill('tester@example.com');
  await form.locator('[name=message]').fill('Hello');
  await form.getByRole('button').click();
  await expect(form.getByRole('alert')).toContainText('did not go through');
  await expect(form.locator('[name=message]')).toHaveValue('Hello');

  ok = true;
  await form.getByRole('button').click();
  await expect(page.getByTestId('stamp')).toContainText('BOARDED');
});

test('stillness: the switch toggles', async ({ page }) => {
  const sw = page.getByRole('switch', { name: 'Meditate' });
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.focus();
  await page.keyboard.press('Space');
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByText('Slow signals. One clear call.')).toBeVisible();
});

test('interludes: scroll drives each scene and hands over to the next section', async ({ page }) => {
  for (const [name, next] of [
    ['signal', 'experience'],
    ['orbit', 'roles'],
    ['hush', 'stillness'],
  ]) {
    const scene = page.getByTestId(`interlude-${name}`);
    const at = (p: number) =>
      scene.evaluate((n, q) => {
        const r = n.getBoundingClientRect();
        scrollTo({ top: r.top + scrollY + q * (r.height - innerHeight), behavior: 'instant' });
      }, p);
    const progress = () => scene.evaluate((n) => Number(n.style.getPropertyValue('--p')));
    await at(0.5);
    await expect.poll(progress).toBeGreaterThan(0.45);
    await expect(scene.locator('canvas')).toHaveAttribute('data-ready', '');
    await at(1);
    await expect.poll(progress).toBeGreaterThan(0.99);
    await expect(page.locator(`#${next} h2`)).toBeInViewport();
  }
  await expect(page.locator('html')).not.toHaveAttribute('data-night');
});

test('sound is off until asked for', async ({ page }) => {
  const sw = page.getByRole('switch', { name: 'Sound' });
  await expect(sw).toHaveAttribute('aria-checked', 'false');
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'true');
  await sw.click();
  await expect(sw).toHaveAttribute('aria-checked', 'false');
});

test.describe('laptop only', () => {
  test.skip(({ viewport }) => viewport!.width < 1024);

  test('one menu bar keeps its links, size and place down the page', async ({ page }) => {
    const nav = page.getByTestId('site-nav');
    await expect(page.getByRole('banner')).toHaveCount(1);
    const boxes = () =>
      nav.locator('a').evaluateAll((all) =>
        all.map((a) => {
          const r = a.getBoundingClientRect();
          return [a.textContent, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];
        }),
      );
    const hero = await boxes();
    expect(hero).toHaveLength(10);
    await expect(nav.locator('[aria-current]')).toHaveCount(0);
    await goTo(page, 'cases');
    await expect(nav.locator('[aria-current]')).toHaveText('Cases');
    expect(await boxes()).toEqual(hero);
    await page
      .getByTestId('interlude-signal')
      .evaluate((n) =>
        scrollTo({ top: n.getBoundingClientRect().top + scrollY + innerHeight, behavior: 'instant' }),
      );
    await expect(page.locator('html')).toHaveAttribute('data-night', 'signal');
    await expect(nav.locator('[aria-current]')).toHaveCount(0);
    expect(await boxes()).toEqual(hero);
  });

  test('experience: every tab swaps numbers by keyboard, planogram moves the camera', async ({ page }) => {
    await goTo(page, 'experience');
    const exp = page.locator('#experience');
    const tabs = exp.getByRole('tab');
    await tabs.filter({ hasText: 'Category' }).first().focus();
    const seen = new Set<string>();
    for (let i = 0; i < 6; i++) {
      seen.add(await exp.getByRole('tabpanel').first().innerText());
      await page.keyboard.press('ArrowRight');
    }
    expect(seen.size).toBe(6);
    const world = page.getByTestId('world');
    const before = await world.evaluate((n) => (n as HTMLElement).style.transform);
    await exp.getByRole('button', { name: 'Planogram' }).click();
    expect(await world.evaluate((n) => (n as HTMLElement).style.transform)).not.toBe(before);
  });

  test('roles: a badge flips both ways', async ({ page }) => {
    await goTo(page, 'roles');
    const badge = page.getByTestId('badge-srm');
    await expect(badge).toHaveAttribute('data-flipped', 'false');
    await badge.getByRole('button', { name: /view role/i }).press('Enter');
    await expect(badge).toHaveAttribute('data-flipped', 'true');
    await badge.getByRole('button', { name: /flip back/i }).press('Enter');
    await expect(badge).toHaveAttribute('data-flipped', 'false');
    await expect(page.getByTestId('badge-trishala')).toHaveAttribute('data-flipped', 'true');
  });

  test('off the pitch: replay raises all seven banners', async ({ page }) => {
    await goTo(page, 'off-the-pitch');
    const replay = page.getByRole('button', { name: 'Replay the kick' });
    await replay.click();
    const last = page.getByTestId('banners').getByText('Tritiya Sopan, Stage III');
    const opacity = () =>
      last.evaluate((n) => {
        let o = 1;
        for (let e: Element | null = n; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
        return o;
      });
    // The banners start raised, so first see them go down: otherwise this passes without a replay.
    await expect.poll(opacity, { timeout: 10_000 }).toBeLessThan(0.05);
    // Leftover scroll movement must not cancel the replay.
    await page.mouse.move(720, 450);
    await page.mouse.wheel(0, 20);
    await expect.poll(opacity, { timeout: 10_000 }).toBeGreaterThan(0.95);
  });
});

test('projects: DineSight and Paste Motion link to their live sites', async ({ page }) => {
  await goTo(page, 'projects');
  const next = page.locator('#projects').getByRole('button', { name: /next/i }).first();
  const dialog = page.locator('#projects dialog');
  await page.getByRole('button', { name: 'Expand DineSight' }).click();
  await expect(dialog.getByRole('link', { name: 'Live site' })).toHaveAttribute(
    'href',
    'https://www.dinesight.in',
  );
  await page.keyboard.press('Escape');
  await next.click();
  await next.click();
  await page.getByRole('button', { name: 'Expand Paste Motion' }).click();
  await expect(dialog.getByRole('link', { name: 'Live site' })).toHaveAttribute(
    'href',
    'https://www.pastemotion.dev',
  );
  await expect(dialog).not.toContainText('[ADD: live link]');
});

test('projects: the gallery advances', async ({ page }) => {
  await goTo(page, 'projects');
  const active = page.getByTestId('coverflow').locator('[data-off="0"]');
  const first = await active.innerText();
  await page.locator('#projects').getByRole('button', { name: /next/i }).first().click();
  await expect.poll(() => active.innerText()).not.toBe(first);
});

test.describe('reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('all headings are visible without animation', async ({ page }) => {
    for (const id of ids.slice(1)) {
      await goTo(page, id);
      const hidden = await page.locator(`#${id} :is(h2,h3,h4)`).evaluateAll((all) =>
        all
          .filter((n) => !n.closest('[inert], dialog, [aria-hidden="true"]'))
          .filter((n) => {
            let o = 1;
            for (let e: Element | null = n; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
            return o < 0.9;
          })
          .map((n) => n.textContent),
      );
      expect(hidden, id).toEqual([]);
    }
    for (const line of await page.locator('[data-interlude] p:not(.sr)').all()) {
      await line.scrollIntoViewIfNeeded();
      await expect(line).toBeVisible();
      await expect(line).toHaveCSS('opacity', '1');
    }
    const running = await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((a) => a.playState === 'running' && a.effect?.getTiming().iterations === Infinity).length,
    );
    expect(running).toBe(0);
  });
});
