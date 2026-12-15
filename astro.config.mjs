// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fellipeassuncao.github.io',
  // Endereços antigos continuam funcionando.
  redirects: {
    '/projects': '/research',
    '/projects/expansor-de-buscas': '/research/expansor-de-buscas',
    '/news': '/',
  },
});
