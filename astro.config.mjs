// @ts-check
import { defineConfig } from 'astro/config';
import version from './tools/version.mjs';

// Se publica en GitHub Pages; en Vercel manda su dominio de producción
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'arquitectura-unal.github.io';

export default defineConfig({
  site: `https://${dominio}`,
  build: { format: 'file' },
  integrations: [version()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
