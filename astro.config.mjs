import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://manishsn.in',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
});
