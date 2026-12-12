// Genera un HTML por cada página (inicio, servicios, proyectos, blog...) con su título, descripción,
// datos para Google (JSON-LD) y el contenido ya pintado. Así Google y la IA leen todo sin JavaScript.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve, join } from 'node:path';

const dist = resolve('dist');
const ssr = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const BASE = `/${(process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '');

let n = 0;
for (const r of ssr.routes()) {
  const url = `__SITE_URL__${r.path}`;
  const image = `__SITE_URL__/${r.image || 'og-moderno.jpg'}`;
  const head = `<meta name="description" content="${esc(r.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_CO" />
    <meta property="og:site_name" content="Moderno Construcciones" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(r.title)}" />
    <meta property="og:description" content="${esc(r.description)}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:secure_url" content="${image}" />
    ${r.image ? '' : '<meta property="og:image:type" content="image/jpeg" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />'}
    <meta property="og:image:alt" content="${esc(r.title)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(r.title)}" />
    <meta name="twitter:description" content="${esc(r.description)}" />
    <meta name="twitter:image" content="${image}" />`;
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(r.title)}</title>`)
    .replace('<!--head-->', head)
    .replace('<!--json-ld-->', ssr.jsonLd(r.path))
    .replace('<div id="root"></div>', `<div id="root">${ssr.render(r.path)}</div>`);
  const dir = join(dist, r.path);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'index.html'), html);
  n++;
}
// 404 genérica
await writeFile(join(dist, '404.html'), template.replace('<!--head-->', '<meta name="robots" content="noindex" />').replace('<div id="root"></div>', `<div id="root">${ssr.render('/no-existe/')}</div>`));
await writeFile(join(dist, 'routes.json'), JSON.stringify(ssr.routes().map(r => r.path)));
await rm(resolve('dist-ssr'), { recursive: true, force: true });
console.log(`Prerender listo: ${n} páginas (base "${BASE || '/'}")`);
