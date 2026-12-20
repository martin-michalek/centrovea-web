// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { satteri } from '@astrojs/markdown-satteri';
import { markdownAccordion, markdownSections } from './src/lib/markdown-sections.ts';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// GitHub Pages serves the site under /centrovea-web/. Set BASE=/ when it moves to its own domain.
const base = process.env.BASE ?? (process.argv.includes('dev') ? '/' : '/centrovea-web');

// Pages link with root paths ("/dialogue/"); prefix them with the base after the build.
// ponytail: regex rewrite of built HTML, switch to import.meta.env.BASE_URL in links if this ever misfires
const prefixLinks = {
  name: 'prefix-base-links',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (base === '/') return;
      const root = fileURLToPath(dir);
      const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));
      const re = new RegExp(`((?:href|src)=["'])/(?!/|${base.slice(1)}/)`, 'g');
      for (const f of files) {
        const p = join(root, f);
        await writeFile(p, (await readFile(p, 'utf8')).replace(re, `$1${base}/`));
      }
    },
  },
};

export default defineConfig({
  // Renamed addresses. Static hosting cannot send a real 301: the production server needs its own rules for these.
  redirects: Object.fromEntries(
    Object.entries({
      '/what-we-do/software-engineering/cases': '/credentials/#code',
      '/what-we-do/management-services': '/what-we-do/management-business-development/',
      ...Object.fromEntries(
        ['performance-cost', 'governance-transactions', 'asset-governance', 'company-building'].map((m) => [
          `/what-we-do/management-services/${m}`,
          `/what-we-do/management-business-development/${m}/`,
        ]),
      ),
      '/dialogue': '/start-a-dialogue/',
      '/dialogue/thank-you': '/start-a-dialogue/thank-you/',
      '/allied-resources': '/procurement-documents/',
    }).map(([from, to]) => [from, `${base === '/' ? '' : base}${to}`]),
  ),
  site: process.env.SITE ?? 'https://martin-michalek.github.io',
  base,
  trailingSlash: 'ignore',
  integrations: [prefixLinks],
  markdown: {
    processor: satteri({
      hastPlugins: [
        markdownSections('pages'),
        markdownSections('mandates'),
        markdownSections('products', { Process: 'v-steps' }),
        markdownAccordion('faq.md'),
      ],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    // dev only: the forms post to PHP run by `npm run dev:backend`; Host stays localhost:4321, so the origin check passes
    server: { proxy: { '/api/send/': 'http://127.0.0.1:8000' } },
  },
});
