import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
// Set `site` to your real domain: it is used for the sitemap and social preview image.
export default defineConfig({
  site: 'https://your-domain.vercel.app',
  integrations: [sitemap({ filter: (page) => !page.includes('/admin'), i18n: { defaultLocale: 'en', locales: { en: 'en', id: 'id' } } })],
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
  vite: { plugins: [tailwindcss()] }
});
