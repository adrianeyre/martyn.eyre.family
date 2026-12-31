import { Code } from '../stageshow/code.tsx';
import { Stage } from '../stageshow/stage.tsx';
import { Window } from '../stageshow/window.tsx';
import { look, still } from './look.ts';
import { Tools } from './Tools.tsx';
import type { Theme } from './state.ts';
import './program.css';

// A lathe program that faces and turns the outside of a connector shell. Diameters are in X, so the
// 42 mm flange and 34 mm nose agree with the drawing sheet.
const PROGRAM = [
  'G21 G40 G99',
  'G50 S2500',
  'T0101',
  'G96 S180 M03',
  'G00 X46.0 Z2.0 M08',
  'G01 Z0 F0.25',
  'X-1.6 F0.15',
  'G00 X34.0 Z1.0',
  'G01 Z-24.0 F0.12',
  'X42.0',
  'Z-32.0',
  'G00 X100.0 Z50.0 M09',
  'M05',
  'M30',
];

export function Program({ theme }: { theme: Theme }) {
  return (
    <Stage {...still} className="still program" theme={theme} tokens={look}>
      {(_scene, _rect, layout) => (
        <Window title="Shell turning" toolbar={<Tools />}>
          <Code lines={PROGRAM} highlight={false} />
          {layout === 'wide' && (
            <svg viewBox="-10 -8 176 190" className="program-path">
              <g className="outline">
                <path d="M0 0H40V26H140V142H40V168H0Z" className="metal" />
                <path d="M-8 84H152" className="axis" />
              </g>
              {/* The way the tool goes: along the nose, then out and along the flange. */}
              <path d="M156 23H40V-3H-6" className="program-tool" />
            </svg>
          )}
        </Window>
      )}
    </Stage>
  );
}
