import { SERVICES, PROJECTS, BRAND } from './config';
import { POSTS } from './blog';

export type RouteMeta = { path: string; title: string; description: string; image?: string };

const T = (s: string) => (s.length > 60 ? s : `${s} | ${BRAND.short}`);

export function allRoutes(): RouteMeta[] {
  return [
    {
      path: '/',
      title: 'Construcción, remodelación y carpintería en Medellín | Moderno',
      description:
        'Moderno Construcciones: construcción de casas, remodelaciones y carpintería a medida con taller propio en Medellín y el Oriente Antioqueño. Aliados en Hotel B y Smart Fit.'
    },
    { path: '/servicios/', title: T('Servicios de construcción y remodelación'), description: 'Construcción de vivienda, remodelaciones, carpintería a medida, cocinas, baños, espejos LED, acabados, diseño 3D y proyectos comerciales en Medellín.' },
    ...SERVICES.map(s => ({ path: `/servicios/${s.slug}/`, title: T(s.title), description: `${s.short} ${s.intro}`.slice(0, 158), image: s.cover.src })),
    { path: '/proyectos/', title: T('Proyectos realizados'), description: 'Hoteles, gimnasios, casas campestres y remodelaciones: conoce los proyectos de Moderno Construcciones en Medellín y Antioquia.' },
    ...PROJECTS.map(p => ({ path: `/proyectos/${p.slug}/`, title: T(`${p.name} — ${p.place}`), description: p.summary.slice(0, 158), image: p.cover.src })),
    { path: '/constructoras/', title: T('Carpintería para constructoras y arquitectos'), description: 'Ejecutamos carpintería y acabados para constructoras, arquitectos y cadenas comerciales: hoteles, gimnasios, oficinas y vivienda.' },
    { path: '/taller/', title: T('Nuestro taller de carpintería en Medellín'), description: 'Taller propio con maquinaria de corte y enchapado, equipo de instalación y diseño 3D.' },
    { path: '/nosotros/', title: T('Nosotros'), description: `${BRAND.owner}, ${BRAND.role.toLowerCase()}. Construcción, remodelación y carpintería con criterio.` },
    { path: '/test-de-estilo/', title: T('Test: ¿cuál es tu estilo de diseño interior?'), description: 'Responde 4 preguntas y descubre tu estilo de diseño interior. Luego te ayudamos a hacerlo realidad.' },
    { path: '/blog/', title: T('Blog: consejos para construir y remodelar'), description: 'Consejos de Moderno Construcciones para remodelar, construir y escoger acabados.' },
    ...POSTS.map(p => ({ path: `/blog/${p.slug}/`, title: T(p.title), description: p.description, image: `img/${p.cover}.webp` })),
    { path: '/contacto/', title: T('Contacto y cotizaciones'), description: 'Cotiza tu proyecto de construcción, remodelación o carpintería en Medellín por WhatsApp.' }
  ];
}
