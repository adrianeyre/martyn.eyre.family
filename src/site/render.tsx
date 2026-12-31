import { renderToStaticMarkup } from 'react-dom/server';
import { education, employer, person, roles, site, skills } from './content.ts';
import { Page, type PageProps } from './Page.tsx';

const id = (name: string) => `${site.url}#${name}`;

/** What search engines are told about Martyn, as schema.org linked data. */
function linkedData() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': id('website'),
        url: site.url,
        name: person.name,
        description: site.description,
        inLanguage: 'en-GB',
      },
      {
        '@type': 'ProfilePage',
        '@id': id('page'),
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: 'en-GB',
        isPartOf: { '@id': id('website') },
        primaryImageOfPage: `${site.url}share.png`,
        mainEntity: { '@id': id('person') },
      },
      {
        '@type': 'Person',
        '@id': id('person'),
        name: person.name,
        givenName: 'Martyn',
        familyName: 'Eyre',
        url: site.url,
        image: `${site.url}share.png`,
        jobTitle: person.role,
        description: site.description,
        sameAs: [person.linkedIn],
        homeLocation: { '@type': 'Place', name: `${person.area}, England` },
        worksFor: {
          '@type': 'Organization',
          name: employer.name,
          address: { '@type': 'PostalAddress', addressLocality: 'Mansfield', addressCountry: 'GB' },
        },
        hasOccupation: {
          '@type': 'Occupation',
          name: roles[0].title,
          skills: skills.map(({ name }) => name).join(', '),
        },
        alumniOf: [...new Set(education.map(({ place }) => place))].map((name) => ({
          '@type': 'CollegeOrUniversity',
          name,
        })),
        hasCredential: education.map(({ award, place }) => ({
          '@type': 'EducationalOccupationalCredential',
          name: award,
          recognizedBy: { '@type': 'CollegeOrUniversity', name: place },
        })),
        knowsAbout: [
          'Subsea connectors',
          'Mechanical design',
          'SolidWorks',
          'AutoCAD',
          'Design for manufacturing',
          'Finite element analysis',
          'Tolerance analysis',
          'Polymer technology',
          'Mould tool design',
        ],
      },
    ],
  };
}

/** The parts that vite.config.ts puts into index.html. */
export function render(props: PageProps) {
  return {
    site,
    body: renderToStaticMarkup(<Page {...props} />),
    // Escaped, so that no text in it can close the script element.
    linkedData: JSON.stringify(linkedData()).replaceAll('<', String.raw`\u003c`),
  };
}
