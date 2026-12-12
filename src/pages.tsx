import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { AREA, BRAND, CLIENTS, PROJECTS, SERVICES, STYLE_TEST, WA_DEFAULT, img, wa } from './config';
import { POSTS } from './blog';
import { Eyebrow, Gallery, I, Icon, Photo, ProjectCard, Reveal, SectionHead, ServiceCard, WaButton, serviceIcon } from './components';
import { Clients, CtaProject, FaqSection, PageHero, Process, ProjectForm, RelatedProjects, ServiceChips, WebPromo, Workshop } from './blocks';
import { Link } from './lib/router';
import { IsoHouse, LAYOUT_OPTIONS, type LayoutKey } from './IsoHouse';

const Model3D = lazy(() => import('./Model3D'));
const MODEL_LABELS: Record<string, string> = {
  'construccion-de-vivienda': 'Casa de dos niveles',
  remodelaciones: 'Sala remodelada',
  'carpinteria-a-medida': 'Vestier con isla',
  'cocinas-integrales': 'Cocina en L con isla',
  banos: 'Baño con ducha en vidrio',
  'espejos-led-e-iluminacion': 'Espejo con luz LED indirecta',
  'acabados-y-obra-blanca': 'Escalera forrada en madera',
  'diseno-y-renders-3d': 'Casa en planos 3D',
  'proyectos-comerciales-y-hoteleros': 'Edificio hotelero'
};

/** Modelo 3D pequeño del servicio. Solo se descarga cuando se acerca a la pantalla. */
function ServiceModel({ slug, fallback }: { slug: string; fallback: Parameters<typeof Photo>[0]['img'] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'load' | 'ready' | 'nogl'>('idle');
  useEffect(() => {
    setState('idle');
    const el = ref.current;
    if (!el) return;
    let ok = false;
    try {
      ok = !!document.createElement('canvas').getContext('webgl2');
    } catch {}
    if (!ok) return setState('nogl');
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setState(s => (s === 'idle' ? 'load' : s));
        io.disconnect();
      }
    }, { rootMargin: '300px' });
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);
  return (
    <figure className="m3d" ref={ref}>
      {state === 'nogl' ? (
        <Photo img={fallback} ratio="4 / 3" />
      ) : (
        <>
          {(state === 'load' || state === 'ready') && (
            <Suspense fallback={null}>
              <Model3D key={slug} slug={slug} onReady={() => setState('ready')} />
            </Suspense>
          )}
          {state !== 'ready' && <div className="m3d-wait">Cargando modelo 3D…</div>}
        </>
      )}
      <figcaption>
        <span className="m3d-tag">3D</span> {MODEL_LABELS[slug] ?? 'Modelo'}
        {state !== 'nogl' && <span className="m3d-hint">Desliza para girar</span>}
      </figcaption>
    </figure>
  );
}

/* ============================ INICIO ============================ */
const HERO_COPY: Record<LayoutKey, string> = {
  casa: 'Casa de un nivel: estructura, muros, cubierta, carpintería y luz.',
  'dos-niveles': 'Segundo piso sobre la estructura existente, con ventanería amplia.',
  campestre: 'Casa campestre con corredor, deck en madera y cubierta para el porche.'
};

function HeroBuild() {
  const [layout, setLayout] = useState<LayoutKey>('casa');
  const label = LAYOUT_OPTIONS.find(o => o.key === layout)!.label;
  return (
    <section className="hero-build">
      <div className="wrap hb-grid">
        <div className="hb-text">
          <p className="eyebrow light">Construcción · Remodelación · Carpintería a medida</p>
          <h1>
            Construimos y terminamos espacios <em>de alto nivel</em> en Medellín
          </h1>
          <p className="lead light">
            Obra, taller propio de carpintería y acabados con un solo responsable, en {AREA.label}.
          </p>
          <p className="hb-ask" id="hb-ask">¿Qué quieres construir?</p>
          <div className="hb-picker" role="radiogroup" aria-labelledby="hb-ask">
            {LAYOUT_OPTIONS.map(o => (
              <button key={o.key} role="radio" aria-checked={layout === o.key} className={layout === o.key ? 'on' : ''} onClick={() => setLayout(o.key)}>
                {o.label}
              </button>
            ))}
          </div>
          <div className="hero-cta">
            <WaButton text="Cotizar tu proyecto" href={wa(`Hola Santiago, quiero cotizar la construcción de una ${label.toLowerCase()}.`)} />
            <Link href="/proyectos/" className="btn btn-ghost-light">
              Ver proyectos <Icon icon={I.ArrowRight01Icon} size={18} />
            </Link>
          </div>
        </div>
        <div className="hb-art">
          <IsoHouse layout={layout} />
          <p className="hb-caption" aria-live="polite">{HERO_COPY[layout]}</p>
        </div>
      </div>
      <div className="wrap">
        <ul className="hero-proof">
          <li><strong>Hotel B</strong><span>carpintería del hotel</span></li>
          <li><strong>Smart Fit</strong><span>detalles finales de obra</span></li>
          <li><strong>Taller propio</strong><span>fabricamos lo que instalamos</span></li>
        </ul>
      </div>
    </section>
  );
}

export function Home() {
  const featured = ['hotel-b', 'gimnasio-spa', 'casa-campestre-llano-grande', 'casa-alto-nivel', 'reforma-bano', 'smart-fit', 'casa-campestre', 'mueble-tv-giratorio'];
  return (
    <>
      <HeroBuild />

      <Clients />

      <section className="section" id="propuesta">
        <div className="wrap split intro">
          <Reveal className="intro-photos">
            <Photo img={img('campestre-sala', 'Sala con ventanería en madera fabricada a medida')} ratio="3 / 4" sizes="(max-width: 760px) 60vw, 26vw" />
            <Photo img={img('taller-enchapadora', 'Taller de Moderno Construcciones')} ratio="3 / 4" sizes="(max-width: 760px) 40vw, 18vw" />
          </Reveal>
          <div>
            <Eyebrow>La propuesta</Eyebrow>
            <h2>Obra y carpintería arquitectónica, en una sola empresa</h2>
            <p className="lead">
              Normalmente una obra necesita un constructor, un carpintero, un enchapador y alguien que los coordine. En {BRAND.short} lo hacemos todo: construimos,
              remodelamos y fabricamos la carpintería en nuestro taller.
            </p>
            <p>
              Nos ocupamos de los problemas que la obra trae para que tengas la tranquilidad de un proceso ordenado y un resultado a la altura de lo que soñaste: cocinas,
              baños, vestieres, escaleras, fachadas y espacios completos, construidos con criterio y detalle.
            </p>
            <Link href="/nosotros/" className="btn btn-ghost">Conócenos <Icon icon={I.ArrowRight01Icon} size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="section alt" id="servicios">
        <div className="wrap">
          <SectionHead eyebrow="Servicios" title="Todo lo que tu proyecto necesita" text="Cada servicio tiene su página con fotos reales de nuestro trabajo." />
          <div className="svc-grid">
            {SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}
          </div>
        </div>
      </section>

      <section className="section" id="proyectos">
        <div className="wrap">
          <div className="sec-head-row">
            <SectionHead eyebrow="Proyectos destacados" title="Obras que ya están en pie" />
            <Link href="/proyectos/" className="btn btn-ghost">Todos los proyectos <Icon icon={I.ArrowRight01Icon} size={18} /></Link>
          </div>
          <div className="prj-masonry">
            {featured.map((s, i) => {
              const p = PROJECTS.find(x => x.slug === s)!;
              return <ProjectCard key={s} p={p} i={i} big={i === 0} />;
            })}
          </div>
        </div>
      </section>

      <Process />

      <section className="section alt">
        <div className="wrap split">
          <div>
            <SectionHead
              eyebrow="Para constructoras y arquitectos"
              title="Tu aliado en carpintería y acabados"
              text="Ejecutamos la carpintería de proyectos hoteleros, comerciales y residenciales con cumplimiento de fechas, calidad repetida y coordinación con tu equipo de obra."
            />
            <ul className="checks">
              <li><Icon icon={I.Tick02Icon} size={20} /> Revisión de planos y cantidades</li>
              <li><Icon icon={I.Tick02Icon} size={20} /> Fabricación en serie en taller propio</li>
              <li><Icon icon={I.Tick02Icon} size={20} /> Instalación con equipo propio</li>
              <li><Icon icon={I.Tick02Icon} size={20} /> Experiencia en hoteles, gimnasios y vivienda</li>
            </ul>
            <Link href="/constructoras/" className="btn btn-dark">Línea constructoras <Icon icon={I.ArrowRight01Icon} size={18} /></Link>
          </div>
          <Reveal className="stack-photos">
            <Photo img={img('hotel-bolivariana-puertas', 'Hall de habitaciones de Hotel B, Medellín')} ratio="3 / 4" sizes="(max-width: 760px) 55vw, 24vw" />
            <Photo img={img('hotelb-cocina', 'Cocineta instalada en Hotel B')} ratio="3 / 4" sizes="(max-width: 760px) 45vw, 20vw" />
          </Reveal>
        </div>
      </section>

      <Workshop />

      <section className="section test-teaser">
        <div className="wrap split">
          <Reveal>
            <Photo img={img('render-cocina-campestre-2', 'Render de cocina campestre')} ratio="16 / 10" sizes="(max-width: 760px) 100vw, 50vw" />
          </Reveal>
          <div>
            <SectionHead eyebrow="Test gratis" title="¿Cuál es tu estilo de diseño interior?" text="Responde 4 preguntas en menos de un minuto y descubre tu estilo. Luego te ayudamos a llevarlo a tu casa." />
            <Link href="/test-de-estilo/" className="btn btn-primary">Comenzar mi test <Icon icon={I.ArrowRight01Icon} size={18} /></Link>
          </div>
        </div>
      </section>

      <FaqSection />
      <BlogTeaser />
      <CtaProject />
      <WebPromo />
    </>
  );
}

function BlogTeaser() {
  if (!POSTS.length) return null;
  return (
    <section className="section alt">
      <div className="wrap">
        <div className="sec-head-row">
          <SectionHead eyebrow="Blog" title="Consejos antes de construir o remodelar" />
          <Link href="/blog/" className="btn btn-ghost">Ver el blog <Icon icon={I.ArrowRight01Icon} size={18} /></Link>
        </div>
        <PostGrid />
      </div>
    </section>
  );
}

function PostGrid() {
  return (
    <div className="post-grid">
      {POSTS.map((p, i) => (
        <Reveal as="article" key={p.slug} className="post-card" delay={i * 60}>
          <Link href={`/blog/${p.slug}/`}>
            <Photo img={img(p.cover, p.title)} ratio="16 / 10" sizes="(max-width: 760px) 100vw, 33vw" />
            <time dateTime={p.date}>{fmtDate(p.date)}</time>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}

const fmtDate = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' });

/* ============================ SERVICIOS ============================ */
export function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Servicios" title="Construcción, remodelación y carpintería a medida" text={`Nueve servicios, un solo equipo. Trabajamos en ${AREA.label}.`} />
      <section className="section">
        <div className="wrap svc-grid">{SERVICES.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
      </section>
      <Process />
      <CtaProject />
    </>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const s = SERVICES.find(x => x.slug === slug);
  if (!s) return <NotFound />;
  const others = SERVICES.filter(x => x.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Servicio" title={s.name} text={s.short} img={s.cover}>
        <div className="hero-cta"><WaButton text={`Cotizar ${s.name.toLowerCase()}`} href={wa(`Hola Santiago, quiero cotizar: ${s.name}.`)} /></div>
      </PageHero>
      <section className="section">
        <div className="wrap split top">
          <div>
            <span className="svc-icon big"><Icon icon={serviceIcon(s.icon)} size={28} /></span>
            <h2>{s.title.split('|')[0]}</h2>
            <p className="lead">{s.intro}</p>
            <h3 className="mini-h">Ideal para</h3>
            <ul className="chips static">{s.forWho.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
          <div className="svc-side">
          <ServiceModel slug={s.slug} fallback={s.cover} />
          <div className="card-box">
            <h3>Qué incluye</h3>
            <ul className="checks">{s.includes.map(x => <li key={x}><Icon icon={I.Tick02Icon} size={20} /> {x}</li>)}</ul>
            <p className="note">Precio: se define al cotizar, según el alcance y los acabados.</p>
            <WaButton text="Pedir cotización" href={wa(`Hola Santiago, quiero cotizar: ${s.name}.`)} />
          </div>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="Trabajo real" title="Fotos de nuestros proyectos" text="Tomadas de obras reales de Moderno Construcciones." />
          <Gallery items={[s.cover, ...s.gallery]} />
        </div>
      </section>
      <RelatedProjects slugs={s.projects} />
      <Process />
      <FaqSection items={s.faqs} title={`Preguntas sobre ${s.name.toLowerCase()}`} />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Más servicios" title="También te puede interesar" />
          <div className="svc-grid">{others.map((o, i) => <ServiceCard key={o.slug} s={o} i={i} />)}</div>
        </div>
      </section>
      <CtaProject />
    </>
  );
}

/* ============================ PROYECTOS ============================ */
const KINDS = ['Todos', 'Hotelero', 'Comercial', 'Residencial', 'Diseño'] as const;

export function ProjectsPage() {
  const [k, setK] = useState<(typeof KINDS)[number]>('Todos');
  const list = PROJECTS.filter(p => k === 'Todos' || p.kind === k);
  return (
    <>
      <PageHero eyebrow="Proyectos" title="Proyectos realizados" text="Hoteles, gimnasios, casas campestres, remodelaciones y diseño. Cada proyecto con lo que hicimos y fotos reales." />
      <section className="section">
        <div className="wrap">
          <div className="filters" role="group" aria-label="Filtrar proyectos">
            {KINDS.map(x => (
              <button key={x} className={x === k ? 'on' : ''} aria-pressed={x === k} onClick={() => setK(x)}>{x}</button>
            ))}
          </div>
          <div className="prj-masonry">{list.map((p, i) => <ProjectCard key={p.slug} p={p} i={i} />)}</div>
        </div>
      </section>
      <Clients />
      <CtaProject />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const p = PROJECTS.find(x => x.slug === slug);
  if (!p) return <NotFound />;
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  return (
    <>
      <PageHero eyebrow={`${p.kind} · ${p.place}`} title={p.name} img={p.cover} />
      <section className="section">
        <div className="wrap split top">
          <div>
            <h2>Sobre el proyecto</h2>
            <p className="lead">{p.summary}</p>
            {p.partner && <p className="partner">{p.partner}</p>}
            <h3 className="mini-h">Servicios</h3>
            <ServiceChips slugs={p.services} />
          </div>
          <div className="card-box">
            <h3>Lo que hicimos</h3>
            <ul className="checks">{p.did.map(x => <li key={x}><Icon icon={I.Tick02Icon} size={20} /> {x}</li>)}</ul>
            <dl className="facts">
              <div><dt>Tipo</dt><dd>{p.kind}</dd></div>
              <div><dt>Ubicación</dt><dd>{p.place}</dd></div>
            </dl>
            {p.instagram && (
              <a className="btn btn-ghost" href={p.instagram} target="_blank" rel="noopener">
                <Icon icon={I.InstagramIcon} size={19} /> Ver en Instagram
              </a>
            )}
          </div>
        </div>
      </section>
      {p.gallery.length > 0 && (
        <section className="section alt">
          <div className="wrap">
            <SectionHead eyebrow="Galería" title="Fotos del proyecto" />
            <Gallery items={[p.cover, ...p.gallery]} />
          </div>
        </section>
      )}
      <section className="section next-prj">
        <div className="wrap">
          <Link href={`/proyectos/${next.slug}/`} className="next-link">
            <span className="eyebrow">Siguiente proyecto</span>
            <strong>{next.name}</strong>
            <Icon icon={I.ArrowRight01Icon} size={28} />
          </Link>
        </div>
      </section>
      <CtaProject />
    </>
  );
}

/* ============================ CONSTRUCTORAS ============================ */
export function BuildersPage() {
  return (
    <>
      <PageHero
        eyebrow="Línea constructoras"
        title="Carpintería y acabados para constructoras y arquitectos"
        text="Diseñadores, arquitectos y constructoras hacen el proyecto; nosotros fabricamos e instalamos la carpintería que necesitan, con fechas que se cumplen."
        img={img('edificio-obra-2', 'Obra de Hotel B en Medellín, con carpintería de Moderno Construcciones')}
      >
        <div className="hero-cta"><WaButton text="Enviar planos para cotizar" href={wa('Hola Santiago, soy de una constructora/estudio de arquitectura y quiero cotizar la carpintería de un proyecto.')} /></div>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Por qué Moderno" title="Lo que una obra grande necesita de su carpintero" />
          <div className="feature-grid">
            {[
              ['Volumen y repetición', 'Cocinetas, closets y puertas en serie con la misma calidad en la habitación 1 y en la 60.'],
              ['Cumplimiento de fechas', 'Sabemos que la fecha de apertura no se mueve. Planeamos taller y obra contra tu cronograma.'],
              ['Coordinación en obra', 'Trabajamos con la dirección de obra y la interventoría, y medimos en sitio antes de fabricar.'],
              ['Un solo responsable', 'Santiago coordina y ejecuta el proyecto de principio a fin. Sabes a quién llamar.']
            ].map(([t, d], i) => (
              <Reveal className="feature" key={t} delay={i * 60}>
                <h3>{t}</h3>
                <p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <SectionHead eyebrow="Experiencia" title="Proyectos con constructoras" />
          <ul className="client-cards">
            {CLIENTS.map(c => <li key={c.name}><strong>{c.name}</strong><span>{c.detail}</span></li>)}
          </ul>
        </div>
      </section>
      <RelatedProjects slugs={['hotel-b', 'smart-fit', 'gimnasio-spa']} title="Proyectos comerciales y hoteleros" />
      <Workshop />
      <section className="section cta-sec">
        <div className="wrap split">
          <SectionHead eyebrow="Cotización para proyectos" title="Cuéntanos de tu obra" text="Tipo de proyecto, ciudad y metros aproximados. Te respondemos por WhatsApp para revisar planos y cantidades." />
          <ProjectForm defaultType="Proyecto comercial u hotelero" />
        </div>
      </section>
    </>
  );
}

/* ============================ TALLER ============================ */
export function WorkshopPage() {
  return (
    <>
      <PageHero eyebrow="Taller y capacidades" title="Nuestro taller de carpintería en Medellín" text="Aquí nace cada vestier, cocina y mueble que instalamos." img={img('taller-enchapadora', 'Equipo de Moderno Construcciones en el taller')} />
      <Workshop full />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Del taller a la obra" title="Así se ve el proceso" />
          <Gallery
            items={[
              img('taller-banco', 'Armado de piezas en el taller'),
              img('taller-2', 'Zona de corte del taller'),
              img('taller-3', 'Piezas listas para despacho'),
              img('instalacion-mueble', 'Instalación de mueble en obra'),
              img('hotelb-cocina', 'Cocineta terminada en Hotel B'),
              img('campestre-puerta', 'Puerta en madera instalada'),
              img('casa-premium-vestier', 'Vestier terminado'),
              img('santiago-obra', 'Santiago Ramírez en obra')
            ]}
          />
        </div>
      </section>
      <Process />
      <CtaProject />
    </>
  );
}

/* ============================ NOSOTROS ============================ */
export function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Nosotros" title="Criterio moderno, expertos en carpintería" text="Obras hechas con criterio, detalle y compromiso." />
      <section className="section">
        <div className="wrap split">
          <Reveal className="about-photo">
            <Photo img={img('santiago-2', `${BRAND.owner}, de Moderno Construcciones`)} ratio="4 / 5" sizes="(max-width: 760px) 100vw, 40vw" />
          </Reveal>
          <div>
            <Eyebrow>Quiénes somos</Eyebrow>
            <h2>Construimos, remodelamos y fabricamos</h2>
            <p className="lead">
              {BRAND.name} es una empresa de Medellín liderada por {BRAND.owner}, {BRAND.role.toLowerCase()}. Hacemos remodelación, construcción, carpintería, acabados y
              soluciones técnicas para hogares, empresas y constructoras.
            </p>
            <p>
              Nuestra experiencia en gestión de construcción comercial y modernización de espacios nos permite cuidar y asesorar la inversión de cada cliente. Trabajamos en
              casas campestres en el Oriente Antioqueño, apartamentos y oficinas en Medellín, y proyectos hoteleros y comerciales junto a constructoras aliadas.
            </p>
            <ul className="values">
              <li><strong>Criterio</strong><span>Cada decisión de diseño y obra tiene una razón.</span></li>
              <li><strong>Detalle</strong><span>Los acabados se ven y se tocan todos los días.</span></li>
              <li><strong>Compromiso</strong><span>Un solo responsable, de principio a fin.</span></li>
            </ul>
          </div>
        </div>
      </section>
      <Clients />
      <Workshop />
      <Process />
      <CtaProject />
    </>
  );
}

/* ============================ TEST DE ESTILO ============================ */
export function StyleTestPage() {
  const [answers, setAnswers] = useState<string[]>([]);
  const step = answers.length;
  const done = step >= STYLE_TEST.questions.length;
  const result = (() => {
    if (!done) return null;
    const c: Record<string, number> = {};
    answers.forEach(a => (c[a] = (c[a] || 0) + 1));
    const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0][0];
    return STYLE_TEST.results[top];
  })();
  return (
    <>
      <PageHero eyebrow="Test gratis" title="¿Cuál es tu estilo de diseño interior?" text="4 preguntas, menos de un minuto." />
      <section className="section">
        <div className="wrap narrow">
          {!done ? (
            <div className="quiz" aria-live="polite">
              <div className="quiz-bar" aria-hidden="true"><span style={{ transform: `scaleX(${step / STYLE_TEST.questions.length})` }} /></div>
              <p className="quiz-step">Pregunta {step + 1} de {STYLE_TEST.questions.length}</p>
              <h2>{STYLE_TEST.questions[step].q}</h2>
              <div className="quiz-opts">
                {STYLE_TEST.questions[step].options.map(o => (
                  <button key={o.t} onClick={() => setAnswers(a => [...a, o.s])}>{o.t}</button>
                ))}
              </div>
              {step > 0 && <button className="link-btn" onClick={() => setAnswers(a => a.slice(0, -1))}>← Volver</button>}
            </div>
          ) : (
            result && (
              <div className="quiz-result">
                <Photo img={result.image} ratio="16 / 9" sizes="(max-width: 760px) 100vw, 720px" />
                <p className="eyebrow">Tu estilo es</p>
                <h2>{result.name}</h2>
                <p className="lead">{result.d}</p>
                <div className="hero-cta">
                  <WaButton text="Quiero mi espacio así" href={wa(`Hola Santiago, hice el test de estilo y me salió "${result.name}". Quiero cotizar mi proyecto.`)} />
                  <button className="btn btn-ghost" onClick={() => setAnswers([])}>Repetir el test</button>
                </div>
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}

/* ============================ BLOG ============================ */
export function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Consejos para construir y remodelar" text="Lo que aprendimos en obra, explicado sin tecnicismos." />
      <section className="section">
        <div className="wrap">{POSTS.length ? <PostGrid /> : <p className="lead">Muy pronto publicaremos nuestros primeros artículos.</p>}</div>
      </section>
      <CtaProject />
    </>
  );
}

export function PostPage({ slug }: { slug: string }) {
  const p = POSTS.find(x => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <>
      <PageHero eyebrow={`Blog · ${fmtDate(p.date)}`} title={p.title} text={p.description} img={img(p.cover, p.title)} />
      <article className="section">
        <div className="wrap narrow prose">
          {p.body.map((b, i) => (
            <div key={i}>
              {b.h && <h2>{b.h}</h2>}
              {b.p && <p>{b.p}</p>}
              {b.list && <ul>{b.list.map(x => <li key={x}>{x}</li>)}</ul>}
            </div>
          ))}
          <div className="post-cta">
            <p><strong>¿Tienes un proyecto en mente?</strong> Escríbenos y te asesoramos sin compromiso.</p>
            <WaButton />
          </div>
        </div>
      </article>
    </>
  );
}

/* ============================ CONTACTO ============================ */
export function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contacto" title="Cotiza tu proyecto" text="La forma más rápida es WhatsApp. Te respondemos y agendamos la visita." />
      <section className="section">
        <div className="wrap split top">
          <div className="contact-info">
            <a className="ci" href={WA_DEFAULT} target="_blank" rel="noopener">
              <Icon icon={I.WhatsappIcon} size={26} />
              <span><strong>WhatsApp</strong>{BRAND.phoneLabel}</span>
            </a>
            <a className="ci" href={BRAND.instagram} target="_blank" rel="noopener">
              <Icon icon={I.InstagramIcon} size={26} />
              <span><strong>Instagram</strong>{BRAND.instagramUser}</span>
            </a>
            <div className="ci">
              <Icon icon={I.Location01Icon} size={26} />
              <span><strong>Zona de trabajo</strong>{AREA.label}</span>
            </div>
            <p className="muted">Trabajamos en {AREA.cities.join(', ')}.</p>
          </div>
          <ProjectForm />
        </div>
      </section>
      <WebPromo />
    </>
  );
}

export function NotFound() {
  return (
    <PageHero eyebrow="Error 404" title="Esta página no existe" text="Puede que el enlace haya cambiado.">
      <div className="hero-cta">
        <Link href="/" className="btn btn-primary">Volver al inicio</Link>
      </div>
    </PageHero>
  );
}


