import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { figurify } from './src/plugins/figurify.ts';

export default defineConfig({
  site: 'https://manishsn.in',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  markdown: {
    processor: satteri({ hastPlugins: [figurify] }),
    // Shiki highlights at build time; defaultColor:false emits CSS variables for both themes.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      defaultColor: false,
    },
  },
});
