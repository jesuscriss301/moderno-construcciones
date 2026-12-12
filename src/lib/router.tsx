import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, ''); // '' o '/moderno-construcciones'

/** Ruta interna ('/servicios/x/') → URL real con la base */
export const to = (path: string) => `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
/** Archivo de public/ ('img/x.webp') → URL real */
export const asset = (p: string) => `${BASE}/${p.replace(/^\//, '')}`;

const norm = (p: string) => {
  let s = p.startsWith(BASE) ? p.slice(BASE.length) : p;
  if (!s.startsWith('/')) s = `/${s}`;
  if (!s.endsWith('/')) s += '/';
  return s;
};

const Ctx = createContext<{ path: string; go: (p: string) => void }>({ path: '/', go: () => {} });
export const usePath = () => useContext(Ctx);

export function Router({ initial, children }: { initial: string; children: ReactNode }) {
  const [path, setPath] = useState(norm(initial));
  useEffect(() => {
    const onPop = () => setPath(norm(location.pathname));
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, []);
  const go = (p: string) => {
    const [clean, hash] = p.split('#');
    const n = norm(clean);
    if (n !== path) {
      history.pushState(null, '', to(n) + (hash ? `#${hash}` : ''));
      setPath(n);
    }
    requestAnimationFrame(() => {
      const el = hash ? document.getElementById(hash) : null;
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else if (n !== path) scrollTo({ top: 0 });
    });
  };
  return <Ctx.Provider value={{ path, go }}>{children}</Ctx.Provider>;
}

/** Enlace interno sin recargar la página */
export function Link({ href, children, onClick, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { go } = usePath();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    go(href);
  };
  return (
    <a href={to(href)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
