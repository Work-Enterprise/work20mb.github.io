// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Сайт организации на GitHub Pages:
// https://work-enterprise.github.io/work20mb.github.io/
export default defineConfig({
  site: 'https://work-enterprise.github.io',
  base: '/work20mb.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
