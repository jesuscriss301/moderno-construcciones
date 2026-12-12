/**
 * Casa isométrica que se arma por módulos (diseño propio, solo SVG + CSS, sin librerías).
 * Cada módulo cae a su lugar al cargar; al cambiar de opción, los módulos se mueven,
 * aparecen o desaparecen con una transición que se puede interrumpir en cualquier momento.
 */
export type LayoutKey = 'casa' | 'dos-niveles' | 'campestre';

type Opening = { face: 'L' | 'R'; u: number; v: number; w: number; h: number; type: 'win' | 'door' };
type Mod = { id: string; w: number; d: number; h: number; kind: 'mass' | 'slab' | 'post' | 'ground'; openings?: Opening[] };
type Pos = { x: number; y: number; z: number };

const S = 30; // px por unidad
const C = 0.866;
const p = (x: number, y: number, z: number) => [(x - y) * C * S, (x + y) * 0.5 * S - z * S] as const;
const pts = (a: (readonly [number, number])[]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');

/** Módulos (tamaño fijo). La posición depende de la opción elegida. */
const MODS: Mod[] = [
  { id: 'base', w: 12, d: 10, h: 0.35, kind: 'ground' },
  {
    id: 'main', w: 5, d: 6, h: 3.1, kind: 'mass',
    openings: [
      { face: 'L', u: 0.7, v: 0, w: 1.1, h: 2.3, type: 'door' },
      { face: 'L', u: 2.4, v: 1, w: 1.9, h: 1.3, type: 'win' },
      { face: 'R', u: 1.2, v: 1, w: 1.4, h: 1.3, type: 'win' },
      { face: 'R', u: 3.6, v: 1, w: 1.4, h: 1.3, type: 'win' }
    ]
  },
  { id: 'side', w: 3.4, d: 4, h: 2.5, kind: 'mass', openings: [{ face: 'L', u: 0.5, v: 0.4, w: 2.4, h: 1.7, type: 'win' }, { face: 'R', u: 1.2, v: 0.9, w: 1.6, h: 1.1, type: 'win' }] },
  { id: 'roof-side', w: 4, d: 4.6, h: 0.3, kind: 'slab' },
  { id: 'upper', w: 5, d: 4.2, h: 2.7, kind: 'mass', openings: [{ face: 'L', u: 0.6, v: 0.7, w: 3.8, h: 1.6, type: 'win' }, { face: 'R', u: 1.4, v: 0.8, w: 1.4, h: 1.2, type: 'win' }] },
  { id: 'roof-main', w: 5.8, d: 6.8, h: 0.35, kind: 'slab' },
  { id: 'deck', w: 5, d: 2.6, h: 0.25, kind: 'slab' },
  { id: 'post-1', w: 0.3, d: 0.3, h: 2.7, kind: 'post' },
  { id: 'post-2', w: 0.3, d: 0.3, h: 2.7, kind: 'post' },
  { id: 'porch', w: 5.6, d: 3, h: 0.25, kind: 'slab' }
];

const B = 0.35; // altura de la placa base
const LAYOUTS: Record<LayoutKey, Record<string, Pos>> = {
  casa: {
    base: { x: -6, y: -5, z: 0 },
    main: { x: -4.5, y: -3.5, z: B },
    side: { x: 0.5, y: -1.5, z: B },
    'roof-side': { x: 0.3, y: -1.8, z: B + 2.5 },
    'roof-main': { x: -4.9, y: -3.9, z: B + 3.1 }
  },
  'dos-niveles': {
    base: { x: -6, y: -5, z: 0 },
    main: { x: -4.5, y: -3.5, z: B },
    side: { x: 0.5, y: -1.5, z: B },
    'roof-side': { x: 0.3, y: -1.8, z: B + 2.5 },
    upper: { x: -4.5, y: -3.5, z: B + 3.1 },
    'roof-main': { x: -4.9, y: -3.9, z: B + 5.8 }
  },
  campestre: {
    base: { x: -6, y: -5, z: 0 },
    main: { x: -4.5, y: -4.6, z: B },
    side: { x: 0.5, y: -2.6, z: B },
    'roof-side': { x: 0.3, y: -2.9, z: B + 2.5 },
    'roof-main': { x: -4.9, y: -5, z: B + 3.1 },
    deck: { x: -4.5, y: 1.4, z: B },
    'post-1': { x: -4.3, y: 3.6, z: B + 0.25 },
    'post-2': { x: 0.2, y: 3.6, z: B + 0.25 },
    porch: { x: -4.8, y: 1.2, z: B + 2.95 }
  }
};

export const LAYOUT_OPTIONS: { key: LayoutKey; label: string }[] = [
  { key: 'casa', label: 'Casa' },
  { key: 'dos-niveles', label: 'Dos niveles' },
  { key: 'campestre', label: 'Campestre' }
];

/* Colores (oscuro con líneas finas, madera y luz ámbar) */
const FILL = { top: '#34302a', left: '#24211d', right: '#1a1815', slabTop: '#3d3832', wood: '#8a5d32', woodSide: '#6b4626' };

function Box({ m }: { m: Mod }) {
  const { w, d, h } = m;
  const top = [p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)];
  const left = [p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)];
  const right = [p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)];
  const isGround = m.kind === 'ground';
  const wood = m.id === 'deck' || m.kind === 'post';
  return (
    <>
      <polygon points={pts(left)} fill={isGround ? '#191714' : wood ? FILL.woodSide : FILL.left} className="iso-edge" />
      <polygon points={pts(right)} fill={isGround ? '#121110' : wood ? FILL.woodSide : FILL.right} className="iso-edge" />
      <polygon points={pts(top)} fill={isGround ? '#1f1d1a' : wood ? FILL.wood : m.kind === 'slab' ? FILL.slabTop : FILL.top} className="iso-edge" />
      {isGround && <GroundGrid w={w} d={d} h={h} />}
      {m.openings?.map((o, i) => {
        const q = (u: number, v: number) => (o.face === 'L' ? p(u, d, v) : p(w, u, v));
        const poly = [q(o.u, o.v), q(o.u + o.w, o.v), q(o.u + o.w, o.v + o.h), q(o.u, o.v + o.h)];
        return <polygon key={i} points={pts(poly)} className={o.type === 'door' ? 'iso-door' : 'iso-win'} style={{ animationDelay: `${900 + i * 120}ms` }} />;
      })}
    </>
  );
}

function GroundGrid({ w, d, h }: { w: number; d: number; h: number }) {
  const lines = [];
  for (let i = 1; i < w; i++) lines.push(<line key={`x${i}`} x1={p(i, 0, h)[0]} y1={p(i, 0, h)[1]} x2={p(i, d, h)[0]} y2={p(i, d, h)[1]} />);
  for (let j = 1; j < d; j++) lines.push(<line key={`y${j}`} x1={p(0, j, h)[0]} y1={p(0, j, h)[1]} x2={p(w, j, h)[0]} y2={p(w, j, h)[1]} />);
  return <g className="iso-grid">{lines}</g>;
}

export function IsoHouse({ layout }: { layout: LayoutKey }) {
  const pos = LAYOUTS[layout];
  // Orden de pintado: primero lo de atrás y abajo
  const order = [...MODS].sort((a, b) => {
    const pa = pos[a.id] ?? LAYOUTS.campestre[a.id] ?? LAYOUTS['dos-niveles'][a.id];
    const pb = pos[b.id] ?? LAYOUTS.campestre[b.id] ?? LAYOUTS['dos-niveles'][b.id];
    if (a.kind === 'ground') return -1;
    if (b.kind === 'ground') return 1;
    const da = pa.z * 4 + pa.x + a.w / 2 + pa.y + a.d / 2;
    const db = pb.z * 4 + pb.x + b.w / 2 + pb.y + b.d / 2;
    return da - db;
  });
  return (
    <svg className="iso" viewBox="-300 -290 600 460" role="img" aria-label={`Ilustración de una ${LAYOUT_OPTIONS.find(o => o.key === layout)?.label.toLowerCase()} que se arma por módulos`}>
      <line className="iso-cable" x1={p(-2, -1, 14)[0]} y1="-290" x2={p(-2, -1, 14)[0]} y2={p(-2, -1, 10)[1]} />
      {order.map((m, i) => {
        const here = pos[m.id];
        const ref = here ?? LAYOUTS.campestre[m.id] ?? LAYOUTS['dos-niveles'][m.id];
        const [tx, ty] = p(ref.x, ref.y, ref.z);
        return (
          <g
            key={m.id}
            className={`iso-mod ${here ? 'on' : 'off'}`}
            style={{ transform: `translate(${tx.toFixed(1)}px, ${(ty - (here ? 0 : 40)).toFixed(1)}px)`, transitionDelay: here ? `${i * 55}ms` : '0ms' }}
          >
            <g className="iso-drop" style={{ animationDelay: `${120 + i * 110}ms` }}>
              <Box m={m} />
            </g>
          </g>
        );
      })}
    </svg>
  );
}
