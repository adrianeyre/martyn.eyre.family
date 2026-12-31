import type { ReactNode } from 'react';
import { FIGURES, type FigureName } from '../illustrations/figures.ts';
import { education, employer, person, roles, site, skills } from './content.ts';
import { monthYear, months } from './dates.ts';
import { NewTab } from './Dialog.tsx';
import { Dialogs } from './Dialogs.tsx';

export interface PageProps {
  version: string;
  changelog: string;
  /** The month the site was built, such as "2026-12", which is where the current role ends for now. */
  now: string;
}

/**
 * The place an illustration is drawn in. Its size is reserved in CSS, so nothing moves when the
 * drawing arrives, and its description is here for anyone who cannot see it.
 */
function Figure({ name }: { name: FigureName }) {
  return (
    <div className="figure" data-figure={name} role="img" aria-label={FIGURES[name].description} />
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <use href="#mark" />
        </svg>
        Martyn Eyre
      </a>
      <nav aria-label="Main">
        <ul>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#career">Career</a>
          </li>
          <li>
            <a href="#education">Education</a>
          </li>
        </ul>
      </nav>
      <button
        className="icon-button settings-button"
        type="button"
        command="show-modal"
        commandfor="settings"
        aria-haspopup="dialog"
        aria-label="Settings"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="3.25" />
          <path d="M10.05 4.96L10.33 2.24L13.67 2.24L13.95 4.96L15.60 5.65L17.72 3.92L20.08 6.28L18.35 8.40L19.04 10.05L21.76 10.33L21.76 13.67L19.04 13.95L18.35 15.60L20.08 17.72L17.72 20.08L15.60 18.35L13.95 19.04L13.67 21.76L10.33 21.76L10.05 19.04L8.40 18.35L6.28 20.08L3.92 17.72L5.65 15.60L4.96 13.95L2.24 13.67L2.24 10.33L4.96 10.05L5.65 8.40L3.92 6.28L6.28 3.92L8.40 5.65Z" />
        </svg>
      </button>
    </header>
  );
}

/** The four roles to scale, drawn like the dimensions on an engineering drawing. */
function CareerBar({ now }: { now: string }) {
  const oldestFirst = roles.toReversed();
  return (
    <ol className="career-bar">
      {oldestFirst.map(({ title, from, to }) => (
        <li key={title} style={{ flexGrow: months(to ?? now) - months(from) }}>
          <span className="career-bar-year">{from.slice(0, 4)}</span>
          <span className="career-bar-line" />
          <span className="career-bar-title">{title}</span>
        </li>
      ))}
    </ol>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className={`section section-${id}`} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  );
}

function Main({ now }: { now: string }) {
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              Martyn Eyre <span>{person.role}</span>
            </h1>
            <p className="hero-intro">{person.intro}</p>
            <NewTab className="button button-hero" href={person.linkedIn}>
              Connect on LinkedIn
            </NewTab>
          </div>
          <div className="hero-demo">
            <Figure name="design" />
            <button className="demo-toggle" type="button" id="demo-toggle" hidden>
              Pause demo
            </button>
          </div>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="prose">
          {person.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <dl className="skills">
          {skills.map(({ name, detail }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="career" title={`At ${employer.name} since ${roles.at(-1)!.from.slice(0, 4)}`}>
        <p className="section-intro">
          I started as an apprentice on the CNC machines in {employer.place}, and have worked
          through drawing, materials and tooling to leading designs.
        </p>
        <CareerBar now={now} />
        <div className="roles">
          {roles.map(({ title, from, to, points, picture }) => (
            <article className="role" key={title}>
              <div className="role-text">
                <h3>{title}</h3>
                <p className="dates">
                  <time dateTime={from}>{monthYear(from)}</time> to{' '}
                  {to ? <time dateTime={to}>{monthYear(to)}</time> : 'now'}
                </p>
                <ul>
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <Figure name={picture} />
            </article>
          ))}
        </div>
      </Section>

      <Section id="education" title="Education">
        <p className="section-intro">I gained all four while working at {employer.name}.</p>
        <ul className="education">
          {education.map(({ award, place, from, to }) => (
            <li key={award}>
              <h3>{award}</h3>
              <p>{place}</p>
              <p className="dates">
                <time dateTime={from}>{from.slice(0, 4)}</time> to{' '}
                <time dateTime={to}>{to.slice(0, 4)}</time>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <p>LinkedIn is the best place to reach me.</p>
        <NewTab className="button button-hero" href={person.linkedIn}>
          Message me on LinkedIn
        </NewTab>
      </section>
    </main>
  );
}

const policies = [
  ['privacy', 'Privacy Policy'],
  ['terms', 'Terms and Conditions'],
  ['cookies', 'Cookie Policy'],
  ['accessibility', 'Accessibility'],
];

function Footer({ version }: { version: string }) {
  return (
    <footer className="site-footer">
      <nav aria-label="About this website">
        <ul>
          <li>
            <NewTab href={site.repository}>
              <svg className="github" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.46.11-3.05 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.18 3.2-1.18.63 1.59.23 2.76.11 3.05.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.41-5.26 5.69.42.36.8 1.08.8 2.18v3.23c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
              </svg>
              Website design
            </NewTab>
          </li>
          <li>
            <button
              type="button"
              command="show-modal"
              commandfor="changelog"
              aria-haspopup="dialog"
            >
              Version: {version} <span className="visually-hidden">(changelog)</span>
            </button>
          </li>
          {policies.map(([id, label]) => (
            <li key={id}>
              <button type="button" command="show-modal" commandfor={id} aria-haspopup="dialog">
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}

export function Page({ version, changelog, now }: PageProps) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to main content
      </a>
      <Header />
      <Main now={now} />
      <Footer version={version} />
      <Dialogs changelog={changelog} />
    </>
  );
}
