// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Until the rates page is built, route quote requests to the ministry office.
  redirects: { '/rates': { status: 302, destination: 'https://www.timberlakeministries.org/contact' } },
  devToolbar: { enabled: false },
  vite: {
    plugins: [tailwindcss()]
  }
});