# Content and design

[Back to the README](../README.md)

## Words

Everything the site says about Martyn is in [`src/site/content.ts`](../src/site/content.ts): the
introduction, skills, roles, education and links. The page, the career bar, the page description and
the search engine data are all made from it, so a change there updates them all.

It came from Martyn's LinkedIn profile. LinkedIn blocks automated reading, so to update it, save the
profile as a PDF (**More → Save to PDF**) and copy the changes across by hand. The email address in
that PDF is left off the site on purpose, to keep it away from spammers.

The legal text and the settings are in [`src/site/Dialogs.tsx`](../src/site/Dialogs.tsx).

## Colours

Three themes, each with a light and a dark mode:

| Theme      | Named after                             |
| ---------- | --------------------------------------- |
| **Subsea** | The sea, and the default                |
| **Olive**  | The olive finish on military connectors |
| **Copper** | The metal of a contact                  |

They are the custom properties at the top of [`src/styles/site.css`](../src/styles/site.css). Each
colour gives its light and dark shade together, as `light-dark(light, dark)`. The tests check the
contrast of every combination, so run `pnpm run test` after changing one.

To add a theme, copy one of the `:root[data-theme='…']` blocks, add a `.swatch` colour, and add it to
`themes` in `Dialogs.tsx` and to the list in the tests.

## Type

One family, [Archivo](https://fonts.google.com/specimen/Archivo), served from this site. Headings use
its wider cut.

## Icons and the sharing picture

The mark is the face of a round connector: a shell, a key and seven contacts. It is drawn once, in
[`src/site/mark.svg`](../src/site/mark.svg). After changing it, run `pnpm run icons`, which makes:

| File                                 | Used by                                          |
| ------------------------------------ | ------------------------------------------------ |
| `favicon.svg`, `favicon.ico`         | Browser tabs, with a simpler mark for tiny sizes |
| `icon-96.png`                        | Google's results                                 |
| `apple-touch-icon.png`               | iPhone and iPad home screens                     |
| `icon-192.png`, `icon-512.png`       | Android, Windows and ChromeOS                    |
| `icon-maskable-192.png`, `…-512.png` | Android, which cuts icons to its own shape       |
| `share.png`                          | Links shared on LinkedIn, Slack, WhatsApp and X  |

## Screenshots

With `pnpm run preview` running, `pnpm run screenshots` retakes the pictures in `docs/images/`.
