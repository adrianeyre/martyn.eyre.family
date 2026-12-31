# Deployment

[Back to the README](../README.md)

The site is published to GitHub Pages by `deploy.yml` after every merge to `main`. It needs setting up
once, **before the first merge**.

1. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to
   **GitHub Actions**.
2. On the same page, set **Custom domain** to `martyn.eyre.family`.
3. At the DNS provider for `eyre.family` (Cloudflare), point `martyn` at GitHub with a `CNAME` record
   to `adrianeyre.github.io`. Leave its proxy off until GitHub has issued the certificate.
4. When GitHub offers it, tick **Enforce HTTPS**.

Then merge a pull request, or run **Release and deploy** by hand from the **Actions** tab.

## Changing the address

The address is `url` in [`src/site/content.ts`](../src/site/content.ts). The canonical link, sharing
tags, sitemap and structured data all use it. It must match the custom domain. The site expects to be
at the root of its domain, so it will not work at `adrianeyre.github.io/martyn.eyre.family`.

## If something goes wrong

To go back to an earlier version, revert the commit on `main`. That releases and publishes a new
version without it.
