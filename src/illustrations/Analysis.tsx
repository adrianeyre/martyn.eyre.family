import { Badge } from '../stageshow/controls/Badge.tsx';
import { Stage } from '../stageshow/stage.tsx';
import { Window } from '../stageshow/window.tsx';
import { look, still } from './look.ts';
import type { Theme } from './state.ts';
import './analysis.css';

// A finite element analysis of a connector shell: a mesh coloured by stress, which peaks at the
// inner corner of the flange, where a real one would.

const COLOURS = ['#2c5fb8', '#2f9fc4', '#4dbb7a', '#d8cf45', '#ee9a35', '#d9412f'];

/** The corner between the flange and the nose, where the stress gathers. */
const CORNER = { x: 196, y: 92 };

/** The shell's outline, as the height of its top and bottom edge at each x. */
const edges = (x: number) => ({ top: x < 132 ? 66 : x < CORNER.x ? 24 : 92, bottom: 156 });

function mesh() {
  const cells: { points: string; colour: string }[] = [];
  const columns = [20, 48, 76, 104, 132, 148, 164, 180, 196, 214, 234, 258, 286, 314, 342];
  const rows = 6;
  for (const [i, left] of columns.slice(0, -1).entries()) {
    const right = columns[i + 1];
    const { top, bottom } = edges(left);
    const step = (bottom - top) / rows;
    for (let row = 0; row < rows; row++) {
      const y = top + row * step;
      const corners = [
        [left, y],
        [right, y],
        [right, y + step],
        [left, y + step],
      ];
      // Two triangles to a cell, as a mesher would make them.
      for (const [a, b, c] of [
        [0, 1, 2],
        [0, 2, 3],
      ]) {
        const points = [corners[a], corners[b], corners[c]];
        const x = points.reduce((sum, [px]) => sum + px, 0) / 3;
        const cy = points.reduce((sum, [, py]) => sum + py, 0) / 3;
        const distance = Math.hypot((x - CORNER.x) / 1.35, cy - CORNER.y);
        const level = Math.max(0, Math.min(5, Math.floor(6.4 - distance / 15)));
        cells.push({ points: points.map((p) => p.join(',')).join(' '), colour: COLOURS[level] });
      }
    }
  }
  return cells;
}

const cells = mesh();

export function Analysis({ theme }: { theme: Theme }) {
  return (
    <Stage {...still} className="still fea" theme={theme} tokens={look}>
      {(_scene, _rect, layout) => (
        <Window title="Stress analysis" toolbar={<Badge tone="success">Within limit</Badge>}>
          <svg
            viewBox={layout === 'compact' ? '88 6 262 226' : '-4 6 370 226'}
            className="fea-plot"
          >
            <g className="fea-mesh">
              {cells.map(({ points, colour }) => (
                <polygon key={points} points={points} fill={colour} />
              ))}
            </g>
            <path d="M206 82L236 48H250" className="fea-leader" />
            <text x="256" y="52.500">
              Peak stress
            </text>
          </svg>
          <div className="fea-legend">
            <span>Low</span>
            {COLOURS.map((colour) => (
              <i key={colour} style={{ background: colour }} />
            ))}
            <span>High</span>
          </div>
        </Window>
      )}
    </Stage>
  );
}
