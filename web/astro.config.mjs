// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

import tailwindcss from '@tailwindcss/vite';

// URL del sitio: Netlify la pone sola en process.env.URL al hacer el build (con el dominio propio si lo
// conectaron). Se usa para el sitemap, las URL canónicas y la imagen al compartir.
const site = process.env.URL || 'http://localhost:4321';

// https://astro.build/config
export default defineConfig({
  site,
  integrations: [
    sitemap({ filter: (page) => !page.includes('/gracias') }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
