import { AxeBuilder } from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { education, person, roles, site, skills } from '../src/site/content.ts';

const dialogs = [
  { button: 'Settings', title: 'Settings' },
  { button: /^Version: \d+\.\d+\.\d+/, title: 'Changelog' },
  { button: 'Privacy Policy', title: 'Privacy Policy' },
  { button: 'Terms and Conditions', title: 'Terms and Conditions' },
  { button: 'Cookie Policy', title: 'Cookie Policy' },
  { button: 'Accessibility', title: 'Accessibility' },
];

/** Opens the page and waits for all five drawings, which arrive after the rest. */
async function open(page: Page) {
  await page.goto('/');
  await expect(page.locator('.ss-stage')).toHaveCount(5);
}

async function problems(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();
  return violations.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.html).join('\n')}`);
}

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test('has the whole profile in the HTML, without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Martyn Eyre Design Engineer');
  for (const text of [
    ...person.about,
    ...skills.map(({ name }) => name),
    ...roles.flatMap(({ points }) => points),
    ...education.map(({ award }) => award),
  ]) {
    await expect(page.getByText(text, { exact: true }).first()).toBeVisible();
  }
  await context.close();
});

test('opens other websites in a new tab, and says so', async ({ page }) => {
  await page.goto('/');
  for (const [name, href] of [
    ['Connect on LinkedIn', 'https://www.linkedin.com/in/martyn-eyre-385777b3'],
    ['Website design', 'https://github.com/adrianeyre/martyn.eyre.family'],
  ] as const) {
    const link = page.getByRole('link', { name });
    await expect(link).toHaveAttribute('href', href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAccessibleName(/opens in a new tab/);
  }
});

test('tells search engines and link previews about itself', async ({ page, request }) => {
  await page.goto('/');
  const content = (selector: string) => page.locator(selector).getAttribute('content');

  expect((await page.title()).length).toBeLessThanOrEqual(60);
  const description = (await content('meta[name="description"]'))!;
  expect(description.length).toBeGreaterThan(70);
  expect(description.length).toBeLessThanOrEqual(160);
  expect(await page.locator('link[rel="canonical"]').getAttribute('href')).toBe(site.url);
  expect(await content('meta[property="og:url"]')).toBe(site.url);
  expect(await page.content()).not.toMatch(/%[A-Z_]+%/);

  const data = JSON.parse((await page.locator('[type="application/ld+json"]').textContent())!);
  expect(data['@graph'].map((item: { '@type': string }) => item['@type'])).toEqual([
    'WebSite',
    'ProfilePage',
    'Person',
  ]);

  const icons = await page
    .locator('link[rel="icon"], link[rel="apple-touch-icon"], link[rel="manifest"]')
    .evaluateAll((links) => links.map((link) => (link as HTMLLinkElement).href));
  const manifest = await (await request.get('/site.webmanifest')).json();
  const share = (await content('meta[property="og:image"]'))!;
  expect(share.startsWith(site.url)).toBe(true);
  for (const url of [
    ...icons,
    ...manifest.icons.map(({ src }: { src: string }) => src),
    share.replace(site.url, '/'),
    '/robots.txt',
    '/sitemap.xml',
  ]) {
    const response = await request.get(url);
    expect(response.ok(), url).toBe(true);
    // The preview server answers a missing file with the page itself.
    expect(response.headers()['content-type'], url).not.toContain('text/html');
  }
});

for (const { button, title } of dialogs) {
  test(`opens and closes ${title}`, async ({ page }) => {
    await open(page);
    const opener = page.getByRole('button', { name: button });
    const dialog = page.getByRole('dialog', { name: title });

    await opener.focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toBeVisible();
    expect(await problems(page)).toEqual([]);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();

    await opener.click();
    await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    await expect(dialog).toBeHidden();

    await opener.click();
    await page.mouse.click(5, 300);
    await expect(dialog).toBeHidden();
  });
}

for (const mode of ['Light', 'Dark']) {
  for (const theme of ['Subsea', 'Olive', 'Copper']) {
    test(`has no accessibility problems in ${theme}, ${mode.toLowerCase()}`, async ({ page }) => {
      await open(page);
      await page.getByRole('button', { name: 'Settings' }).click();
      await page.getByRole('radio', { name: mode }).check();
      await page.getByRole('radio', { name: theme }).check();
      expect(await problems(page)).toEqual([]);
      await page.keyboard.press('Escape');
      expect(await problems(page)).toEqual([]);
    });
  }
}

test('follows the device until a mode is chosen, and remembers the choice', async ({ page }) => {
  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  const drawing = page.locator('.cad .ss-stage');
  const settings = page.getByRole('button', { name: 'Settings' });
  const light = 'rgb(247, 249, 249)';
  const dark = 'rgb(11, 26, 31)';

  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page);
  expect(await background()).toBe(dark);
  await expect(drawing).toHaveAttribute('data-theme', 'dark');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect.poll(background).toBe(light);
  await expect(drawing).toHaveAttribute('data-theme', 'light');

  await settings.click();
  await expect(page.getByRole('radio', { name: 'System' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Subsea' })).toBeChecked();
  await page.getByRole('radio', { name: 'Dark' }).check();
  await expect.poll(background).toBe(dark);
  await expect(drawing).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('radio', { name: 'Olive' }).check();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'olive');
  await settings.click();
  await expect(page.getByRole('radio', { name: 'Dark' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'Olive' })).toBeChecked();
});

for (const [width, height] of [
  [320, 568],
  [320, 256], // 1280×1024, zoomed to 400%
  [360, 740],
  [390, 844],
  [430, 932],
  [479, 900], // The widths either side of each change of layout
  [480, 900],
  [667, 375],
  [767, 1024],
  [768, 1024],
  [844, 390],
  [1024, 768],
  [1440, 900],
  [2560, 1440],
] as const) {
  test(`fits a ${width}×${height} screen`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await open(page);
    expect(await overflow(page)).toBe(0);

    // Every drawing fills the space kept for it, so nothing moved when it arrived.
    for (const figure of await page.locator('.figure').all()) {
      const { space, drawn } = await figure.evaluate((host) => ({
        space: host.clientHeight,
        drawn: host.querySelector('.ss-fit')!.getBoundingClientRect().height,
      }));
      expect(Math.abs(space - drawn)).toBeLessThanOrEqual(2);
    }

    // A fingertip needs 44 pixels. WCAG asks for 24.
    const smallest = width < 768 ? 44 : 24;
    for (const control of await page.locator('a:visible, button:visible').all()) {
      const size = (await control.boundingBox())!;
      if ((await control.getAttribute('class')) === 'skip') continue;
      // Rounded, because browsers place things on fractions of a pixel.
      expect(Math.round(Math.min(size.width, size.height))).toBeGreaterThanOrEqual(smallest);
    }

    await page.getByRole('button', { name: 'Cookie Policy' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await overflow(page)).toBe(0);
  });
}

for (const width of [320, 390, 600, 767]) {
  test(`keeps every word readable on a phone ${width} wide`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page);
    const small = await page.evaluate(() => {
      const found: string[] = [];
      const words = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (words.nextNode()) {
        const element = words.currentNode.parentElement!;
        if (!words.currentNode.textContent!.trim() || !element.getClientRects().length) continue;
        // The drawings are scaled to fit, and their words with them.
        const stage = element.closest<HTMLElement>('.ss-stage');
        const scale = stage ? stage.getBoundingClientRect().width / stage.offsetWidth : 1;
        const size = parseFloat(getComputedStyle(element).fontSize) * scale;
        if (size < (stage ? 12 : 16)) found.push(`${size}: ${words.currentNode.textContent}`);
      }
      return found;
    });
    expect(small).toEqual([]);
  });
}

test('leaves a phone screen to the words once the page is scrolled', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page);
  await page.locator('#skills').evaluate((section) => section.scrollIntoView());
  const { top, bottom } = await page.evaluate(() => ({
    top: document.querySelector('.site-header')!.getBoundingClientRect().bottom,
    bottom: document.querySelector('.site-footer')!.getBoundingClientRect().top,
  }));
  expect(top).toBeGreaterThanOrEqual(44); // The links are still there,
  expect(top).toBeLessThanOrEqual(56); // and nothing else is.
  expect(bottom).toBeGreaterThanOrEqual(568);
});

test('never breaks a choice in the middle of a word', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page);
  await page.getByRole('button', { name: 'Settings' }).click();
  for (const label of await page.locator('.choice > span:last-child').all()) {
    const lines = await label.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getClientRects().length;
    });
    expect(lines).toBe(1);
  }
});

test('matches the browser’s own bars to the theme', async ({ page }) => {
  await open(page);
  const colour = page.locator('meta[name="theme-color"]');
  await expect(colour).toHaveAttribute('content', '#0c3a46');
  await page.getByRole('button', { name: 'Settings' }).click();
  await page.getByRole('radio', { name: 'Copper' }).check();
  await expect(colour).toHaveAttribute('content', '#552512');
  await page.reload();
  await expect(colour).toHaveAttribute('content', '#552512');
});

test('never hides what has focus behind the header or footer', async ({ page, browserName }) => {
  // Safari only tabs to links when its user asks it to.
  const key = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.setViewportSize({ width: 390, height: 700 });
  await open(page);
  const count = await page.locator('a:visible, button:visible').count();
  // Down the page, then back up it, where the header's first row has scrolled away.
  const presses = [...Array(count).fill(key), ...Array(count - 1).fill(`Shift+${key}`)];
  for (const press of presses) {
    await page.keyboard.press(press);
    const hidden = await page.evaluate(() => {
      const element = document.activeElement!;
      const { left, top, width, height } = element.getBoundingClientRect();
      const front = document.elementFromPoint(left + width / 2, top + height / 2);
      return front && element.contains(front) ? '' : element.outerHTML;
    });
    expect(hidden).toBe('');
  }
});

test('copes with the text spacing that WCAG 1.4.12 asks for', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page);
  await page.addStyleTag({
    content: `* { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
      p { margin-bottom: 2em !important; }`,
  });
  expect(await overflow(page)).toBe(0);
});

test('plays the design demo, and stops it when asked', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  const depth = page.locator('.cad .ss-field__chars');
  await expect(depth).toHaveText('3.30');
  await expect(depth).toHaveText('2.85', { timeout: 10_000 });
  await expect(page.locator('.cad .ss-badge')).toHaveText(/Pass/);

  await page.getByRole('button', { name: 'Pause demo' }).click();
  await expect(depth).toHaveText('2.85');
  await expect(page.locator('.cad .ss-stage')).toHaveAttribute('data-still', 'true');
  await page.getByRole('button', { name: 'Play demo' }).click();
  await expect(depth).toHaveText('3.30');
});

test('shows the whole seal check while the demo plays on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page);
  const label = page.locator('.cad .ss-roll__mid');
  await expect(label).toHaveText('Too low');
  const cut = await label.evaluate((space) => {
    const words = space.querySelector('[data-live]')!;
    return words.getBoundingClientRect().width - space.getBoundingClientRect().width;
  });
  expect(cut).toBeLessThanOrEqual(0.5);
});

test('keeps the design demo still for people who ask for reduced motion', async ({ page }) => {
  await open(page);
  await expect(page.locator('.cad .ss-field__chars')).toHaveText('2.85');
  await expect(page.getByRole('button', { name: 'Pause demo' })).toBeHidden();
});
