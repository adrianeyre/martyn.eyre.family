# Testing

[Back to the README](../README.md)

```sh
pnpm run check   # everything that CI checks
pnpm run test    # only the browser tests
```

| Check                   | Tool                                                                                  |
| ----------------------- | ------------------------------------------------------------------------------------- |
| `pnpm run format:check` | [Prettier](https://prettier.io)                                                       |
| `pnpm run lint:code`    | [Oxlint](https://oxc.rs)                                                              |
| `pnpm run lint:css`     | [Stylelint](https://stylelint.io)                                                     |
| `pnpm run lint:html`    | [HTML-validate](https://html-validate.org), on the built page                         |
| `pnpm run typecheck`    | TypeScript                                                                            |
| `pnpm run test`         | [Playwright](https://playwright.dev) and [axe](https://github.com/dequelabs/axe-core) |

The browser tests are in [`tests/site.spec.ts`](../tests/site.spec.ts) and run in Chromium, Firefox
and WebKit. They build the site and serve it at port 4923, or use a server that is already there. If
you leave `pnpm run preview` running, run `pnpm run build` first so that they test your changes.

```sh
pnpm run test --project=chromium      # one browser
pnpm run test -g 'opens and closes'   # tests by name
pnpm run test --ui                    # watch them run
```

## If Firefox will not start

On some versions of macOS, Playwright's Firefox stops with `Could not find profile folder`. Use the
one in Playwright's container instead, with Docker running and `pnpm run preview` in another
terminal:

```sh
docker run -d --rm --init --name playwright -p 127.0.0.1:3923:3000 --ipc=host \
  mcr.microsoft.com/playwright:v1.66.1-noble \
  npx -y playwright@1.66.1 run-server --port 3000 --host 0.0.0.0

PW_TEST_CONNECT_WS_ENDPOINT=ws://127.0.0.1:3923/ PW_TEST_CONNECT_EXPOSE_NETWORK='<loopback>' \
  pnpm run test --project=firefox

docker stop playwright
```

The two version numbers must match `@playwright/test` in `package.json`.
