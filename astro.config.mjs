import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://www.repster-app.com',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()], build: { chunkSizeWarningLimit: 800 } },
  fonts: [{
    provider: fontProviders.local(),
    name: 'Manrope',
    cssVariable: '--font-manrope',
    fallbacks: ['system-ui', 'sans-serif'],
    options: { variants: [500, 600, 700, 800].map((weight) => ({ weight, style: 'normal', src: [`./src/assets/fonts/manrope-${weight}.woff2`] })) },
  }],
});
