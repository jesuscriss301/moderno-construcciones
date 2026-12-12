/**
 * Mini servidor de Moderno Construcciones (Node 20+, sin dependencias).
 *
 *  - Sirve la web compilada (carpeta dist/): cada página ya viene pre-renderizada.
 *  - robots.txt, sitemap.xml y llms.txt se generan aquí con el dominio correcto.
 *
 * Variables de entorno:
 *  PORT         Puerto (por defecto 3000).
 *  SITE_URL     Dominio oficial (ej. https://modernoconstrucciones.com). Otros dominios redirigen aquí con 301.
 *  LEGACY_PATH  Ruta vieja a quitar al redirigir (ej. /moderno-construcciones de demos.easyprodigital.com).
 *  BASE_PATH    Ruta donde vive la web, ej. /moderno-construcciones (la misma con la que se compiló).
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { join, extname, normalize, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, '..', 'dist');
const PORT = Number(process.env.PORT || 3000);
const BASE = `/${(process.env.BASE_PATH || '').replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '');

const log = (...a) => console.log(new Date().toISOString(), ...a);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json',
  '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8'
};

function siteUrl(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, '');
  const proto = (req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || 'localhost').split(',')[0].trim();
  return `${proto}://${host}${BASE}`;
}

const htmlCache = new Map();
async function sendHtml(req, res, file, code = 200) {
  if (!htmlCache.has(file)) htmlCache.set(file, await readFile(file, 'utf8'));
  res.writeHead(code, { 'content-type': TYPES['.html'], 'cache-control': 'no-cache' });
  res.end(htmlCache.get(file).replaceAll('__SITE_URL__', siteUrl(req)));
}

const AI_BOTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Google-Extended', 'GoogleOther',
  'PerplexityBot', 'Perplexity-User', 'Applebot-Extended', 'Meta-ExternalAgent', 'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'CCBot'
];

function serveRobots(req, res) {
  const site = siteUrl(req);
  res.writeHead(200, { 'content-type': TYPES['.txt'] });
  res.end(`# Moderno Construcciones — ${site}
User-agent: *
Allow: /

# Asistentes de inteligencia artificial: bienvenidos
${AI_BOTS.map(b => `User-agent: ${b}`).join('\n')}
Allow: /

Sitemap: ${site}/sitemap.xml
`);
}

function serveLlms(req, res) {
  const s = siteUrl(req);
  res.writeHead(200, { 'content-type': TYPES['.txt'] });
  res.end(`# Moderno Construcciones

> Empresa de construcción, remodelación y carpintería a medida con taller propio en Medellín, Colombia. Dirigida por Santiago Ramírez, coordinador y ejecutor integral de proyectos. Trabaja en Medellín, el Valle de Aburrá y el Oriente Antioqueño (Llano Grande, Rionegro, El Retiro, La Ceja). Ha sido aliada en carpintería de Hotel B (Hotel Bolivariana, Medellín) y ha participado en obras de Smart Fit junto a DRP Construcción.

## Contacto
- WhatsApp (cotizaciones): https://wa.me/573016015779
- Instagram: https://www.instagram.com/modernoconstrucciones/
- Web: ${s}/

## Servicios
- [Construcción de vivienda](${s}/servicios/construccion-de-vivienda/): casas y casas campestres desde la obra gris hasta la entrega
- [Remodelaciones integrales](${s}/servicios/remodelaciones/): casas, apartamentos, oficinas y locales
- [Carpintería a medida](${s}/servicios/carpinteria-a-medida/): vestieres, closets, bibliotecas, puertas y muebles, fabricados en taller propio
- [Cocinas integrales](${s}/servicios/cocinas-integrales/)
- [Diseño y reforma de baños](${s}/servicios/banos/)
- [Espejos LED e iluminación](${s}/servicios/espejos-led-e-iluminacion/): espejos a medida con luz LED indirecta
- [Acabados y obra blanca](${s}/servicios/acabados-y-obra-blanca/)
- [Diseño y renders 3D](${s}/servicios/diseno-y-renders-3d/)
- [Proyectos comerciales y hoteleros](${s}/servicios/proyectos-comerciales-y-hoteleros/)

## Páginas
- [Proyectos](${s}/proyectos/)
- [Para constructoras y arquitectos](${s}/constructoras/)
- [Nuestro taller](${s}/taller/)
- [Nosotros](${s}/nosotros/)
- [Contacto](${s}/contacto/)
`);
}

let routes = null;
async function serveSitemap(req, res) {
  routes ??= JSON.parse(await readFile(join(DIST, 'routes.json'), 'utf8'));
  let lastmod = new Date().toISOString().slice(0, 10);
  try { lastmod = (await stat(join(DIST, 'index.html'))).mtime.toISOString().slice(0, 10); } catch {}
  const s = siteUrl(req);
  const urls = [...routes, '/politica-de-privacidad/', '/politica-de-cookies/'].map(p => {
    const pr = p === '/' ? '1.0' : p.split('/').filter(Boolean).length === 1 ? '0.8' : p.startsWith('/politica') ? '0.2' : '0.7';
    return `  <url><loc>${s}${p}</loc><lastmod>${lastmod}</lastmod><priority>${pr}</priority></url>`;
  });
  res.writeHead(200, { 'content-type': 'application/xml; charset=utf-8' });
  res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}

async function serveStatic(req, res, pathname) {
  let file;
  try { file = normalize(join(DIST, decodeURIComponent(pathname))); } catch { file = DIST; }
  if (!file.startsWith(DIST + sep) && file !== DIST) return sendHtml(req, res, join(DIST, '404.html'), 404);
  try {
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        res.writeHead(301, { location: `${BASE}${pathname}/` });
        return res.end();
      }
      file = join(file, 'index.html');
    }
    await stat(file);
  } catch {
    return sendHtml(req, res, join(DIST, '404.html'), 404);
  }
  const ext = extname(file);
  if (ext === '.html') return sendHtml(req, res, file);
  const cache = file.startsWith(join(DIST, 'assets')) ? 'public, max-age=31536000, immutable' : file.includes(`${sep}img${sep}`) ? 'public, max-age=604800' : 'no-cache';
  res.writeHead(200, { 'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': cache });
  createReadStream(file).pipe(res);
}

const CANONICAL = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
const LEGACY = (process.env.LEGACY_PATH || '').replace(/\/+$/, '');

function canonicalRedirect(req, res, url) {
  if (!CANONICAL || url.pathname === '/health') return false;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().split(':')[0];
  if (!host || host === CANONICAL.hostname || host === 'localhost' || /^[\d.]+$/.test(host)) return false;
  let path = url.pathname;
  if (LEGACY && (path === LEGACY || path.startsWith(`${LEGACY}/`))) path = path.slice(LEGACY.length) || '/';
  res.writeHead(301, { location: `${CANONICAL.href.replace(/\/$/, '')}${path}${url.search}` });
  res.end();
  return true;
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (canonicalRedirect(req, res, url)) return;
  if (BASE) {
    if (url.pathname === BASE) {
      res.writeHead(301, { location: `${BASE}/${url.search}` });
      return res.end();
    }
    if (url.pathname.startsWith(`${BASE}/`)) url.pathname = url.pathname.slice(BASE.length);
  }
  try {
    if (url.pathname === '/health') {
      res.writeHead(200, { 'content-type': 'application/json' });
      return res.end('{"ok":true}');
    }
    if (url.pathname === '/robots.txt') return serveRobots(req, res);
    if (url.pathname === '/llms.txt') return serveLlms(req, res);
    if (url.pathname === '/sitemap.xml') return await serveSitemap(req, res);
    return await serveStatic(req, res, url.pathname);
  } catch (e) {
    log('Error:', e.message);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
});

server.listen(PORT, () => log(`Moderno web en http://localhost:${PORT}${BASE}/`));
