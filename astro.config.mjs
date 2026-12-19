// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages project site:
// https://gandhiyakshi123.github.io/yakshi-gandhi-portfolio/
export default defineConfig({
  site: 'https://gandhiyakshi123.github.io',
  base: '/yakshi-gandhi-portfolio',
  vite: {
    plugins: [tailwindcss()],
  },
});
