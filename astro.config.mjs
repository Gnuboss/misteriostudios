// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://misterio.bronson.co.za',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Keep noindexed pages (thank-you, draft legal pages) out of the sitemap.
      filter: (page) =>
        !page.includes('/thank-you/') &&
        !/\/legal\/(terms|service-terms|privacy|cookies|paia-manual|payments-refunds|accessibility)\//.test(page),
    }),
  ],
});
