// Takes the screenshots in docs/images/. Run `pnpm run build && pnpm run preview` in one terminal,
// then `pnpm run screenshots` in another.

import { chromium } from '@playwright/test';
import sharp from 'sharp';

interface Shot {
  name: string;
  width?: number;
  height?: number;
  mode?: 'light' | 'dark';
  theme?: 'subsea' | 'olive' | 'copper';
  /** A heading to scroll to. */
  section?: string;
  /** A button to press. */
  press?: string;
}

const phone = { width: 390, height: 844 };
const shots: Shot[] = [
  { name: 'home' },
  { name: 'home-dark', mode: 'dark' },
  { name: 'career', section: 'career' },
  { name: 'olive', theme: 'olive' },
  { name: 'copper', theme: 'copper', mode: 'dark' },
  { name: 'settings', press: 'Settings' },
  { name: 'changelog', press: 'Version' },
  { name: 'phone', ...phone },
  { name: 'phone-dark', ...phone, mode: 'dark', section: 'career' },
];

const browser = await chromium.launch();
await Promise.all(
  shots.map(async ({ name, width = 1440, height = 900, mode = 'light', theme, section, press }) => {
    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 2,
      colorScheme: mode,
      // Shows the demo's finished picture, and scrolls at once.
      reducedMotion: 'reduce',
    });
    await page.goto('http://localhost:4923/');
    if (theme)
      await page.evaluate((value) => (document.documentElement.dataset.theme = value), theme);
    await page.locator('.ss-stage').nth(4).waitFor();
    await page.evaluate(() => document.fonts.ready);
    if (section) await page.locator(`#${section}`).evaluate((element) => element.scrollIntoView());
    if (press) await page.getByRole('button', { name: press }).click();
    await page.waitForTimeout(400);
    await sharp(await page.screenshot())
      .png({ palette: true, quality: 90 })
      .toFile(`docs/images/${name}.png`);
    await page.close();
  }),
);
await browser.close();
