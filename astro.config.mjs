// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://Dominooo.github.io',
  // Remove `base` (and drop the leading segment from `site`) once a custom
  // domain is attached via public/CNAME — GitHub Pages then serves at the
  // domain root instead of /labanimals/.
  base: '/labanimals/',
  vite: {
    plugins: [tailwindcss()]
  }
});