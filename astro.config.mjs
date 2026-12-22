// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sunilbastola.github.io',
  output: 'static',
  integrations: [sitemap()],
  build: {
    // One small stylesheet: putting it in the page saves a round trip before first paint.
    inlineStylesheets: 'always',
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
