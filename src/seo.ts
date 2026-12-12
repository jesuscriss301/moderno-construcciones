/** Datos estructurados (JSON-LD) para Google y asistentes de IA. __SITE_URL__ lo reemplaza el servidor. */
import { AREA, BRAND, FAQS, PROJECTS, SERVICES } from './config';
import { POSTS } from './blog';
import { allRoutes } from './routes';

const SITE = '__SITE_URL__';
const ID = `${SITE}/#empresa`;

function business() {
  return {
    '@context': 'https://schema.org',
    '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'],
    '@id': ID,
    name: BRAND.name,
    alternateName: BRAND.short,
    description: `${BRAND.tagline}. Construcción de casas, remodelaciones, carpintería con taller propio, cocinas, baños, espejos LED y proyectos hoteleros y comerciales.`,
    url: `${SITE}/`,
    logo: `${SITE}/favicon.svg`,
    image: `${SITE}/og-moderno.jpg`,
    telephone: `+${BRAND.whatsapp}`,
    founder: { '@type': 'Person', name: BRAND.owner, jobTitle: BRAND.role },
    address: { '@type': 'PostalAddress', addressLocality: BRAND.city, addressRegion: BRAND.region, addressCountry: 'CO' },
    areaServed: [...AREA.cities.map(c => ({ '@type': 'City', name: c })), { '@type': 'AdministrativeArea', name: 'Oriente Antioqueño' }],
    sameAs: [BRAND.instagram, BRAND.facebook],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Servicios',
      itemListElement: SERVICES.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE}/servicios/${s.slug}/` } }))
    }
  };
}

function breadcrumb(path: string) {
  const r = allRoutes();
  const parts = path.split('/').filter(Boolean);
  const items = [{ name: 'Inicio', url: `${SITE}/` }];
  let acc = '/';
  for (const p of parts) {
    acc += `${p}/`;
    const m = r.find(x => x.path === acc);
    items.push({ name: (m?.title || p).split('|')[0].split('—')[0].trim(), url: `${SITE}${acc}` });
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url }))
  };
}

export function buildJsonLd(path: string): object[] {
  const seg = path.split('/').filter(Boolean);
  if (!seg.length) {
    return [
      business(),
      { '@context': 'https://schema.org', '@type': 'WebSite', name: BRAND.name, url: `${SITE}/`, inLanguage: 'es-CO', publisher: { '@id': ID } },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'Proyectos de Moderno Construcciones',
        itemListElement: PROJECTS.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE}/proyectos/${p.slug}/` }))
      }
    ];
  }
  const out: object[] = [business(), breadcrumb(path)];
  if (seg[0] === 'servicios' && seg[1]) {
    const s = SERVICES.find(x => x.slug === seg[1]);
    if (s) {
      out.push({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: s.name,
        description: s.intro,
        provider: { '@id': ID },
        areaServed: AREA.label,
        image: `${SITE}/${s.cover.src}`,
        url: `${SITE}/servicios/${s.slug}/`
      });
      if (s.faqs.length)
        out.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    }
  }
  if (seg[0] === 'proyectos' && seg[1]) {
    const p = PROJECTS.find(x => x.slug === seg[1]);
    if (p)
      out.push({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: p.name,
        description: p.summary,
        creator: { '@id': ID },
        locationCreated: p.place,
        image: [p.cover, ...p.gallery].map(g => `${SITE}/${g.src}`)
      });
  }
  if (seg[0] === 'blog' && seg[1]) {
    const b = POSTS.find(x => x.slug === seg[1]);
    if (b)
      out.push({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: b.title,
        description: b.description,
        datePublished: b.date,
        image: `${SITE}/img/${b.cover}.webp`,
        author: { '@type': 'Person', name: BRAND.owner },
        publisher: { '@id': ID },
        inLanguage: 'es-CO'
      });
  }
  return out;
}
