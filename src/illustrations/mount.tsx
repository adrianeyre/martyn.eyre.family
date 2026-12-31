import { createRoot } from 'react-dom/client';
import type { ReactNode } from 'react';
import { Analysis } from './Analysis.tsx';
import { Design } from './Design.tsx';
import { Drawing } from './Drawing.tsx';
import type { FigureName } from './figures.ts';
import { Mould } from './Mould.tsx';
import { Program } from './Program.tsx';
import { setPlaying, useTheme, type Theme } from './state.ts';

const figures: Record<FigureName, (props: { theme: Theme }) => ReactNode> = {
  design: Design,
  analysis: Analysis,
  mould: Mould,
  drawing: Drawing,
  program: Program,
};

function Figure({ name }: { name: FigureName }) {
  const Picture = figures[name];
  return <Picture theme={useTheme()} />;
}

/** The demo moves for more than five seconds, so there has to be a way to stop it (WCAG 2.2.2). */
function connectToggle(button: HTMLButtonElement) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => {
    button.hidden = still.matches;
  };
  update();
  still.addEventListener('change', update);
  button.addEventListener('click', () => {
    const playing = button.dataset.paused !== undefined;
    button.toggleAttribute('data-paused', !playing);
    button.textContent = playing ? 'Pause demo' : 'Play demo';
    setPlaying(playing);
  });
}

export function mount() {
  for (const host of document.querySelectorAll<HTMLElement>('[data-figure]')) {
    // The host has the description. What is drawn inside it is only a picture.
    const picture = document.createElement('div');
    picture.ariaHidden = 'true';
    picture.inert = true;
    host.append(picture);
    createRoot(picture).render(<Figure name={host.dataset.figure as FigureName} />);
  }
  connectToggle(document.querySelector<HTMLButtonElement>('#demo-toggle')!);
}
