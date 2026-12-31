const root = document.documentElement;
const settings = document.querySelector<HTMLElement>('#settings-form')!;
const defaults = { mode: 'system', theme: 'subsea' };
type Setting = keyof typeof defaults;

/** Colours the browser's own bars to match the header, which phones show right beside it. */
function matchBrowser() {
  const colour = getComputedStyle(root).getPropertyValue('--deep').trim();
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = colour;
}

function save(setting: Setting, value: string) {
  const key = `martyn-eyre:${setting}`;
  const isDefault = value === defaults[setting];
  if (isDefault) delete root.dataset[setting];
  else root.dataset[setting] = value;
  matchBrowser();
  try {
    if (isDefault) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Storage is blocked, so the choice lasts until the page is closed.
  }
}

for (const setting of ['mode', 'theme'] as const) {
  const value = root.dataset[setting] ?? defaults[setting];
  const choice = settings.querySelector<HTMLInputElement>(
    `[name="${setting}"][value="${CSS.escape(value)}"]`,
  );
  if (choice) choice.checked = true;
}

// This script can run before the stylesheet that has the colours.
if (document.readyState === 'complete') matchBrowser();
else addEventListener('load', matchBrowser);

settings.addEventListener('change', ({ target }) => {
  const { name, value } = target as HTMLInputElement;
  save(name as Setting, value);
});

// Browsers from before 2026 do not open dialogs from HTML alone.
if (!('commandForElement' in HTMLButtonElement.prototype)) {
  document.addEventListener('click', ({ target }) => {
    const button = (target as Element).closest('button[commandfor]');
    const dialog =
      button && document.querySelector<HTMLDialogElement>(`#${button.getAttribute('commandfor')}`);
    if (!dialog) return;
    if (button.getAttribute('command') === 'show-modal') dialog.showModal();
    else dialog.close();
  });
}
if (!('closedBy' in HTMLDialogElement.prototype)) {
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', ({ target, clientX, clientY }) => {
      if (target !== dialog) return;
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      if (clientX < left || clientX > right || clientY < top || clientY > bottom) dialog.close();
    });
  }
}

// Where the footer sticks to the bottom its height depends on how it wraps, so it is measured. The page
// uses it to keep whatever has focus out from under the footer (WCAG 2.4.11).
const footer = document.querySelector<HTMLElement>('.site-footer')!;
new ResizeObserver(() => {
  const covers = getComputedStyle(footer).position === 'sticky' ? footer.offsetHeight : 0;
  root.style.setProperty('--footer-height', `${covers}px`);
}).observe(footer);

// The drawings need React, so they are fetched once the page itself is ready to use.
const draw = () => void import('../illustrations/mount.tsx').then(({ mount }) => mount());
if ('requestIdleCallback' in window) requestIdleCallback(draw, { timeout: 1500 });
else setTimeout(draw, 200);
