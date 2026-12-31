/** Every illustration, with the description that stands in for it. Loaded without any drawing code. */
export const FIGURES = {
  design: {
    description:
      'Illustration of a connector being designed in CAD software. An O-ring groove is made shallower, from 3.30 to 2.85 millimetres, which squeezes the O-ring harder and turns the seal check from too low to pass.',
  },
  analysis: {
    description:
      'Illustration of a stress analysis of a connector shell. The highest stress is at the inner corner of the flange, and is within the limit.',
  },
  mould: {
    description:
      'Illustration of a mould tool in cross-section: two halves close around a cable and connector, leaving a cavity for the polymer.',
  },
  drawing: {
    description:
      'Illustration of a technical drawing of a round connector, showing the layout of its contacts, its diameter and its keyway.',
  },
  program: {
    description:
      'Illustration of a CNC lathe program for turning a connector shell, beside the shape it cuts.',
  },
} as const;

export type FigureName = keyof typeof FIGURES;
