/**
 * Everything the site says about Martyn, taken from the profile on LinkedIn. The page, the search engine
 * data and the career bar are all built from this file.
 */

export const site = {
  /** Where the site is published. Settings → Pages → Custom domain must match. */
  url: 'https://martyn.eyre.family/',
  repository: 'https://github.com/adrianeyre/martyn.eyre.family',
  title: 'Martyn Eyre | Design Engineer, Subsea Connectors',
  description:
    'Martyn Eyre is a design engineer near Nottingham, designing subsea, aerospace and military connectors at Glenair, from first concept to production.',
};

export const person = {
  name: 'Martyn Eyre',
  role: 'Design Engineer',
  area: 'Greater Nottingham',
  linkedIn: 'https://www.linkedin.com/in/martyn-eyre-385777b3',
  intro:
    'I design connectors for subsea, aerospace and military use, from a customer’s first concept to a product that can be made.',
  about: [
    'I’m a detail-oriented and creative design engineer with a strong foundation in mechanical systems, CAD modelling and product development. I specialise in turning concepts into manufacturable products, through rigorous design, prototyping and close work with other teams.',
    'My projects run from concept to production: shaping the customer’s first idea, designing the component parts and the full assembly, producing the technical drawings, then the mould tools and the final product testing.',
    'Whether I’m making a component easier to manufacture or solving a harder engineering problem, I take pride in designs that are functional, cost-effective and sustainable.',
  ],
};

export const skills = [
  {
    name: '3D CAD design',
    detail: 'SolidWorks and AutoCAD, with SOLIDWORKS certification.',
  },
  {
    name: 'Product development',
    detail: 'The whole lifecycle, from initial concept to production release.',
  },
  {
    name: 'Design for manufacturing',
    detail: 'Parts, mould tools, jigs and fixtures, designed around how they will be made.',
  },
  {
    name: 'Prototyping and testing',
    detail: 'Prototype tests and design reviews, and the changes that come out of them.',
  },
  {
    name: 'Materials and tolerances',
    detail: 'Material selection, tolerance analysis and finite element analysis (FEA).',
  },
  {
    name: 'Working across teams',
    detail: 'With customers, sales, manufacturing, quality and R&D.',
  },
];

export const employer = { name: 'Glenair', place: 'Mansfield, England' };

export type Picture = 'analysis' | 'mould' | 'drawing' | 'program';

export interface Role {
  title: string;
  /** Year and month. */
  from: string;
  /** Left out for the current role. */
  to?: string;
  points: string[];
  picture: Picture;
}

/** Newest first. */
export const roles: Role[] = [
  {
    title: 'Design Engineer',
    from: '2017-04',
    points: [
      'Lead mechanical design projects for subsea connectors used in sea exploration, from initial concept to production release and manufacture.',
      'Work with customers, through external sales colleagues, to select wire and connectors and produce wiring diagrams and technical drawings.',
      'Work with manufacturing, quality and R&D so that designs meet functional and regulatory requirements.',
      'Use FEA and tolerance analysis to validate each design.',
    ],
    picture: 'analysis',
  },
  {
    title: 'Polymer Adhesive Technologist',
    from: '2005-03',
    to: '2017-04',
    points: [
      'Selected materials for overmoulded cable connectors, extruded cable jackets and heat-shrinkable products for aviation and military use.',
      'Designed mould tools for rubber and thermoplastic connector assemblies, for hand press, injection and vacuum casting.',
      'Designed the jigs and fixtures used to manufacture cable assemblies for wiring systems.',
    ],
    picture: 'mould',
  },
  {
    title: 'Junior Design Engineer',
    from: '2002-04',
    to: '2005-03',
    points: [
      'Supported senior engineers with 3D models and technical drawings for complex assemblies.',
      'Contributed to the successful launch of military interconnect programmes.',
      'Took part in prototype testing and design reviews that led to several design improvements.',
    ],
    picture: 'drawing',
  },
  {
    title: 'Apprentice CNC Machinist',
    from: '1998-11',
    to: '2002-04',
    points: [
      'Programmed complex connectors, jigs and fixtures while completing a modern apprenticeship.',
    ],
    picture: 'program',
  },
];

export const education = [
  {
    award: 'BSc (Hons) Technology and Engineering Management',
    place: 'University of Leeds',
    from: '2007-09',
    to: '2009-07',
  },
  {
    award: 'Foundation degree in Polymer Technology',
    place: 'University of Staffordshire',
    from: '2005-09',
    to: '2007-07',
  },
  {
    award: 'Higher National Diploma in Mechanical Engineering',
    place: 'Vision West Nottinghamshire College',
    from: '2004-09',
    to: '2005-07',
  },
  {
    award: 'Higher National Certificate in Mechanical Engineering',
    place: 'Vision West Nottinghamshire College',
    from: '2002-09',
    to: '2004-07',
  },
];
