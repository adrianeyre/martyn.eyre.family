/** The slanted lines that mark cut metal on a sectional drawing. `step` is the gap between them. */
export function Hatch({ id, step = 7, flip }: { id: string; step?: number; flip?: boolean }) {
  return (
    <pattern
      id={id}
      width={step}
      height={step}
      patternUnits="userSpaceOnUse"
      patternTransform={flip ? 'scale(-1 1)' : undefined}
    >
      <rect width={step} height={step} className="metal" />
      <path
        d={`M${-step / 2} ${step / 2}L${step / 2} ${-step / 2}M0 ${step}L${step} 0M${step / 2} ${step * 1.5}L${step * 1.5} ${step / 2}`}
        className="hatch"
      />
    </pattern>
  );
}
