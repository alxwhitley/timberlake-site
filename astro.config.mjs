// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.timberlakeministries.org',
  devToolbar: { enabled: false },
  vite: {
    define: { 'import.meta.env.SITE_INDEXABLE': JSON.stringify(process.env.VERCEL_ENV === 'production') },
    plugins: [tailwindcss()]
  }
});