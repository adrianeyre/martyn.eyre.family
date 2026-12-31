import { useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

const root = document.documentElement;
const prefersDark = matchMedia('(prefers-color-scheme: dark)');

/** Whether the page is light or dark: the mode chosen in Settings, or else the device's. */
export function useTheme(): Theme {
  return useSyncExternalStore(
    (changed) => {
      const observer = new MutationObserver(changed);
      observer.observe(root, { attributeFilter: ['data-mode'] });
      prefersDark.addEventListener('change', changed);
      return () => {
        observer.disconnect();
        prefersDark.removeEventListener('change', changed);
      };
    },
    () => {
      const { mode } = root.dataset;
      if (mode === 'light' || mode === 'dark') return mode;
      return prefersDark.matches ? 'dark' : 'light';
    },
  );
}

let playing = true;
const listeners = new Set<() => void>();

export function setPlaying(next: boolean) {
  playing = next;
  for (const changed of listeners) changed();
}

/** Whether the demo should be moving, which the button beside it controls. */
export function usePlaying() {
  return useSyncExternalStore(
    (changed) => {
      listeners.add(changed);
      return () => listeners.delete(changed);
    },
    () => playing,
  );
}
