// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://misterio.bronson.co.za',
  trailingSlash: 'always',
  // Prefetch internal links on hover so page changes feel instant.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    // Thank-you pages are noindexed, so keep it out of the sitemap.
    sitemap({ filter: (page) => !page.includes('/thank-you/') && !page.includes('/gift-a-website/thanks/') }),
  ],
});
