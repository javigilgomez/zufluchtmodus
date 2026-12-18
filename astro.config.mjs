// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Dünne Vorsorge-Seiten mit canonical auf das Playbook: nicht in die Sitemap (Liste siehe src/data/risiko-extra.ts)
const CANONICAL_ONLY = ['chemieunfall', 'kerntechnischer-unfall', 'pandemie', 'sonnensturm', 'waldbrand'];
// Dünne Fortgeschritten-Seiten mit noindex (Feld noindex: true im Markdown, seit 17.12.2026): nicht in die Sitemap
const THIN_LEVEL = ['haustiere', 'sicherheit-zuhause', 'familie', 'dokumente-bargeld', 'notfallrucksack', 'hygiene'];

export default defineConfig({
  site: 'https://zufluchtmodus.de',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/drucken/') && !page.includes('/og/') && !CANONICAL_ONLY.some((r) => page.includes(`/vorsorge/nach-risiko/${r}/`)) && !THIN_LEVEL.some((c) => page.endsWith(`/vorsorge/${c}/fortgeschritten/`)),
      i18n: { defaultLocale: 'de', locales: { de: 'de-DE' } },
    }),
  ],
  image: { responsiveStyles: true },
  build: { inlineStylesheets: 'auto' },
});
