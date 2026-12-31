# Getting started

[Back to the README](../README.md)

## What you need

- **Node.js**, the version in [`.nvmrc`](../.nvmrc). With [nvm](https://github.com/nvm-sh/nvm), run
  `nvm install` in this folder.
- **pnpm**, the version in `packageManager` in [`package.json`](../package.json). An installed pnpm
  switches to it by itself. To install pnpm, see [pnpm.io](https://pnpm.io/installation).

## Set up

```sh
git clone https://github.com/adrianeyre/martyn.eyre.family.git
cd martyn.eyre.family
pnpm install
pnpm exec playwright install   # browsers, only needed for the tests, icons and screenshots
```

## Run

```sh
pnpm run dev
```

The site is at <http://localhost:5923> and reloads as you edit. To see exactly what will be
published, build it and serve the result at <http://localhost:4923>:

```sh
pnpm run build
pnpm run preview
```

Neither port is Vite's default, so the site can run beside other projects. They are set in
[`vite.config.ts`](../vite.config.ts), and the server stops with an error if one is taken.

## Commands

| Command                | What it does                                                 |
| ---------------------- | ------------------------------------------------------------ |
| `pnpm run dev`         | Runs the site while you edit                                 |
| `pnpm run build`       | Builds the site into `dist/`                                 |
| `pnpm run preview`     | Serves `dist/`                                               |
| `pnpm run check`       | Everything that CI checks                                    |
| `pnpm run format`      | Formats every file                                           |
| `pnpm run lint`        | Checks the code, the styles and the built HTML, side by side |
| `pnpm run typecheck`   | Checks the types                                             |
| `pnpm run test`        | Runs the browser tests                                       |
| `pnpm run icons`       | Redraws the icons and the sharing picture                    |
| `pnpm run screenshots` | Retakes the pictures in `docs/images/`                       |

## Where things are

| Path                 | What is there                                                      |
| -------------------- | ------------------------------------------------------------------ |
| `src/site/`          | The page. Turned into plain HTML when the site is built            |
| `src/client/main.ts` | The small script every visitor runs: settings, dialogs, the footer |
| `src/illustrations/` | The drawings. Loaded after the page is ready                       |
| `src/stageshow/`     | The parts of the Stageshow kit that the drawings use               |
| `src/styles/`        | The styles and themes                                              |
| `public/`            | Icons, the sharing picture and the web manifest                    |
| `scripts/`           | Makes the icons and screenshots                                    |
| `tests/`             | Browser tests                                                      |
| `vite.config.ts`     | The build, including the step that puts the page into `index.html` |
