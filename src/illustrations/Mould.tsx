import { useId } from 'react';
import { Stage } from '../stageshow/stage.tsx';
import { Window } from '../stageshow/window.tsx';
import { Hatch } from './Hatch.tsx';
import { look, still } from './look.ts';
import { Tools } from './Tools.tsx';
import type { Theme } from './state.ts';
import './mould.css';

// An overmoulding tool in cross-section. A cable ends in a connector, and the two halves of the
// tool close around the joint. The space between them is what the polymer fills.

/** The upper edge of the cavity: thick over the connector, tapering down to the cable. */
const CAVITY = 'M60-14L92-17C140-22 158-46 204-48H268V-34';

export function Mould({ theme }: { theme: Theme }) {
  const id = useId();
  return (
    <Stage {...still} className="still mould" theme={theme} tokens={look}>
      {(_scene, _rect, layout) => (
        <Window title="Overmould tool" toolbar={<Tools />}>
          <svg
            viewBox={layout === 'compact' ? '62 -120 300 262' : '-6 -122 402 262'}
            className="mould-tool"
          >
            <defs>
              <Hatch id={`${id}-top`} step={9} />
              <Hatch id={`${id}-bottom`} step={9} flip />
            </defs>
            <g className="outline">
              <path
                d={`${CAVITY}H330V-96H188V-54L180-46H172L164-54V-96H30V-14Z`}
                fill={`url(#${id}-top)`}
              />
              <path
                d="M30 14H60L92 17C140 22 158 46 204 48H268V34H330V96H30Z"
                fill={`url(#${id}-bottom)`}
              />
              <path d={`${CAVITY}V34V48H204C158 46 140 22 92 17L60 14Z`} className="polymer" />
              <path d="M168-108H184L180-46H172Z" className="polymer" />
              <rect x="-20" y="-14" width="200" height="28" className="jacket" />
              {[-7, 0, 7].map((y) => (
                <path key={y} d={`M180 ${y}H236`} className="wire" />
              ))}
              <path d="M228-34H346V-24H356V24H346V34H228Z" fill={`url(#${id}-top)`} />
              <rect x="236" y="-20" width="112" height="40" className="insert" />
              {[-11, 0, 11].map((y) => (
                <rect key={y} x="236" y={y - 2.5} width="136" height="5" className="contact" />
              ))}
            </g>
            <text x="194" y="-102">
              Polymer
            </text>
            <rect x="72" y="-82" width="72" height="22" rx="5" className="plate" />
            <text x="81" y="-66.500">
              Top half
            </text>
            <rect x="72" y="62" width="98" height="22" rx="5" className="plate" />
            <text x="81" y="77.500">
              Bottom half
            </text>
          </svg>
        </Window>
      )}
    </Stage>
  );
}
