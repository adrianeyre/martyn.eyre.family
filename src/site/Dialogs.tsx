import { site } from './content.ts';
import { Dialog, NewTab } from './Dialog.tsx';

const issues = `${site.repository}/issues`;

const modes = [
  ['system', 'System'],
  ['light', 'Light'],
  ['dark', 'Dark'],
];
const themes = [
  ['subsea', 'Subsea'],
  ['olive', 'Olive'],
  ['copper', 'Copper'],
];

function Settings() {
  return (
    <Dialog id="settings" title="Settings" small>
      <div id="settings-form">
        <fieldset>
          <legend>Mode</legend>
          <div className="choices">
            {modes.map(([value, label], i) => (
              <label className="choice" key={value}>
                <input type="radio" name="mode" value={value} defaultChecked={i === 0} />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <p className="hint">System matches your device.</p>
        </fieldset>
        <fieldset>
          <legend>Colour theme</legend>
          <div className="choices">
            {themes.map(([value, label], i) => (
              <label className="choice" key={value}>
                <input type="radio" name="theme" value={value} defaultChecked={i === 0} />
                <span className="swatch" data-swatch={value} />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <p className="hint">Your choices are saved in this browser.</p>
    </Dialog>
  );
}

function Privacy() {
  return (
    <Dialog id="privacy" title="Privacy Policy">
      <p className="updated">Last updated: December 2026</p>
      <h3>In short</h3>
      <p>
        This website has no accounts, forms, analytics, tracking or advertising. It does not collect
        any information about you.
      </p>
      <h3>Hosting</h3>
      <p>
        The site is hosted by GitHub Pages. Like any web host, GitHub receives your IP address and
        browser details when you visit, and it may log them to keep its service secure. See the{' '}
        <NewTab href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          GitHub privacy statement
        </NewTab>
        .
      </p>
      <h3>Your settings</h3>
      <p>
        The mode and colour theme you choose are saved in your own browser. They are never sent
        anywhere.
      </p>
      <h3>Links to other websites</h3>
      <p>This site links to LinkedIn and GitHub. Each has its own privacy policy.</p>
      <h3>Questions</h3>
      <p>
        Please <NewTab href={issues}>open an issue on GitHub</NewTab>. Issues are public, so leave
        out anything private.
      </p>
    </Dialog>
  );
}

function Terms() {
  return (
    <Dialog id="terms" title="Terms and Conditions">
      <p className="updated">Last updated: December 2026</p>
      <h3>Using this website</h3>
      <p>
        This is the personal portfolio of Martyn Eyre. You are welcome to read it and link to it. By
        using it, you agree to these terms.
      </p>
      <h3>The illustrations</h3>
      <p>
        The pictures of design software, drawings, analysis results and machine programs are
        illustrations. They do not show real products, customers or employer data, and must not be
        used for engineering work.
      </p>
      <h3>What you may copy</h3>
      <p>Please ask before you reuse the words or pictures.</p>
      <h3>Names and trade marks</h3>
      <p>
        Company and product names belong to their owners. This site is not run or endorsed by any of
        them.
      </p>
      <h3>No warranty</h3>
      <p>
        The site is provided as it is, with no promise that it will always be available or free from
        mistakes. Nothing here limits any right you have by law.
      </p>
      <h3>Changes</h3>
      <p>These terms may be updated. The date above says when they last changed.</p>
    </Dialog>
  );
}

function Cookies() {
  return (
    <Dialog id="cookies" title="Cookie Policy">
      <p className="updated">Last updated: December 2026</p>
      <h3>No cookies</h3>
      <p>
        This website does not set any cookies. If you change a setting, it is remembered in your
        browser’s local storage. That is only used to show the site the way you asked, so it does
        not need your consent.
      </p>
      <h3>What is stored</h3>
      <table>
        <caption>Browser storage this website uses</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Purpose</th>
            <th scope="col">How long</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">
              <code>martyn-eyre:mode</code>
            </th>
            <td>Light or dark mode</td>
            <td>Until you choose System or clear this site’s data</td>
          </tr>
          <tr>
            <th scope="row">
              <code>martyn-eyre:theme</code>
            </th>
            <td>Colour theme</td>
            <td>Until you choose Subsea or clear this site’s data</td>
          </tr>
        </tbody>
      </table>
      <h3>Removing it</h3>
      <p>Clear this site’s data in your browser, and every setting goes back to its default.</p>
    </Dialog>
  );
}

function Accessibility() {
  return (
    <Dialog id="accessibility" title="Accessibility">
      <p className="updated">Last reviewed: December 2026</p>
      <p>
        This website is built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level
        AA.
      </p>
      <h3>What has been done</h3>
      <ul>
        <li>
          <strong>Keyboard:</strong> everything works with a keyboard alone, with a clear focus
          outline. Escape closes any window that opens over the page.
        </li>
        <li>
          <strong>Screen readers:</strong> the page has one main heading, labelled landmarks and
          named controls. Each illustration has a text description.
        </li>
        <li>
          <strong>Contrast:</strong> text has a contrast of at least 4.5:1, and controls and focus
          outlines at least 3:1, in every theme and mode.
        </li>
        <li>
          <strong>Zoom and small screens:</strong> the page fits a screen 320 pixels wide without
          scrolling sideways, and copes with larger text and spacing.
        </li>
        <li>
          <strong>Target size:</strong> every control is at least 24 by 24 pixels.
        </li>
        <li>
          <strong>Motion:</strong> the design demo at the top of the page has a pause button, and
          does not play if your device asks for reduced motion.
        </li>
      </ul>
      <h3>How it is checked</h3>
      <p>
        Automated tests check the page and each of its windows with the axe accessibility engine in
        Chromium, Firefox and WebKit whenever the site changes. It has not been audited by an
        outside organisation.
      </p>
      <h3>Feedback</h3>
      <p>
        If something is hard to use, please <NewTab href={issues}>open an issue on GitHub</NewTab>.
        Say what you were trying to do, and which browser and assistive technology you use.
      </p>
    </Dialog>
  );
}

/** Every window that the footer and the settings button open. */
export function Dialogs({ changelog }: { changelog: string }) {
  return (
    <>
      <Settings />
      <Dialog id="changelog" title="Changelog">
        {/* Our own CHANGELOG.md, turned into HTML when the site is built. */}
        {/* oxlint-disable-next-line react/no-danger */}
        <div dangerouslySetInnerHTML={{ __html: changelog }} />
      </Dialog>
      <Privacy />
      <Terms />
      <Cookies />
      <Accessibility />
    </>
  );
}
