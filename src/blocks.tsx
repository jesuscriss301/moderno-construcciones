/** Bloques que se repiten en varias páginas */
import { useState, type FormEvent } from 'react';
import { AREA, BRAND, CLIENTS, EASYPRO, FAQS, PROCESS, PROJECTS, SERVICES, WORKSHOP, wa } from './config';
import { Faq, I, Icon, Photo, Reveal, SectionHead, WaButton } from './components';
import { Link } from './lib/router';

export function Process() {
  return (
    <section className="section" id="proceso">
      <div className="wrap">
        <SectionHead eyebrow="Cómo trabajamos" title="Un solo responsable, de la idea a la entrega" text="Así acompañamos cada proyecto, desde una cocina hasta un hotel." />
        <ol className="process">
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.t} delay={i * 70}>
              <span className="step-n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Clients() {
  return (
    <section className="clients" aria-label="Proyectos en los que hemos participado">
      <div className="wrap clients-row">
        <p>Han confiado en nuestro trabajo</p>
        <ul>
          {CLIENTS.map(c => (
            <li key={c.name}>
              <strong>{c.name}</strong>
              <span>{c.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Workshop({ full = false }: { full?: boolean }) {
  return (
    <section className="section dark" id="taller">
      <div className="wrap split">
        <div>
          <SectionHead
            eyebrow="Nuestro taller"
            title={<>Fabricamos lo que instalamos</>}
            text="La diferencia entre un contratista y una empresa está en la capacidad propia. Tenemos taller, maquinaria y equipo de instalación."
          />
          <ul className="ws-points">
            {WORKSHOP.points.map(p => (
              <li key={p.t}>
                <Icon icon={I.Tick02Icon} size={20} />
                <div>
                  <strong>{p.t}</strong>
                  <span>{p.d}</span>
                </div>
              </li>
            ))}
          </ul>
          {!full && (
            <Link href="/taller/" className="btn btn-ghost-light">
              Conoce el taller <Icon icon={I.ArrowRight01Icon} size={18} />
            </Link>
          )}
        </div>
        <div className="ws-photos">
          {WORKSHOP.photos.map((p, i) => (
            <Reveal key={p.src} delay={i * 60}>
              <Photo img={p} ratio="3 / 4" sizes="(max-width: 760px) 50vw, 22vw" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ items = FAQS, title = 'Preguntas frecuentes' }: { items?: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="section" id="preguntas">
      <div className="wrap narrow">
        <SectionHead eyebrow="Resolvemos tus dudas" title={title} center />
        <Faq items={items} />
      </div>
    </section>
  );
}

const TYPES = ['Construcción de casa', 'Remodelación', 'Carpintería a medida', 'Cocina', 'Baño', 'Espejos LED', 'Proyecto comercial u hotelero', 'Otro'];
const BUDGETS = ['Aún no lo sé', 'Menos de $20 millones', '$20 a $60 millones', '$60 a $150 millones', 'Más de $150 millones'];

/** Formulario de proyecto: arma el mensaje y abre WhatsApp. No guarda datos. */
export function ProjectForm({ compact = false, defaultType = '' }: { compact?: boolean; defaultType?: string }) {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) || '').trim();
    const lines = [
      `Hola Santiago, quiero cotizar un proyecto con ${BRAND.name}.`,
      `• Nombre: ${v('nombre')}`,
      `• Tipo de proyecto: ${v('tipo')}`,
      `• Ciudad o sector: ${v('ciudad')}`,
      v('area') && `• Área aproximada: ${v('area')} m²`,
      v('fecha') && `• ¿Para cuándo?: ${v('fecha')}`,
      v('presupuesto') && `• Presupuesto: ${v('presupuesto')}`,
      v('mensaje') && `• Detalles: ${v('mensaje')}`
    ].filter(Boolean);
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    setSent(true);
  };
  return (
    <form className={`pform ${compact ? 'compact' : ''}`} onSubmit={submit}>
      <div className="field">
        <label htmlFor="f-nombre">Nombre</label>
        <input id="f-nombre" name="nombre" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="f-tipo">Tipo de proyecto</label>
        <select id="f-tipo" name="tipo" required defaultValue={defaultType}>
          <option value="" disabled>Elige una opción</option>
          {TYPES.map(t => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-ciudad">Ciudad o sector</label>
        <input id="f-ciudad" name="ciudad" required placeholder="Ej. El Poblado, Llano Grande" />
      </div>
      <div className="field">
        <label htmlFor="f-area">Área aproximada (m²) <span className="opt">opcional</span></label>
        <input id="f-area" name="area" inputMode="numeric" />
      </div>
      {!compact && (
        <>
          <div className="field">
            <label htmlFor="f-fecha">¿Para cuándo lo necesitas? <span className="opt">opcional</span></label>
            <select id="f-fecha" name="fecha" defaultValue="">
              <option value="">Sin definir</option>
              <option>Lo antes posible</option>
              <option>En 1 a 3 meses</option>
              <option>En más de 3 meses</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-presupuesto">Presupuesto estimado <span className="opt">opcional</span></label>
            <select id="f-presupuesto" name="presupuesto" defaultValue="">
              <option value="">Prefiero no decirlo</option>
              {BUDGETS.map(b => <option key={b}>{b}</option>)}
            </select>
          </div>
        </>
      )}
      <div className="field full">
        <label htmlFor="f-mensaje">Cuéntanos tu idea <span className="opt">opcional</span></label>
        <textarea id="f-mensaje" name="mensaje" rows={3} />
      </div>
      <div className="full form-foot">
        <button className="btn btn-primary" type="submit">
          <Icon icon={I.WhatsappIcon} size={19} /> Enviar por WhatsApp
        </button>
        <p className="hint" aria-live="polite">
          {sent ? '¡Listo! Se abrió WhatsApp con tu mensaje. Solo dale enviar.' : 'Se abre WhatsApp con tu mensaje listo. No guardamos tus datos.'}
        </p>
      </div>
    </form>
  );
}

export function CtaProject() {
  return (
    <section className="section cta-sec" id="cotizar">
      <div className="wrap split">
        <div>
          <SectionHead
            eyebrow="¿Tienes un proyecto?"
            title="Cuéntanos qué quieres construir"
            text={`Respondemos por WhatsApp y agendamos la visita. Trabajamos en ${AREA.label}.`}
          />
          <div className="cta-alt">
            <WaButton text="Agendar una visita" href={wa('Hola Santiago, quiero agendar una visita para mi proyecto.')} variant="dark" />
            <a className="btn btn-ghost" href={BRAND.instagram} target="_blank" rel="noopener">
              <Icon icon={I.InstagramIcon} size={19} /> Ver Instagram
            </a>
          </div>
        </div>
        <ProjectForm />
      </div>
    </section>
  );
}

export function RelatedProjects({ slugs, title = 'Proyectos relacionados' }: { slugs: string[]; title?: string }) {
  const list = slugs.map(s => PROJECTS.find(p => p.slug === s)).filter(Boolean) as typeof PROJECTS;
  if (!list.length) return null;
  return (
    <section className="section alt">
      <div className="wrap">
        <SectionHead eyebrow="Trabajo real" title={title} />
        <div className="prj-grid">
          {list.map((p, i) => (
            <Reveal as="article" key={p.slug} className="prj-mini" delay={i * 60}>
              <Link href={`/proyectos/${p.slug}/`}>
                <Photo img={p.cover} ratio="4 / 3" sizes="(max-width: 760px) 100vw, 33vw" />
                <span className="chip">{p.kind}</span>
                <h3>{p.name}</h3>
                <p>{p.place}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceChips({ slugs }: { slugs: string[] }) {
  return (
    <ul className="chips">
      {slugs.map(s => {
        const sv = SERVICES.find(x => x.slug === s);
        return sv ? <li key={s}><Link href={`/servicios/${s}/`}>{sv.name}</Link></li> : null;
      })}
    </ul>
  );
}

export function PageHero({ eyebrow, title, text, img, children }: { eyebrow: string; title: string; text?: string; img?: Parameters<typeof Photo>[0]['img']; children?: React.ReactNode }) {
  return (
    <section className={`page-hero ${img ? 'with-img' : ''}`}>
      {img && <Photo img={img} eager className="ph-bg" sizes="100vw" />}
      <div className="wrap ph-inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function WebPromo() {
  const href = `https://wa.me/${EASYPRO.whatsapp}?text=${encodeURIComponent('Hola EasyPro, vi la web de Moderno Construcciones y quiero una para mi negocio.')}`;
  return (
    <section className="webpromo" aria-label="Páginas web para negocios">
      <div className="wrap wp-row">
        <div>
          <p className="eyebrow">¿Tienes un negocio?</p>
          <h2>No te olvides de tu web</h2>
          <p>Una web como esta te hace ver profesional, aparece en Google y en las respuestas de la IA, y lleva clientes directo a tu WhatsApp.</p>
        </div>
        <div className="wp-actions">
          <a className="btn btn-primary" href={EASYPRO.url} target="_blank" rel="noopener">Conoce EasyPro Digital</a>
          <a className="btn btn-ghost-light" href={href} target="_blank" rel="noopener"><Icon icon={I.WhatsappIcon} size={19} /> Escríbenos</a>
        </div>
      </div>
    </section>
  );
}
