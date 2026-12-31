import { readFileSync } from 'node:fs';
import { marked } from 'marked';
import { defineConfig, runnerImport, type Plugin } from 'vite';

/** CHANGELOG.md as HTML, with its headings moved down to sit under the window's own title. */
function changelog(): string {
  const text = readFileSync('CHANGELOG.md', 'utf8').replace(/^# .*\n/, '');
  if (!text.trim()) return '<p>Nothing has been released yet.</p>';
  return marked
    .parse(text, { async: false })
    .replace(
      /<(\/?)h([1-4])/g,
      (_, end: string, level: string) => `<${end}h${Number(level) < 3 ? 3 : Number(level) + 1}`,
    )
    .replaceAll(
      /<a (.*?)<\/a>/g,
      '<a target="_blank" rel="noopener" $1<span class="visually-hidden"> (opens in a new tab)</span></a>',
    );
}

/** Renders the page to plain HTML, so that it can be read before, or without, any JavaScript. */
function prerender(): Plugin {
  let siteUrl = '';
  return {
    name: 'prerender',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { filename }) {
        if (!filename.endsWith('index.html')) return html;
        const { version } = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
        const { module } = await runnerImport<typeof import('./src/site/render.tsx')>(
          '/src/site/render.tsx',
          { configFile: false, logLevel: 'error' },
        );
        const { site, body, linkedData } = module.render({
          version,
          changelog: changelog(),
          now: new Date().toISOString().slice(0, 7),
        });
        siteUrl = site.url;
        const values: Record<string, string> = {
          TITLE: site.title,
          DESCRIPTION: site.description,
          SITE_URL: site.url,
          LINKED_DATA: linkedData,
          MARK: readFileSync('src/site/mark.svg', 'utf8'),
          BODY: body,
        };
        return html.replace(/%([A-Z_]+)%/g, (all, name: string) => values[name] ?? all);
      },
    },
    handleHotUpdate({ file, server }) {
      if (/src\/(site|illustrations\/figures)|CHANGELOG\.md$/.test(file)) {
        server.ws.send({ type: 'full-reload' });
      }
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>
</urlset>
`,
      });
    },
  };
}

export default defineConfig({
  plugins: [prerender()],
  build: {
    // Phones that stopped getting updates in 2022 still get the phone layout.
    target: ['chrome107', 'edge107', 'firefox104', 'safari15.4', 'ios15.4'],
    rolldownOptions: {
      input: ['index.html', '404.html'],
      onLog(level, log, print) {
        // lucide-react marks its files for React server components, which this site does not use.
        if (log.code !== 'MODULE_LEVEL_DIRECTIVE') print(level, log);
      },
    },
  },
  // Not Vite's default ports, which other projects use.
  server: { port: 5923, strictPort: true },
  preview: { port: 4923, strictPort: true },
});
