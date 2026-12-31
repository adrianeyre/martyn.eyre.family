import { Stage } from '../stageshow/stage.tsx';
import { Window } from '../stageshow/window.tsx';
import { look, still } from './look.ts';
import { Tools } from './Tools.tsx';
import type { Theme } from './state.ts';
import './drawing.css';

// A drawing sheet showing the face of a round connector: its shell, keyway and contacts.

const contacts = [
  { x: 0, y: 0 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ring(22, i / 6)),
  ...Array.from({ length: 12 }, (_, i) => ring(44, (i + 0.5) / 12)),
];

function ring(radius: number, turn: number) {
  const angle = turn * 2 * Math.PI;
  return { x: radius * Math.sin(angle), y: -radius * Math.cos(angle) };
}

export function Drawing({ theme }: { theme: Theme }) {
  return (
    <Stage {...still} className="still sheet" theme={theme} tokens={look}>
      {(_scene, _rect, layout) => (
        <Window title="Front view" toolbar={<Tools />}>
          <svg
            viewBox={layout === 'compact' ? '-104 -104 278 208' : '-160 -104 386 208'}
            className="sheet-view"
          >
            <g className="outline">
              <circle r="84" />
              <circle r="76" />
              <circle r="62" className="insert" />
              <path d="M-7-76V-64H7V-76" className="sheet-key" />
              {contacts.map(({ x, y }) => (
                <circle key={`${x} ${y}`} cx={x} cy={y} r="5.500" className="contact" />
              ))}
            </g>
            <path d="M-98 0H98M0-98V98" className="axis" />
            <g className="dimension">
              <path d="M88-84H122M88 84H122M114-76V76M4-84H88M4 84H88" />
              <path d="M114-84l-3 9h6zM114 84l-3-9h6z" className="arrow" />
            </g>
            <text x="121" y="4.500">
              Ø 42.0
            </text>
          </svg>
        </Window>
      )}
    </Stage>
  );
}
