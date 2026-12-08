// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.imberion.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    // Sin la opción i18n: empareja alternates por prefijo de ruta y los
    // segmentos EN van traducidos (/en/catalog/ contra /catalogo/), así que
    // emitía hreflang incompletos. Los hreflang correctos salen de Base.astro.
    // Entran los tres idiomas (LOCALES_PUBLICADOS en src/lib/rutas.ts). Las páginas
    // que se mandan por liga (Base con noindex) no entran.
    sitemap({ filter: (url) => !/^\/catalogo\/floor-signal\/ropa-y-calzado\//.test(new URL(url).pathname) }),
  ],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
