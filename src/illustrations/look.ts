import type { LookTokens } from '../stageshow/stage.tsx';

/** The site's own type and accent, handed to Stageshow so every drawing follows the chosen theme. */
export const look: LookTokens = {
  '--ss-font': 'Archivo, system-ui, sans-serif',
  '--ss-accent': 'var(--accent)',
  '--ss-accent-2': 'var(--accent)',
  '--ss-accent-soft': 'color-mix(in srgb, var(--accent) 14%, transparent)',
  '--ss-accent-text': 'var(--accent)',
  '--ss-text-strong': 'var(--text)',
  '--ss-text': 'var(--muted)',
  '--ss-icon': 'var(--muted)',
  '--ss-well': 'color-mix(in srgb, var(--accent) 13%, var(--background))',
};

/** The size of the pictures beside each role, wide and on a phone. */
export const still = {
  width: 560,
  height: 340,
  fill: true,
  compact: { below: 500, width: 358, height: 280 },
};
