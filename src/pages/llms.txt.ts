// /llms.txt: índice en texto plano para agentes de IA (formato de llmstxt.org).
//
// No lleva copy propio: todo sale del contenido que ya rinde el sitio (título y
// descripción de cada página y de cada ficha), así que no se desincroniza. Solo
// lista lo publicado en español, el único locale indexado (LOCALES_PUBLICADOS).
import type { APIRoute } from 'astro';
import { meta, type Pagina } from '../lib/meta';
import { HERRAMIENTAS, contenidoFicha, hrefFicha, nombreHerramienta } from '../lib/catalogo';
import { ruta } from '../lib/rutas';

const plano = (t: string) => t.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

const PAGINAS: { pagina: Pagina; rutaEs: string }[] = [
  { pagina: 'que-resolvemos', rutaEs: 'que-resolvemos' },
  { pagina: 'como-funciona', rutaEs: 'como-funciona' },
  { pagina: 'como-operamos', rutaEs: 'como-operamos' },
  { pagina: 'contacto', rutaEs: 'contacto' },
];

export const GET: APIRoute = ({ site }) => {
  const origen = site?.origin ?? 'https://www.imberion.com';
  const url = (p: string) => new URL(p, origen).href;
  const home = meta('home', 'es');

  const lineas: string[] = [`# Imberion`, '', `> ${home.description}`, '', '## Páginas', ''];
  for (const { pagina, rutaEs } of PAGINAS) {
    const m = meta(pagina, 'es');
    lineas.push(`- [${m.title}](${url(ruta('es', rutaEs))}): ${m.description}`);
  }

  lineas.push('', '## Catálogo', '');
  for (const h of HERRAMIENTAS) {
    const c = contenidoFicha(h.slug, 'es') as Record<string, any>;
    const descripcion = c.__description ?? plano(c.hero_lead);
    lineas.push(`- [${nombreHerramienta(h, 'es')}](${url(hrefFicha('es', h.slug))}): ${descripcion}`);
  }
  lineas.push('');

  return new Response(lineas.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
