// @ts-check
import { defineConfig } from 'astro/config';

// Served from the custom domain knotline.io (public/CNAME), so no base path.
export default defineConfig({
  site: 'https://knotline.io',
});
