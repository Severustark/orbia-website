// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import netlify from '@astrojs/netlify';
import tailwindcss from '@tailwindcss/vite';

// Static pages by default; only /api/* routes run on the server (prerender = false),
// deployed as a Netlify Function by the Netlify adapter.
export default defineConfig({
  site: 'https://get-orbia.com',
  output: 'static',
  // Edge-function emulation is dev-only (no netlify/edge-functions here); it needs a matching
  // local Deno and breaks `astro dev` otherwise. Build and deploy output are unaffected.
  adapter: netlify({ devFeatures: { images: true, environmentVariables: false, edgeFunctions: false } }),
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/api/') })],
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  env: {
    schema: {
      // Demo form email delivery (https://resend.com). Read at runtime on the server only.
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      DEMO_NOTIFY_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      DEMO_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', default: 'Orbia <demo@get-orbia.com>' }),
      DEMO_SEND_CONFIRMATION: envField.boolean({ context: 'server', access: 'secret', default: true }),
    },
  },
});
