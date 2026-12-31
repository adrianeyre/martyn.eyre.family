import { Box, Cable, Circle, CircleDot, Cylinder, Layers, type LucideIcon } from 'lucide-react';
import { useId } from 'react';
import type { Act } from '../stageshow/act.ts';
import { Badge } from '../stageshow/controls/Badge.tsx';
import { Field } from '../stageshow/controls/Field.tsx';
import { Count } from '../stageshow/motion/Count.tsx';
import { Roll } from '../stageshow/motion/Roll.tsx';
import { Stage } from '../stageshow/stage.tsx';
import { Bar, Text, Window } from '../stageshow/window.tsx';
import { Hatch } from './Hatch.tsx';
import { look } from './look.ts';
import { Tools } from './Tools.tsx';
import { usePlaying, type Theme } from './state.ts';
import './design.css';

// A connector in CAD. The groove for its O-ring is too deep, so the ring is barely squeezed and
// would leak. The groove is made shallower, the ring is pressed tighter, and the seal check passes.
// Undoing it takes the loop back to the start.

/** The O-ring's thickness, and the groove's depth before and after, in millimetres. */
const RING = 3.53;
const TOO_DEEP = 3.3;
const RIGHT = 2.85;

/** How much of its thickness the ring loses, as a percentage. 15 to 30 seals a joint that is still. */
const squeeze = (depth: number) => (1 - depth / RING) * 100;

interface Scene {
  depth: number;
  typed: string;
  editing: boolean;
}

const initial: Scene = { depth: TOO_DEEP, typed: TOO_DEEP.toFixed(2), editing: false };
const poster: Scene = { depth: RIGHT, typed: RIGHT.toFixed(2), editing: false };

async function script(act: Act<Scene>) {
  await act.wait(1100);
  act.mark('edit');
  await act.click({ at: 'depth', x: 0.62, y: 0.6 });
  await act.set({ editing: true });
  await act.wait(450);
  await act.set({ typed: '' });
  await act.type('typed', RIGHT.toFixed(2), { interval: 130 });
  await act.wait(350);
  act.mark('squeeze');
  await act.key('enter');
  await act.set({ editing: false, depth: RIGHT });
  await act.wait(250);
  await act.move('rest');
  await act.wait(3600);
  act.mark('undo');
  await act.key('cmd+z');
  await act.set({ depth: TOO_DEEP, typed: TOO_DEEP.toFixed(2) });
  await act.wait(1500);
}

/** The whole connector, cut through its middle: the plug on the left, inside its socket. */
function Section({ id }: { id: string }) {
  const half = (
    <>
      <path d="M120-78H232V-88H246V-78H290V-30H215V-56H120Z" fill={`url(#${id}-socket)`} />
      <path d="M10-44H60V-70H112V-56H142V-43H162V-56H205V-30H10Z" fill={`url(#${id}-plug)`} />
      <path d="M15-44v5M20-44v5M25-44v5M30-44v5M35-44v5M40-44v5M45-44v5M50-44v5" />
      <ellipse cx="152" cy="-49.500" rx="7.500" ry="6.500" className="ring" />
    </>
  );
  return (
    <g className="outline">
      {half}
      <g transform="scale(1 -1)">{half}</g>
      <rect x="30" y="-30" width="175" height="60" className="insert" />
      <rect x="209" y="-30" width="71" height="60" className="insert" />
      {[-17, 0, 17].map((y) => (
        <g key={y} className="contact">
          <rect x="218" y={y - 5} width="78" height="10" rx="1" />
          <rect x="14" y={y - 3} width="226" height="6" rx="1" />
        </g>
      ))}
      <path d="M0 0H306" className="axis" />
    </g>
  );
}

const PER_MM = 22;

/** Detail A: the groove enlarged, drawn to scale from its depth. */
function Detail({ id, depth }: { id: string; depth: number }) {
  const floor = depth * PER_MM;
  const ring = RING * PER_MM;
  // Rubber keeps its volume, so what the ring loses in height it gains in width.
  const wider = ring / floor;
  return (
    <>
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle r="86" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-clip)`} className="outline">
        <circle r="86" className="gap" />
        <g transform="translate(0 -38)">
          <rect x="-100" y="-80" width="200" height="80" fill={`url(#${id}-socket)`} />
          <path d="M-100 0H-56V140H-100ZM56 0H100V140H56Z" fill={`url(#${id}-plug)`} />
          <g className="moves" style={{ transform: `translateY(${floor}px)` }}>
            <rect x="-56" y="0" width="112" height="90" fill={`url(#${id}-floor)`} />
            <path d="M-56 0H56" className="changed" />
          </g>
          <circle
            r={ring / 2}
            className="ring moves"
            style={{ transform: `translateY(${floor / 2}px) scale(${wider}, ${1 / wider})` }}
          />
        </g>
      </g>
      <circle r="86" className="lens" />
      <g transform="translate(0 -38)" className="dimension">
        <path d="M-60 0H-116" />
        <g className="moves" style={{ transform: `translateY(${floor}px)` }}>
          <path d="M-60 0H-116" />
          <path d="M-108 0l-3-8h6z" className="arrow" />
        </g>
        <path d="M-108 0l-3 8h6z" className="arrow" />
        <path d="M-108 0V100" className="moves" style={{ transform: `scaleY(${floor / 100})` }} />
      </g>
    </>
  );
}

const FEATURES: {
  icon: LucideIcon;
  name?: string;
  depth: number;
  selected?: boolean;
  bar?: number;
}[] = [
  { icon: Layers, name: 'Plug', depth: 0 },
  { icon: Cylinder, name: 'Shell', depth: 1 },
  { icon: Circle, name: 'O-ring groove', depth: 1, selected: true },
  { icon: Box, name: 'Insert', depth: 1 },
  { icon: CircleDot, name: 'Contacts', depth: 1 },
  { icon: Layers, name: 'Socket', depth: 0 },
  { icon: Cylinder, depth: 1, bar: 44 },
  { icon: Box, depth: 1, bar: 58 },
  { icon: CircleDot, depth: 1, bar: 40 },
  { icon: Layers, depth: 0, bar: 62 },
  { icon: Cable, depth: 1, bar: 48 },
  { icon: Box, depth: 1, bar: 36 },
  { icon: Cylinder, depth: 1, bar: 56 },
  { icon: Box, depth: 1, bar: 42 },
];

const icon = { size: 14, strokeWidth: 1.6 };

function Panel({ scene, compact }: { scene: Scene; compact: boolean }) {
  const passes = squeeze(scene.depth) >= 15;
  return (
    <aside className="cad-panel">
      <Text className="cad-panel-title">O-ring groove</Text>
      <Field
        label="Depth"
        value={scene.typed}
        focused={scene.editing}
        trailing={<span className="cad-unit">mm</span>}
        box={{ 'data-target': 'depth' }}
      />
      <div className="cad-facts">
        <div>
          <span>O-ring</span>
          <b>{RING} mm</b>
        </div>
        <div>
          <span>Squeeze</span>
          <Count
            className="cad-squeeze"
            value={squeeze(scene.depth)}
            format={(n) => `${n.toFixed(0)}%`}
          />
        </div>
        {!compact && (
          <div>
            <span>Target</span>
            <b>15–30%</b>
          </div>
        )}
        <div>
          <span>Seal check</span>
          <Badge tone={passes ? 'success' : 'warning'}>
            {/* Measured once, so it starts again when the size of the words changes. */}
            <Roll key={String(compact)}>{passes ? 'Pass' : 'Too low'}</Roll>
          </Badge>
        </div>
      </div>
      {!compact && (
        <div className="cad-more">
          <Bar w={64} h={6} tone={5} />
          <Bar w={118} h={6} tone={3} />
          <Bar w={92} h={6} tone={3} />
          <Bar w={106} h={6} tone={3} />
        </div>
      )}
    </aside>
  );
}

export function Design({ theme }: { theme: Theme }) {
  const id = useId();
  const playing = usePlaying();
  return (
    <Stage
      className="cad"
      width={760}
      height={500}
      compact={{ below: 560, width: 358, height: 362 }}
      fill
      initial={initial}
      poster={poster}
      script={playing ? script : undefined}
      cursor={{ at: 'rest' }}
      theme={theme}
      tokens={look}
    >
      {(scene, _rect, layout) => {
        const compact = layout === 'compact';
        const patterns = (
          <defs>
            <Hatch id={`${id}-plug`} step={9.9} />
            <Hatch id={`${id}-floor`} step={9.9} />
            <Hatch id={`${id}-socket`} step={9.9} flip />
          </defs>
        );
        return (
          <Window
            className="cad-window"
            title="Subsea connector"
            toolbar={compact ? undefined : <Tools />}
          >
            <div className="cad-body">
              {!compact && (
                <aside className="cad-tree">
                  {FEATURES.map(({ icon: Icon, name, depth, bar, selected }, i) => (
                    <div
                      key={name ?? i}
                      className="cad-feature"
                      data-selected={selected}
                      style={{ paddingLeft: 10 + depth * 14 }}
                    >
                      <Icon {...icon} />
                      {name ? <Text>{name}</Text> : <Bar w={bar ?? 48} h={6} tone={3} />}
                    </div>
                  ))}
                </aside>
              )}
              <div className="cad-canvas" data-crop>
                {compact ? (
                  <svg viewBox="0 0 326 176" width="326" height="176">
                    {patterns}
                    <g transform="translate(197 88) scale(0.9)">
                      <Detail id={id} depth={scene.depth} />
                    </g>
                  </svg>
                ) : (
                  <svg viewBox="0 0 340 430" width="340" height="430">
                    {patterns}
                    <g transform="translate(17 112)">
                      <Section id={id} />
                      <circle cx="152" cy="50" r="19" className="lens" />
                      <path d="M161 67L179 119" className="lens" />
                    </g>
                    <g transform="translate(216 312)">
                      <Detail id={id} depth={scene.depth} />
                    </g>
                  </svg>
                )}
                <span className="cad-dimension">
                  <Count value={scene.depth} format={(n) => n.toFixed(2)} />
                </span>
                <span className="cad-rest" data-target="rest" />
              </div>
              <Panel scene={scene} compact={compact} />
            </div>
          </Window>
        );
      }}
    </Stage>
  );
}
