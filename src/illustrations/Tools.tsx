import { Move, Rotate3d, Ruler } from 'lucide-react';

const icon = { size: 14, strokeWidth: 1.6 };

/** The buttons at the right of a window's title bar. */
export function Tools() {
  return (
    <span className="tools">
      <Move {...icon} />
      <Rotate3d {...icon} />
      <Ruler {...icon} />
    </span>
  );
}
