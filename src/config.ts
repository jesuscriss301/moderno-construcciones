/**
 * Todos los datos editables de Moderno Construcciones viven aquí.
 * Fuente: Instagram @modernoconstrucciones (revisado dic. 2026). Lo que no está en Instagram
 * se dejó genérico ("se define al cotizar"). Revisar con Santiago antes de publicar en su dominio.
 */
import meta from '../img-meta.json';

export const BRAND = {
  name: 'Moderno Construcciones',
  short: 'Moderno',
  owner: 'Santiago Ramírez',
  role: 'Coordinador y ejecutor integral de proyectos',
  whatsapp: '573016015779',
  phoneLabel: '+57 301 601 5779',
  instagram: 'https://www.instagram.com/modernoconstrucciones/',
  instagramUser: '@modernoconstrucciones',
  facebook: 'https://www.facebook.com/modernoconstrucciones/',
  city: 'Medellín',
  region: 'Antioquia',
  country: 'Colombia',
  tagline: 'Construcción, remodelación y carpintería a medida'
};

export const AREA = {
  base: 'Medellín',
  cities: ['Medellín', 'Envigado', 'Sabaneta', 'Itagüí', 'Bello', 'Rionegro', 'Llano Grande', 'El Retiro', 'La Ceja'],
  label: 'Medellín, Valle de Aburrá y Oriente Antioqueño'
};

export const wa = (text: string, phone = BRAND.whatsapp) => `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
export const WA_DEFAULT = wa('Hola Santiago, vi la web de Moderno Construcciones y quiero cotizar un proyecto.');

type Meta = Record<string, [number, number]>;
const M = meta as unknown as Meta;
export type Img = { src: string; alt: string; w: number; h: number; pos?: string };
/** Foto real del Instagram de Moderno */
export const img = (name: string, alt: string, pos?: string): Img => {
  const [w, h] = M[name] ?? [1200, 900];
  return { src: `img/${name}.webp`, alt, w, h, pos };
};

/* ------------------------------------------------------------------ */
/*  SERVICIOS — cada uno tiene su propia página /servicios/<slug>/     */
/* ------------------------------------------------------------------ */
export type Service = {
  slug: string;
  icon: string;
  name: string;
  short: string;
  title: string; // <title> de la página
  intro: string;
  includes: string[];
  forWho: string[];
  cover: Img;
  gallery: Img[];
  projects: string[]; // slugs de PROJECTS
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: 'construccion-de-vivienda',
    icon: 'home',
    name: 'Construcción de vivienda',
    short: 'Casas y casas campestres desde la obra gris hasta la entrega.',
    title: 'Construcción de casas y casas campestres en Medellín y Oriente',
    intro:
      'Construimos casas urbanas y campestres de principio a fin: estructura, mampostería, cubierta, fachada, instalaciones y acabados. Un solo equipo coordina la obra completa, así no tienes que perseguir a cinco contratistas distintos.',
    includes: [
      'Obra gris: estructura, mampostería y cubiertas',
      'Fachadas en piedra, ladrillo y pañete',
      'Iluminación exterior e interior',
      'Carpintería en madera: puertas, ventanería y escaleras',
      'Acabados y entrega lista para habitar',
      'Coordinación integral de la obra'
    ],
    forWho: ['Familias que quieren construir su casa', 'Casas campestres en el Oriente Antioqueño', 'Inversionistas con lote propio'],
    cover: img('casa-llanogrande-noche', 'Casa campestre construida por Moderno Construcciones en Llano Grande, iluminada de noche'),
    gallery: [
      img('casa-llanogrande-obra', 'Construcción de casa campestre en Llano Grande, etapa de obra gris y cubierta'),
      img('casa-llanogrande-fachada', 'Fachada en piedra y pañete de casa campestre en Llano Grande'),
      img('campestre-exterior', 'Corredor exterior de casa campestre terminada'),
      img('campestre-sala', 'Sala con ventanería en madera en casa campestre')
    ],
    projects: ['casa-campestre-llano-grande', 'casa-campestre', 'diseno-casa-campestre'],
    faqs: [
      { q: '¿Construyen en lote propio del cliente?', a: 'Sí. Visitamos el lote, revisamos los planos o te ayudamos con el diseño, y cotizamos la obra por etapas.' },
      { q: '¿Trabajan fuera de Medellín?', a: 'Sí, en el Valle de Aburrá y el Oriente Antioqueño (Llano Grande, Rionegro, El Retiro, La Ceja). Para otras zonas, escríbenos y lo revisamos.' }
    ]
  },
  {
    slug: 'remodelaciones',
    icon: 'hammer',
    name: 'Remodelaciones integrales',
    short: 'Casas, apartamentos, oficinas y locales, con acompañamiento en cada etapa.',
    title: 'Remodelaciones de casas, apartamentos y oficinas en Medellín',
    intro:
      'Transformamos espacios completos: demolición, redistribución, instalaciones, pisos, cielos, iluminación, carpintería y pintura. Te entregamos el espacio terminado, con un responsable de principio a fin.',
    includes: [
      'Diagnóstico del espacio y propuesta',
      'Demoliciones y reformas estructurales',
      'Albañilería, enchape y pisos',
      'Cielos, iluminación y pintura',
      'Carpintería a medida incluida',
      'Limpieza y entrega final'
    ],
    forWho: ['Casas y apartamentos', 'Oficinas y locales comerciales', 'Inmuebles para arrendar o vender'],
    cover: img('remodelacion-terraza', 'Remodelación de vivienda en Medellín con ventanería hacia la terraza'),
    gallery: [
      img('remodelacion-sala', 'Sala remodelada con iluminación empotrada y chimenea'),
      img('bano-antes', 'Baño antes de la remodelación'),
      img('bano-despues', 'Baño después de la remodelación, con enchape tipo mármol'),
      img('campestre-alcoba', 'Alcoba con piso y ventanería renovados')
    ],
    projects: ['remodelacion-vivienda', 'reforma-bano', 'casa-alto-nivel'],
    faqs: [
      { q: '¿Cuánto cuesta remodelar por metro cuadrado?', a: 'Depende del alcance y de los acabados que elijas. Por eso visitamos el espacio y te damos una cotización detallada por partidas, sin compromiso.' },
      { q: '¿Puedo vivir en la casa durante la obra?', a: 'En muchos casos sí, organizando la obra por zonas. Lo definimos contigo antes de empezar.' }
    ]
  },
  {
    slug: 'carpinteria-a-medida',
    icon: 'ruler',
    name: 'Carpintería a medida',
    short: 'Closets, vestieres, bibliotecas, puertas y muebles hechos en nuestro taller.',
    title: 'Carpintería a medida en Medellín | Taller propio',
    intro:
      'Diseñamos, fabricamos en nuestro taller e instalamos la carpintería de tu proyecto: vestieres, closets, bibliotecas, puertas, muebles de TV y mobiliario para hoteles y oficinas. Medimos en obra para que todo encaje al milímetro.',
    includes: [
      'Vestieres y closets',
      'Bibliotecas y muebles empotrados',
      'Puertas y marcos en madera',
      'Muebles de TV, incluso giratorios',
      'Mobiliario para hoteles y oficinas',
      'Instalación en obra con nuestro equipo'
    ],
    forWho: ['Viviendas de alto nivel', 'Hoteles y apartamentos turísticos', 'Constructoras y arquitectos'],
    cover: img('campestre-puerta', 'Puerta en madera maciza fabricada a medida e instalada en casa campestre'),
    gallery: [
      img('casa-premium-biblioteca', 'Biblioteca empotrada en madera con iluminación LED'),
      img('mueble-tv-giratorio', 'Mueble de TV giratorio con listones en madera negra'),
      img('casa-premium-vestier', 'Vestier en madera con isla de cajones y vidrio, fabricado a medida'),
      img('instalacion-mueble', 'Instalación de mueble a medida en obra')
    ],
    projects: ['hotel-b', 'mueble-tv-giratorio', 'casa-alto-nivel'],
    faqs: [
      { q: '¿Fabrican ustedes mismos los muebles?', a: 'Sí. Tenemos taller propio con maquinaria de corte y enchapado de cantos, y nuestro equipo instala en obra.' },
      { q: '¿Puedo elegir materiales y colores?', a: 'Claro. Te mostramos opciones de tableros, chapas y herrajes según tu presupuesto y estilo.' }
    ]
  },
  {
    slug: 'cocinas-integrales',
    icon: 'chef',
    name: 'Cocinas integrales',
    short: 'Cocinas diseñadas para tu espacio, con isla, iluminación y almacenamiento.',
    title: 'Cocinas integrales a medida en Medellín',
    intro:
      'Diseñamos y fabricamos cocinas a la medida de tu espacio y de cómo cocinas: islas, alacenas hasta el techo, iluminación bajo mueble y mesones. Desde cocinetas para hoteles hasta cocinas campestres.',
    includes: [
      'Diseño y render 3D antes de fabricar',
      'Muebles altos, bajos e islas',
      'Iluminación LED bajo mueble',
      'Instalación de mesón y electrodomésticos empotrados',
      'Cocinetas para hoteles y apartamentos'
    ],
    forWho: ['Remodelación de cocina', 'Vivienda nueva', 'Hoteles y renta corta'],
    cover: img('hotelb-cocina', 'Cocineta en madera gris instalada en Hotel B, Medellín'),
    gallery: [
      img('casa-premium-cocina', 'Cocina integral con isla y alacenas hasta el techo en casa de alto nivel'),
      img('render-cocina-campestre-2', 'Render 3D de cocina campestre con isla y comedor'),
      img('hotel-cocineta', 'Cocineta de habitación hotelera con cortinas y muebles a medida'),
      img('render-cocina-campestre', 'Render de cocina campestre con alacenas verde oliva')
    ],
    projects: ['hotel-b', 'diseno-casa-campestre', 'casa-alto-nivel'],
    faqs: [
      { q: '¿Me muestran cómo quedará antes de fabricar?', a: 'Sí, hacemos el diseño en 3D para que veas distribución, colores y acabados antes de empezar.' }
    ]
  },
  {
    slug: 'banos',
    icon: 'bath',
    name: 'Diseño y reforma de baños',
    short: 'De baño viejo a baño nuevo: enchape, grifería, divisiones y muebles.',
    title: 'Remodelación de baños en Medellín',
    intro:
      'Remodelamos baños completos: demolición, redes hidráulicas, impermeabilización, enchape, grifería, divisiones en vidrio, muebles de lavamanos y espejos con luz. Mira el antes y el después de uno de nuestros proyectos.',
    includes: [
      'Demolición y nuevas redes',
      'Enchape de muros y pisos',
      'Duchas con grifería empotrada',
      'Divisiones en vidrio',
      'Muebles de lavamanos y espejos LED'
    ],
    forWho: ['Baños de vivienda', 'Baños de hoteles y gimnasios', 'Baños para arrendar'],
    cover: img('bano-despues', 'Baño remodelado con enchape tipo mármol y grifería negra'),
    gallery: [
      img('bano-antes', 'Estado del baño antes de la remodelación'),
      img('bano-1', 'Ducha con claraboya y enchape gran formato'),
      img('casa-premium-bano', 'Baño con división en vidrio y tina exenta'),
      img('espejo-led-spa', 'Mueble de lavamanos y espejo orgánico con luz LED')
    ],
    projects: ['reforma-bano', 'gimnasio-spa', 'casa-alto-nivel'],
    faqs: [{ q: '¿Cuánto se demora una remodelación de baño?', a: 'Depende del tamaño y del alcance. Te damos el cronograma por escrito junto con la cotización.' }]
  },
  {
    slug: 'espejos-led-e-iluminacion',
    icon: 'bulb',
    name: 'Espejos LED e iluminación',
    short: 'Espejos a medida con luz indirecta, escaleras y cielos iluminados.',
    title: 'Espejos LED a medida e iluminación decorativa en Medellín',
    intro:
      'Fabricamos e instalamos espejos a medida con iluminación LED indirecta: la luz sale desde atrás del espejo y baña la pared suavemente. También iluminamos escaleras, cielos y muebles para darle carácter a cada espacio.',
    includes: [
      'Espejos a medida con luz LED indirecta',
      'Formas rectas, redondas u orgánicas',
      'Escaleras con luz LED en el zócalo',
      'Cielos con perfil de luz perimetral',
      'Iluminación bajo muebles y nichos'
    ],
    forWho: ['Baños y vestieres', 'Gimnasios, spas y locales', 'Hoteles y restaurantes'],
    cover: img('spa-gimnasio-2', 'Espejos con iluminación LED indirecta instalados en gimnasio tipo spa en Medellín'),
    gallery: [
      img('espejo-led-spa', 'Espejo de forma orgánica con luz LED en el baño de un spa'),
      img('escalera-led', 'Escalera con iluminación LED en el zócalo'),
      img('spa-gimnasio-1', 'Sala de entrenamiento con espejos iluminados'),
      img('casa-premium-cielo', 'Cielo con perfil de luz LED perimetral')
    ],
    projects: ['gimnasio-spa', 'casa-alto-nivel'],
    faqs: [{ q: '¿Hacen espejos para negocios?', a: 'Sí: gimnasios, spas, peluquerías, hoteles y locales. Cotiza el tuyo a medida por WhatsApp.' }]
  },
  {
    slug: 'acabados-y-obra-blanca',
    icon: 'paint',
    name: 'Acabados y obra blanca',
    short: 'Enchape, pintura, pisos, escaleras en madera y cielos.',
    title: 'Acabados y obra blanca en Medellín',
    intro:
      'Los acabados son lo que se ve y se toca todos los días. Hacemos enchape, pintura, pisos, cielos, escaleras forradas en madera y todos los detalles finales para que el espacio quede impecable.',
    includes: ['Enchape de pisos y muros', 'Pintura interior y exterior', 'Escaleras forradas en madera', 'Cielos y molduras', 'Detalles finales de obra'],
    forWho: ['Vivienda nueva en obra gris', 'Remodelaciones', 'Locales y oficinas'],
    cover: img('escalera-madera', 'Escalera forrada en madera instalada por Moderno Construcciones'),
    gallery: [
      img('campestre-escalera', 'Escalera en madera con baranda metálica'),
      img('campestre-pasillo', 'Pasillo terminado con piso en madera y claraboya'),
      img('mueble-marmol', 'Mueble recubierto con acabado tipo mármol'),
      img('smartfit-1', 'Detalles finales de obra en gimnasio Smart Fit')
    ],
    projects: ['casa-campestre', 'smart-fit', 'remodelacion-vivienda'],
    faqs: [{ q: '¿Hacen solo acabados en una obra que ya está en gris?', a: 'Sí, entramos en la etapa de obra blanca y entregamos el espacio terminado.' }]
  },
  {
    slug: 'diseno-y-renders-3d',
    icon: 'cube',
    name: 'Diseño y renders 3D',
    short: 'Mira tu casa o tu cocina terminada antes de empezar la obra.',
    title: 'Diseño arquitectónico y renders 3D en Medellín',
    intro:
      'Antes de construir o remodelar, te mostramos el resultado en imágenes 3D: fachadas, distribución, materiales y colores. Así decides con tranquilidad y evitas cambios costosos en obra.',
    includes: ['Diseño de fachadas y espacios', 'Renders 3D realistas', 'Propuesta de materiales y colores', 'Ajustes hasta que te guste'],
    forWho: ['Casas campestres', 'Cocinas y baños', 'Locales y oficinas'],
    cover: img('render-campestre-fachada', 'Render 3D de fachada de casa campestre diseñada por Moderno Construcciones'),
    gallery: [
      img('render-campestre-terraza', 'Render de terraza con columpio en casa campestre'),
      img('render-cocina-campestre-2', 'Render de cocina campestre con isla'),
      img('render-cocina-campestre', 'Render de alacenas y mesón de cocina campestre')
    ],
    projects: ['diseno-casa-campestre'],
    faqs: [{ q: '¿El diseño tiene costo aparte?', a: 'Se define en la cotización según el proyecto. Pregúntanos por WhatsApp.' }]
  },
  {
    slug: 'proyectos-comerciales-y-hoteleros',
    icon: 'building',
    name: 'Proyectos comerciales y hoteleros',
    short: 'Hoteles, gimnasios, oficinas y locales: obra y carpintería a gran escala.',
    title: 'Carpintería y acabados para hoteles, gimnasios y locales comerciales',
    intro:
      'Ejecutamos carpintería y acabados para proyectos comerciales que exigen volumen, calidad repetida y fechas de apertura que no se mueven: habitaciones de hotel, cocinetas, puertas, espejos y mobiliario para gimnasios y oficinas.',
    includes: [
      'Mobiliario repetitivo para habitaciones',
      'Cocinetas, closets y puertas en serie',
      'Espejos y muebles para gimnasios y spas',
      'Adecuación de oficinas y locales',
      'Coordinación con la constructora y la interventoría'
    ],
    forWho: ['Constructoras', 'Cadenas y franquicias', 'Hoteles y renta corta'],
    cover: img('hotel-bolivariana-puertas', 'Hall de habitaciones de Hotel B (Hotel Bolivariana) en Medellín con puertas de Moderno Construcciones'),
    gallery: [
      img('hotelb-cocina', 'Cocineta instalada en Hotel B'),
      img('hotel-bolivariana-1', 'Habitación terminada en Hotel B'),
      img('smartfit-1', 'Detalles finales de obra en Smart Fit'),
      img('spa-gimnasio-1', 'Gimnasio tipo spa con espejos iluminados')
    ],
    projects: ['hotel-b', 'smart-fit', 'gimnasio-spa'],
    faqs: [{ q: '¿Trabajan como contratistas de constructoras?', a: 'Sí. Somos aliados de constructoras en proyectos como Hotel B. Escríbenos para revisar planos y cantidades.' }]
  }
];

/* ------------------------------------------------------------------ */
/*  PROYECTOS — cada uno tiene su página /proyectos/<slug>/            */
/* ------------------------------------------------------------------ */
export type Project = {
  slug: string;
  name: string;
  kind: 'Hotelero' | 'Comercial' | 'Residencial' | 'Diseño';
  place: string;
  summary: string;
  did: string[]; // qué hizo Moderno
  partner?: string; // crédito de la constructora cuando aplica
  cover: Img;
  gallery: Img[];
  services: string[];
  instagram?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: 'hotel-b',
    name: 'Hotel B (Hotel Bolivariana)',
    kind: 'Hotelero',
    place: 'Medellín',
    summary:
      'Carpintería del hotel completo: cocinetas en las habitaciones, closets, puertas y mobiliario. Acompañamos la obra desde la estructura hasta la recta final.',
    did: ['Cocinetas de habitaciones', 'Closets y muebles de habitación', 'Puertas y marcos', 'Instalación en obra'],
    partner: 'Construcción general: DRP Construcción. Moderno Construcciones: aliado en carpintería.',
    cover: img('hotel-bolivariana-1', 'Habitación terminada en Hotel B, Medellín'),
    gallery: [
      img('hotelb-cocina', 'Cocineta de habitación en Hotel B'),
      img('hotel-cocineta', 'Cocineta junto a la ventana en Hotel B'),
      img('hotel-bolivariana-puertas', 'Hall de habitaciones con puertas instaladas'),
      img('edificio-obra-1', 'Hotel B en etapa de estructura'),
      img('edificio-obra-2', 'Obra de Hotel B, placas y mampostería')
    ],
    services: ['carpinteria-a-medida', 'cocinas-integrales', 'proyectos-comerciales-y-hoteleros'],
    instagram: 'https://www.instagram.com/p/DBzN0B3Rmb8/'
  },
  {
    slug: 'smart-fit',
    name: 'Smart Fit',
    kind: 'Comercial',
    place: 'Sede de gimnasio',
    summary: 'Participación en la obra de una sede de Smart Fit, en los detalles finales de acabados antes de la apertura.',
    did: ['Detalles finales de obra', 'Acabados'],
    partner: 'Proyecto ejecutado junto a DRP Construcción.',
    cover: img('smartfit-1', 'Detalles finales de obra en sede de Smart Fit'),
    gallery: [],
    services: ['acabados-y-obra-blanca', 'proyectos-comerciales-y-hoteleros']
  },
  {
    slug: 'gimnasio-spa',
    name: 'Gimnasio tipo spa',
    kind: 'Comercial',
    place: 'Medellín',
    summary:
      'Espejos instalados en un gimnasio tipo spa, con iluminación LED indirecta: la luz sale desde atrás del espejo y baña la pared, creando un ambiente cálido y relajante.',
    did: ['Espejos a medida con luz LED indirecta', 'Espejo orgánico para el tocador', 'Mueble de lavamanos'],
    cover: img('spa-gimnasio-2', 'Espejos con luz LED indirecta en gimnasio tipo spa'),
    gallery: [img('spa-gimnasio-1', 'Sala del gimnasio con espejos en arco'), img('espejo-led-spa', 'Tocador con espejo orgánico iluminado')],
    services: ['espejos-led-e-iluminacion', 'banos'],
    instagram: 'https://www.instagram.com/p/DgobM27DUHa/'
  },
  {
    slug: 'casa-campestre-llano-grande',
    name: 'Casa campestre en Llano Grande',
    kind: 'Residencial',
    place: 'Llano Grande, Oriente Antioqueño',
    summary: 'Casa campestre a 40 minutos de Medellín: desde la obra gris y la cubierta hasta la fachada en piedra y la iluminación exterior.',
    did: ['Obra gris y cubierta', 'Fachada en piedra y pañete', 'Iluminación exterior', 'Acabados'],
    cover: img('casa-llanogrande-noche', 'Casa campestre en Llano Grande iluminada de noche'),
    gallery: [img('casa-llanogrande-obra', 'Casa en Llano Grande durante la obra gris'), img('casa-llanogrande-fachada', 'Fachada terminada de la casa en Llano Grande')],
    services: ['construccion-de-vivienda'],
    instagram: 'https://www.instagram.com/p/CfCfA5Xpi6z/'
  },
  {
    slug: 'casa-alto-nivel',
    name: 'Casa de alto nivel',
    kind: 'Residencial',
    place: 'Antioquia',
    summary: 'Vivienda de alto nivel con vestier, biblioteca, cocina con isla y baños con vidrio, iluminación perimetral en cielos y madera en cada espacio.',
    did: ['Vestier y biblioteca en madera', 'Cocina con isla', 'Cielos con luz LED', 'Baños con división en vidrio'],
    partner: 'Proyecto ejecutado junto a DRP Construcción.',
    cover: img('casa-premium-vestier', 'Vestier en madera con isla de cajones'),
    gallery: [
      img('casa-premium-biblioteca', 'Biblioteca empotrada en madera'),
      img('casa-premium-cocina', 'Cocina con isla y alacenas hasta el techo'),
      img('casa-premium-bano', 'Baño con división en vidrio y tina'),
      img('casa-premium-cielo', 'Cielo con perfil de luz LED')
    ],
    services: ['carpinteria-a-medida', 'cocinas-integrales', 'espejos-led-e-iluminacion']
  },
  {
    slug: 'casa-campestre',
    name: 'Casa campestre',
    kind: 'Residencial',
    place: 'Antioquia',
    summary: 'Carpintería y acabados de una casa campestre: puertas y ventanería en madera, escalera forrada, pisos y cocina.',
    did: ['Puertas y ventanería en madera', 'Escalera forrada en madera', 'Pisos y acabados', 'Cocina'],
    cover: img('campestre-sala', 'Sala de casa campestre con ventanería en madera'),
    gallery: [
      img('campestre-puerta', 'Puerta en madera maciza'),
      img('campestre-escalera', 'Escalera en madera'),
      img('campestre-cocina', 'Cocina con isla iluminada'),
      img('campestre-exterior', 'Corredor exterior')
    ],
    services: ['carpinteria-a-medida', 'acabados-y-obra-blanca', 'construccion-de-vivienda']
  },
  {
    slug: 'reforma-bano',
    name: 'Reforma de baño: antes y después',
    kind: 'Residencial',
    place: 'Medellín',
    summary: 'De un baño en obra negra a un baño con claraboya, enchape gran formato tipo mármol y grifería negra empotrada.',
    did: ['Demolición y nuevas redes', 'Enchape gran formato', 'Grifería empotrada', 'Accesorios'],
    cover: img('bano-despues', 'Baño remodelado con grifería negra'),
    gallery: [img('bano-antes', 'Baño antes de la reforma'), img('bano-1', 'Vista general del baño terminado'), img('bano-3', 'Ducha con claraboya')],
    services: ['banos', 'remodelaciones']
  },
  {
    slug: 'remodelacion-vivienda',
    name: 'Remodelación de vivienda',
    kind: 'Residencial',
    place: 'Medellín',
    summary: 'Remodelación de sala y zona social con iluminación empotrada, chimenea, piso en porcelanato y ventanería abierta hacia la terraza.',
    did: ['Pisos en porcelanato', 'Iluminación empotrada', 'Ventanería', 'Pintura y acabados'],
    cover: img('remodelacion-terraza', 'Zona social remodelada abierta a la terraza'),
    gallery: [img('remodelacion-sala', 'Sala con chimenea e iluminación empotrada')],
    services: ['remodelaciones', 'acabados-y-obra-blanca'],
    instagram: 'https://www.instagram.com/p/CxG1cyMRx9u/'
  },
  {
    slug: 'diseno-casa-campestre',
    name: 'Diseño de casa campestre',
    kind: 'Diseño',
    place: 'Medellín',
    summary: 'Diseño en 3D de una casa campestre y su cocina: fachada con madera, corredor con columpio y cocina con isla y alacenas verde oliva.',
    did: ['Diseño de fachada', 'Renders 3D', 'Diseño de cocina'],
    cover: img('render-campestre-fachada', 'Render de fachada de casa campestre'),
    gallery: [img('render-campestre-terraza', 'Render del corredor y la terraza'), img('render-cocina-campestre-2', 'Render de la cocina con isla')],
    services: ['diseno-y-renders-3d', 'cocinas-integrales'],
    instagram: 'https://www.instagram.com/p/C6q_3OoxKU8/'
  },
  {
    slug: 'mueble-tv-giratorio',
    name: 'Mueble de TV giratorio',
    kind: 'Residencial',
    place: 'Medellín',
    summary: 'Mueble divisorio con listones negros y un televisor que gira para verse desde la alcoba o desde la sala. Carpintería de lujo al mejor estilo Moderno.',
    did: ['Diseño y fabricación del mueble', 'Sistema giratorio', 'Instalación'],
    cover: img('mueble-tv-giratorio', 'Mueble de TV giratorio con listones negros'),
    gallery: [],
    services: ['carpinteria-a-medida'],
    instagram: 'https://www.instagram.com/p/Cff2pm4DUqA/'
  }
];

export const CLIENTS = [
  { name: 'Hotel B (Hotel Bolivariana)', detail: 'Carpintería del hotel' },
  { name: 'Smart Fit', detail: 'Detalles finales de obra' },
  { name: 'DRP Construcción', detail: 'Aliado en proyectos residenciales y comerciales' }
];

export const PROCESS = [
  { t: 'Contacto y visita', d: 'Nos cuentas tu idea por WhatsApp y agendamos una visita para medir y entender el espacio, tu estilo y tu presupuesto.' },
  { t: 'Diseño y cotización', d: 'Te presentamos la propuesta, con renders 3D cuando el proyecto lo pide, y una cotización formal por partidas.' },
  { t: 'Taller y obra', d: 'Fabricamos la carpintería en nuestro taller mientras avanza la obra. Un solo responsable coordina todo.' },
  { t: 'Entrega', d: 'Recorremos el espacio contigo, ajustamos los detalles y te entregamos tu proyecto terminado.' }
];

export const WORKSHOP = {
  points: [
    { t: 'Taller propio', d: 'Fabricamos la carpintería nosotros mismos: controlamos la calidad y los tiempos.' },
    { t: 'Corte y enchapado de cantos', d: 'Maquinaria para cortar tableros y enchapar cantos con acabado limpio.' },
    { t: 'Equipo de instalación', d: 'Nuestro propio equipo, con uniforme, instala en obra y responde por el resultado.' },
    { t: 'Diseño 3D', d: 'Antes de cortar la primera pieza, ves el resultado en 3D.' }
  ],
  photos: [
    img('taller-enchapadora', 'Operario de Moderno Construcciones en la enchapadora de cantos del taller'),
    img('taller-2', 'Zona de corte del taller de carpintería de Moderno'),
    img('taller-banco', 'Corte y armado de piezas en el taller'),
    img('taller-1', 'Taller de carpintería de Moderno Construcciones en Medellín')
  ]
};

export const FAQS = [
  { q: '¿Cuánto cuesta el metro cuadrado de una remodelación o construcción?', a: 'Cada proyecto es distinto: depende del estado del espacio, del alcance y de los acabados que elijas. Visitamos el lugar y te entregamos una cotización detallada por partidas, sin compromiso.' },
  { q: '¿Puedo pedir diseño antes de empezar la obra?', a: 'Sí. Hacemos diseño y renders 3D para que veas el resultado antes de construir o fabricar.' },
  { q: '¿Ustedes se encargan de todo o puedo elegir los materiales?', a: 'Podemos encargarnos de todo, o puedes escoger tú los materiales y acabados con nuestra asesoría. Lo dejamos claro en la cotización.' },
  { q: '¿Fabrican la carpintería o la compran hecha?', a: 'La fabricamos en nuestro propio taller y la instala nuestro equipo. Eso nos permite controlar calidad y tiempos.' },
  { q: '¿Qué tan rápido entregan?', a: 'El tiempo depende del tamaño del proyecto. Con la cotización te damos un cronograma por etapas.' },
  { q: '¿En qué zonas trabajan?', a: 'Medellín, el Valle de Aburrá y el Oriente Antioqueño. Para proyectos en otras ciudades, escríbenos y lo revisamos.' },
  { q: '¿Trabajan con constructoras y arquitectos?', a: 'Sí. Hemos sido aliados de constructoras en proyectos hoteleros, comerciales y residenciales. Revisamos tus planos y cantidades.' },
  { q: '¿Ofrecen garantía?', a: 'Sí, las condiciones de garantía quedan por escrito en el contrato de cada proyecto.' }
];

export const STYLE_TEST = {
  questions: [
    {
      q: '¿Qué ambiente te hace sentir en casa?',
      options: [
        { t: 'Líneas limpias, blanco y luz', s: 'minimal' },
        { t: 'Madera, plantas y tonos tierra', s: 'natural' },
        { t: 'Vigas, corredores y vista a la montaña', s: 'campestre' },
        { t: 'Negro, metal y contraste', s: 'industrial' }
      ]
    },
    {
      q: '¿Qué material escogerías para tu cocina?',
      options: [
        { t: 'Lacado mate sin manijas', s: 'minimal' },
        { t: 'Madera clara con vetas', s: 'natural' },
        { t: 'Puertas con marco y color oliva', s: 'campestre' },
        { t: 'Gris oscuro con mesón tipo piedra', s: 'industrial' }
      ]
    },
    {
      q: '¿Cómo te gusta la iluminación?',
      options: [
        { t: 'Perfiles de luz LED escondidos', s: 'minimal' },
        { t: 'Luz cálida y lámparas de fibra', s: 'natural' },
        { t: 'Apliques de pared y faroles', s: 'campestre' },
        { t: 'Lámparas colgantes metálicas', s: 'industrial' }
      ]
    },
    {
      q: '¿Qué piso pondrías?',
      options: [
        { t: 'Porcelanato gran formato', s: 'minimal' },
        { t: 'Madera natural', s: 'natural' },
        { t: 'Baldosa artesanal', s: 'campestre' },
        { t: 'Microcemento', s: 'industrial' }
      ]
    }
  ],
  results: {
    minimal: { name: 'Moderno minimalista', d: 'Te gustan los espacios despejados, la luz y los acabados lisos. Pensamos en carpintería sin manijas, iluminación LED escondida y porcelanato gran formato.', image: img('casa-premium-cielo', 'Espacio minimalista con luz perimetral') },
    natural: { name: 'Cálido natural', d: 'La madera es tu material. Vestieres, bibliotecas y cocinas en tonos naturales con luz cálida.', image: img('casa-premium-biblioteca', 'Biblioteca en madera natural') },
    campestre: { name: 'Campestre contemporáneo', d: 'Corredores, madera y vista a la montaña. Una casa campestre con acabados actuales.', image: img('render-campestre-terraza', 'Corredor de casa campestre') },
    industrial: { name: 'Industrial elegante', d: 'Contraste, negro y texturas. Muebles con listones, metal y piedra.', image: img('mueble-tv-giratorio', 'Mueble con listones negros') }
  } as Record<string, { name: string; d: string; image: Img }>
};

export const EASYPRO = {
  url: 'https://easyprodigital.com',
  whatsapp: '573238816434'
};

export const NAV = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/constructoras/', label: 'Constructoras' },
  { href: '/taller/', label: 'Taller' },
  { href: '/nosotros/', label: 'Nosotros' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contacto/', label: 'Contacto' }
];
