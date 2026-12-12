import { useEffect, useRef, useState, type ReactNode } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  WhatsappIcon, InstagramIcon, Menu01Icon, Cancel01Icon, ArrowRight01Icon, ArrowUpRight01Icon, Home01Icon, Hammer01Icon,
  RulerIcon, ChefHatIcon, Bathtub01Icon, BulbIcon, PaintBoardIcon, CubeIcon, Building03Icon, Location01Icon, Call02Icon, Tick02Icon,
  PlusSignIcon
} from '@hugeicons/core-free-icons';
import { BRAND, NAV, SERVICES, WA_DEFAULT, AREA, type Img, type Project, type Service } from './config';
import { Link, asset, usePath } from './lib/router';

export const Icon = ({ icon, size = 20, className }: { icon: typeof WhatsappIcon; size?: number; className?: string }) => (
  <HugeiconsIcon icon={icon} size={size} strokeWidth={1.6} className={className} aria-hidden="true" />
);
export const I = { WhatsappIcon, InstagramIcon, ArrowRight01Icon, ArrowUpRight01Icon, Location01Icon, Call02Icon, Tick02Icon, PlusSignIcon };

const SERVICE_ICONS: Record<string, typeof WhatsappIcon> = {
  home: Home01Icon, hammer: Hammer01Icon, ruler: RulerIcon, chef: ChefHatIcon, bath: Bathtub01Icon, bulb: BulbIcon, paint: PaintBoardIcon, cube: CubeIcon, building: Building03Icon
};
export const serviceIcon = (k: string) => SERVICE_ICONS[k] ?? Home01Icon;

/** Logo recreado en SVG (el original solo existe como foto de perfil de Instagram) */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <svg className="logo" viewBox="0 0 220 56" role="img" aria-label="Moderno Construcciones">
      <text x="0" y="34" fontFamily="Montserrat Variable, Montserrat, sans-serif" fontWeight="800" fontSize="34" textLength="176" lengthAdjust="spacingAndGlyphs">
        <tspan fill="var(--brand)" fontSize="40">M</tspan>
        <tspan fill={light ? '#fff' : 'var(--ink)'}>ODERNO</tspan>
      </text>
      <rect x="0" y="39" width="186" height="3.4" fill="var(--brand)" />
      <rect x="184" y="31" width="14" height="14" fill="var(--brand)" />
      <text x="42" y="54" fontFamily="Montserrat Variable, Montserrat, sans-serif" fontWeight="500" fontSize="10.5" letterSpacing="1.6" fill={light ? 'rgba(255,255,255,.8)' : '#555'}>
        CONSTRUCCIONES
      </text>
    </svg>
  );
}

/** Foto con tamaño reservado (sin saltos de diseño) */
export function Photo({ img, ratio, eager, className, sizes = '(max-width: 760px) 100vw, 50vw' }: { img: Img; ratio?: string; eager?: boolean; className?: string; sizes?: string }) {
  return (
    <img
      className={className}
      src={asset(img.src)}
      alt={img.alt}
      width={img.w}
      height={img.h}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      style={{ aspectRatio: ratio ?? `${img.w} / ${img.h}`, objectPosition: img.pos }}
    />
  );
}

/** Aparece suavemente al entrar en pantalla (se desactiva con "reducir movimiento") */
export function Reveal({ children, as: Tag = 'div', className = '', delay = 0 }: { children: ReactNode; as?: 'div' | 'section' | 'li' | 'article'; className?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false); // en el HTML pre-renderizado todo se ve
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92) return; // ya visible: no animar
    setArmed(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const cls = `${className} ${armed ? 'reveal' : ''} ${shown ? 'in' : ''}`.trim();
  return (
    // @ts-expect-error ref genérico
    <Tag ref={ref} className={cls} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>
      {children}
    </Tag>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export function WaButton({ text = 'Cotizar por WhatsApp', href = WA_DEFAULT, variant = 'primary' }: { text?: string; href?: string; variant?: 'primary' | 'ghost' | 'dark' }) {
  return (
    <a className={`btn btn-${variant}`} href={href} target="_blank" rel="noopener">
      <Icon icon={WhatsappIcon} size={19} /> {text}
    </a>
  );
}

export function Nav() {
  const { path } = usePath();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(scrollY > 24);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);
  const solid = scrolled || path !== '/' || open;
  return (
    <header className={`nav ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <div className="wrap nav-row">
        <Link href="/" className="nav-logo" aria-label="Inicio — Moderno Construcciones">
          <Logo light={!solid} />
        </Link>
        <nav aria-label="Principal" className="nav-links">
          <div className="dd">
            <Link href="/servicios/" aria-current={path.startsWith('/servicios') ? 'page' : undefined}>Servicios</Link>
            <div className="dd-menu">
              {SERVICES.map(s => (
                <Link key={s.slug} href={`/servicios/${s.slug}/`}>
                  <Icon icon={serviceIcon(s.icon)} size={18} /> {s.name}
                </Link>
              ))}
            </div>
          </div>
          {NAV.slice(1).map(n => (
            <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? 'page' : undefined}>
              {n.label}
            </Link>
          ))}
        </nav>
        <a className="btn btn-primary nav-cta" href={WA_DEFAULT} target="_blank" rel="noopener">
          Cotizar
        </a>
        <button className="burger" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
          <Icon icon={open ? Cancel01Icon : Menu01Icon} size={24} />
        </button>
      </div>
      <div className="mobile-menu" hidden={!open}>
        <div className="wrap">
          <Link href="/">Inicio</Link>
          {NAV.map(n => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
          <Link href="/test-de-estilo/">Test de estilo</Link>
          <WaButton />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p className="muted-light">{BRAND.tagline} en {AREA.label}.</p>
          <div className="footer-social">
            <a href={BRAND.instagram} target="_blank" rel="noopener" aria-label="Instagram de Moderno Construcciones"><Icon icon={InstagramIcon} /></a>
            <a href={WA_DEFAULT} target="_blank" rel="noopener" aria-label="WhatsApp de Moderno Construcciones"><Icon icon={WhatsappIcon} /></a>
          </div>
        </div>
        <div>
          <h3>Servicios</h3>
          <ul>{SERVICES.map(s => <li key={s.slug}><Link href={`/servicios/${s.slug}/`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h3>Empresa</h3>
          <ul>
            {NAV.slice(1).map(n => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
            <li><Link href="/test-de-estilo/">Test de estilo</Link></li>
          </ul>
        </div>
        <div>
          <h3>Contacto</h3>
          <ul className="contact-list">
            <li><Icon icon={Call02Icon} size={18} /> <a href={WA_DEFAULT} target="_blank" rel="noopener">{BRAND.phoneLabel}</a></li>
            <li><Icon icon={Location01Icon} size={18} /> {AREA.label}</li>
            <li><Icon icon={InstagramIcon} size={18} /> <a href={BRAND.instagram} target="_blank" rel="noopener">{BRAND.instagramUser}</a></li>
          </ul>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Moderno Construcciones. Medellín, Colombia.</span>
        <span>
          <a href={asset('politica-de-privacidad/')}>Privacidad</a> · <a href={asset('politica-de-cookies/')}>Cookies</a> · Web hecha por{' '}
          <a href="https://easyprodigital.com" target="_blank" rel="noopener">EasyPro Digital</a>
        </span>
      </div>
    </footer>
  );
}

export function WaFloat() {
  return (
    <a className="wa-float" href={WA_DEFAULT} target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
      <Icon icon={WhatsappIcon} size={28} />
    </a>
  );
}

export function ServiceCard({ s, i = 0 }: { s: Service; i?: number }) {
  return (
    <Reveal as="article" className="svc-card" delay={(i % 3) * 60}>
      <Link href={`/servicios/${s.slug}/`} className="svc-link">
        <div className="svc-img"><Photo img={s.cover} ratio="4 / 3" sizes="(max-width: 760px) 100vw, 33vw" /></div>
        <div className="svc-body">
          <span className="svc-icon"><Icon icon={serviceIcon(s.icon)} size={22} /></span>
          <h3>{s.name}</h3>
          <p>{s.short}</p>
          <span className="more">Ver servicio <Icon icon={ArrowRight01Icon} size={16} /></span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProjectCard({ p, i = 0, big = false }: { p: Project; i?: number; big?: boolean }) {
  return (
    <Reveal as="article" className={`prj-card ${big ? 'big' : ''}`} delay={(i % 3) * 60}>
      <Link href={`/proyectos/${p.slug}/`} className="prj-link">
        <Photo img={p.cover} ratio={big ? '16 / 11' : '4 / 5'} sizes="(max-width: 760px) 100vw, 40vw" />
        <div className="prj-over">
          <span className="chip">{p.kind}</span>
          <h3>{p.name}</h3>
          <p>{p.place}</p>
        </div>
      </Link>
    </Reveal>
  );
}

export function SectionHead({ eyebrow, title, text, center }: { eyebrow?: string; title: ReactNode; text?: ReactNode; center?: boolean }) {
  return (
    <div className={`sec-head ${center ? 'center' : ''}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map(f => (
        <details key={f.q}>
          <summary>
            {f.q}
            <Icon icon={PlusSignIcon} size={20} className="faq-plus" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Gallery({ items }: { items: Img[] }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen(o => (o === null ? o : (o + 1) % items.length));
      if (e.key === 'ArrowLeft') setOpen(o => (o === null ? o : (o - 1 + items.length) % items.length));
    };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open, items.length]);
  if (!items.length) return null;
  // Distribución sin huecos: con 5, 9, 13 fotos la primera ocupa 2x2; con 3 o 6, tres columnas; con 2, dos.
  const n = items.length;
  const layout = n % 4 === 1 && n > 1 ? 'g-feature' : n % 3 === 0 && n % 4 !== 0 ? 'g-3' : n === 2 ? 'g-2' : '';
  return (
    <>
      <div className={`gallery ${layout}`}>
        {items.map((g, i) => (
          <button key={g.src + i} className="g-item" onClick={() => setOpen(i)} aria-label={`Ampliar foto: ${g.alt}`}>
            <Photo img={g} ratio="1 / 1" sizes="(max-width: 760px) 50vw, 25vw" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={items[open].alt} onClick={() => setOpen(null)}>
          <img src={asset(items[open].src)} alt={items[open].alt} />
          <p>{items[open].alt}</p>
          <button className="lb-close" aria-label="Cerrar" onClick={() => setOpen(null)}><Icon icon={Cancel01Icon} size={26} /></button>
        </div>
      )}
    </>
  );
}
