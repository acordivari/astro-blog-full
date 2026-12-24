import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const env = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), '');
const tailscaleHost = env.TAILSCALE_HOST?.trim();
const allowedHosts = tailscaleHost ? [tailscaleHost] : undefined;

export default defineConfig({
  site: 'https://thisisandrew.me',
  // Astro 7 strips whitespace between inline elements by default, which joins
  // words that sit on separate lines in a template. Keep the HTML behavior.
  compressHTML: true,
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/open-graph/'),
    }),
  ],
  server: {
    host: true,
  },
  vite: {
    build: {
      // Without a target, Astro 7 drops prefixes like -webkit-backdrop-filter,
      // which Safari 17 and older need for the nav blur.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'],
    },
    server: {
      allowedHosts,
    },
    preview: {
      allowedHosts,
    },
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        limitInputPixels: false,
      },
    },
  },
});
