# Accessibility and SEO

[Back to the README](../README.md)

## Accessibility

The site is built to meet the [Web Content Accessibility Guidelines 2.2](https://www.w3.org/TR/WCAG22/)
at Level AA. The parts that are easy to break:

| Guideline                 | How it is met                                                                    |
| ------------------------- | -------------------------------------------------------------------------------- |
| 1.1.1 Non-text content    | Every picture has a description in `figures.ts`                                  |
| 1.4.3, 1.4.11 Contrast    | Checked in all six combinations of theme and mode                                |
| 1.4.10 Reflow             | No sideways scrolling at 320 pixels, or at 400% zoom                             |
| 1.4.12 Text spacing       | Nothing is cut off or overflows with wider spacing                               |
| 2.1.1, 2.1.2 Keyboard     | Native buttons, links and `<dialog>`; Escape closes, and focus returns           |
| 2.2.2 Pause, stop, hide   | The demo has a pause button                                                      |
| 2.4.1 Bypass blocks       | A skip link                                                                      |
| 2.4.11 Focus not obscured | Scrolling leaves room for the sticky header and footer, whose height is measured |
| 2.5.8 Target size         | Every control is at least 24 by 24 pixels, and 44 by 44 on phones                |

### On phones

Under 48rem wide:

- Only the row of links stays at the top. The name and the settings button scroll away, and come back
  if they are reached with the keyboard. The footer is at the end of the page.
- Words are at least 16 pixels, and at least 12 in the drawings, which are scaled to fit.
- Windows use nearly the whole screen, and their choices are one to a row.

Larger touch screens keep the wide layout, with controls 44 pixels tall. On very short screens, such
as a phone on its side, the header and footer stop being sticky, so they never fill the view.

The build supports iOS 15.4 and browsers of the same age (`build.target` in `vite.config.ts`). Write
width queries as `width <= 47.99rem`, not `width < 48rem`, which older iPhones do not understand once
it is built.

Automated tests find only some problems, and nobody outside the project has audited the site. Before
a large change, also try the page with a screen reader.

## SEO

- **The page is plain HTML.** The build renders all the text into `index.html`, so it can be read
  without running JavaScript.
- **Speed.** The text needs one stylesheet, one font and a script of about 2 kB. The drawing code
  loads afterwards.
- **Page data.** A title under 60 characters, a description under 160, a canonical address, and Open
  Graph and Twitter tags with a 1200 × 630 picture.
- **Structured data.** `src/site/render.tsx` describes a `ProfilePage` about a `Person`, with their
  job, employer, qualifications, skills and LinkedIn profile, in the form
  [Google asks for](https://developers.google.com/search/docs/appearance/structured-data/profile-page).
- **`robots.txt` and `sitemap.xml`** are written by the build.

Lighthouse, run on the built site on a development machine in December 2026, scored 100 for
performance, accessibility, best practices and SEO, on both mobile and desktop.

After the first release, add the site to
[Google Search Console](https://search.google.com/search-console) and
[Bing Webmaster Tools](https://www.bing.com/webmasters), and submit
`https://martyn.eyre.family/sitemap.xml`. A link to the site from Martyn's LinkedIn profile, and from
eyre.family, will do more for its ranking than anything on the page.
