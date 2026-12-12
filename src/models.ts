/**
 * Modelos 3D pequeños, hechos con piezas simples (sin archivos externos).
 * Cada servicio tiene el suyo. Unidades ≈ metros. El suelo está en y = 0.
 */
import * as THREE from 'three';

const C = {
  white: 0xece8e1,
  wall: 0xdcd6cc,
  dark: 0x2b2824,
  grey: 0x7d7a74,
  wood: 0xa8743f,
  woodLight: 0xcfa16b,
  woodDark: 0x6e4726,
  stone: 0xbab3a6,
  floor: 0xc9c2b5,
  brand: 0xf5b000,
  glass: 0xbfd9e0,
  olive: 0x8a8a6a,
  black: 0x1b1a18
};

type Mat = THREE.Material;
const cache = new Map<string, Mat>();
function mat(color: number, opts: Partial<THREE.MeshStandardMaterialParameters> = {}): Mat {
  const k = color + JSON.stringify(opts);
  if (!cache.has(k)) cache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0.02, ...opts }));
  return cache.get(k)!;
}
const glow = (color = C.brand, i = 1.6) => mat(color, { emissive: color, emissiveIntensity: i, roughness: 0.4 });
const glass = () => mat(C.glass, { transparent: true, opacity: 0.32, roughness: 0.05, metalness: 0.1 });
const edgeMat = new THREE.LineBasicMaterial({ color: 0x1b1a18, transparent: true, opacity: 0.25 });
const blueprintEdge = new THREE.LineBasicMaterial({ color: 0x1d4f73, transparent: true, opacity: 0.9 });
let edgeOverride: THREE.LineBasicMaterial | null = null;

/** Caja con su esquina inferior en (x, y, z) */
function box(g: THREE.Group, w: number, h: number, d: number, x: number, y: number, z: number, m: Mat, edges = true) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(x + w / 2, y + h / 2, z + d / 2);
  g.add(mesh);
  if (edges) {
    const l = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeOverride ?? edgeMat);
    l.position.copy(mesh.position);
    g.add(l);
  }
  return mesh;
}
function cyl(g: THREE.Group, r: number, h: number, x: number, y: number, z: number, m: Mat, seg = 32) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), m);
  mesh.position.set(x, y + h / 2, z);
  g.add(mesh);
  return mesh;
}
function torus(g: THREE.Group, r: number, t: number, x: number, y: number, z: number, m: Mat) {
  const mesh = new THREE.Mesh(new THREE.TorusGeometry(r, t, 12, 64), m);
  mesh.position.set(x, y, z);
  g.add(mesh);
  return mesh;
}
/** Piso del diorama */
const floorSlab = (g: THREE.Group, w: number, d: number, m = mat(C.floor)) => box(g, w, 0.12, d, -w / 2, -0.12, -d / 2, m);

/* ------------------------------------------------------------------ */
function house(g: THREE.Group, wire = false) {
  const wm = wire ? mat(0x9cc3d8, { transparent: true, opacity: 0.22, depthWrite: false }) : mat(C.white);
  const roof = wire ? mat(0x9cc3d8, { transparent: true, opacity: 0.35, depthWrite: false }) : mat(C.dark);
  floorSlab(g, 8, 7, wire ? mat(0xe9eef2) : mat(0x9fae8c));
  box(g, 4, 2.6, 3.6, -3, 0, -2.4, wm); // primer piso
  box(g, 2.6, 2.2, 2.6, 1, 0, -0.9, wire ? wm : mat(C.stone)); // volumen lateral en piedra
  box(g, 4, 2.3, 2.6, -3, 2.6, -2.4, wm); // segundo piso
  box(g, 4.6, 0.18, 3.2, -3.3, 4.9, -2.7, roof); // cubierta
  box(g, 3.1, 0.16, 3.1, 0.75, 2.2, -1.15, roof);
  box(g, 4.4, 0.16, 4.2, -3.2, 2.6, -2.6, roof); // entrepiso visto
  if (!wire) {
    box(g, 0.9, 2, 0.06, -2.6, 0, 1.2, mat(C.wood)); // puerta
    box(g, 1.6, 1, 0.06, -1.3, 0.9, 1.2, glow(C.brand, 0.9)); // ventanas
    box(g, 3.2, 1.2, 0.06, -2.6, 3.2, 0.2, glow(C.brand, 0.9));
    box(g, 1.8, 1.2, 0.06, 1.4, 0.7, 1.72, glow(C.brand, 0.9));
    box(g, 2.2, 0.1, 2.2, -2.2, 0, 1.3, mat(C.woodLight)); // deck
  } else {
    box(g, 2.2, 0.1, 2.2, -2.2, 0, 1.3, mat(C.woodLight, { transparent: true, opacity: 0.5 }));
  }
  [[2.8, 2.2], [3.2, -2.6]].forEach(([x, z]) => {
    cyl(g, 0.08, 1.2, x, 0, z, mat(C.woodDark));
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), mat(0x5f7d4a));
    top.position.set(x, 1.5, z);
    g.add(top);
  });
}

function livingRoom(g: THREE.Group) {
  floorSlab(g, 6, 5, mat(C.woodLight));
  box(g, 6, 3, 0.15, -3, 0, -2.5, mat(C.wall)); // pared fondo
  box(g, 0.15, 3, 5, -3, 0, -2.5, mat(C.wall)); // pared lateral
  box(g, 2.4, 1.6, 0.05, -0.4, 0.8, -2.35, glass()); // ventanal
  box(g, 0.08, 1.6, 0.08, -0.44, 0.8, -2.37, mat(C.black));
  box(g, 0.08, 1.6, 0.08, 2.0, 0.8, -2.37, mat(C.black));
  // sofá
  box(g, 2.6, 0.45, 0.95, -2.5, 0, -1.9, mat(C.grey));
  box(g, 2.6, 0.5, 0.25, -2.5, 0.45, -1.9, mat(C.grey));
  box(g, 0.25, 0.35, 0.95, -2.5, 0.45, -1.9, mat(C.grey));
  // mueble de TV flotante con luz
  box(g, 0.45, 0.35, 2.6, -2.85, 0.5, -0.4, mat(C.wood));
  box(g, 0.04, 0.03, 2.6, -2.4, 0.48, -0.4, glow(C.brand, 2.2), false);
  box(g, 0.06, 0.9, 1.6, -2.84, 1.1, 0.1, mat(C.black));
  // mesa y tapete
  box(g, 2.6, 0.02, 1.8, -1.6, 0, -0.9, mat(0xe6dccb), false);
  box(g, 1, 0.3, 0.6, -0.9, 0, -0.6, mat(C.woodDark));
  // cielo con luz
  box(g, 5.6, 0.04, 0.12, -2.8, 2.95, -2.3, glow(C.brand, 1.5), false);
}

function walkInCloset(g: THREE.Group) {
  floorSlab(g, 5.4, 4.4, mat(C.woodLight));
  box(g, 5.4, 2.8, 0.12, -2.7, 0, -2.2, mat(C.wall));
  // módulos de closet abiertos
  for (let i = 0; i < 4; i++) {
    const x = -2.6 + i * 1.3;
    box(g, 0.05, 2.6, 0.6, x, 0, -2.08, mat(C.wood));
    [0.5, 1.6, 2.1].forEach(y => box(g, 1.25, 0.04, 0.6, x + 0.05, y, -2.08, mat(C.wood), false));
    box(g, 1.15, 0.03, 0.03, x + 0.1, 1.55, -1.85, glow(C.brand, 2), false); // luz LED
    box(g, 1, 0.02, 0.02, x + 0.15, 1.35, -1.8, mat(C.black), false); // barra
  }
  box(g, 0.05, 2.6, 0.6, 2.6, 0, -2.08, mat(C.wood));
  box(g, 5.25, 0.08, 0.62, -2.6, 2.6, -2.08, mat(C.wood));
  // isla con cajones y vidrio
  box(g, 1.8, 0.85, 0.9, -0.9, 0, 0.2, mat(C.wood));
  [0.15, 0.4, 0.62].forEach(y => box(g, 1.7, 0.02, 0.01, -0.85, y, 1.1, mat(C.woodDark), false));
  box(g, 1.8, 0.04, 0.9, -0.9, 0.85, 0.2, glass());
}

function kitchen(g: THREE.Group) {
  floorSlab(g, 6, 5, mat(0xd9d3c8));
  box(g, 6, 2.8, 0.12, -3, 0, -2.5, mat(C.wall));
  box(g, 0.12, 2.8, 5, -3, 0, -2.5, mat(C.wall));
  // muebles bajos en L
  box(g, 5.6, 0.85, 0.6, -2.88, 0, -2.38, mat(C.olive));
  box(g, 0.6, 0.85, 3, -2.88, 0, -1.78, mat(C.olive));
  box(g, 5.6, 0.05, 0.64, -2.88, 0.85, -2.4, mat(C.white));
  box(g, 0.64, 0.05, 3, -2.9, 0.85, -1.78, mat(C.white));
  // altos
  box(g, 3.4, 0.8, 0.35, -0.7, 1.75, -2.38, mat(C.olive));
  box(g, 3.4, 0.03, 0.03, -0.7, 1.72, -2.05, glow(C.brand, 2.2), false);
  // nevecón / alacena alta
  box(g, 1, 2.5, 0.65, -2.88, 0, 0.6, mat(C.olive));
  // estufa y lavaplatos
  box(g, 0.6, 0.02, 0.45, 0.4, 0.9, -2.33, mat(C.black), false);
  box(g, 0.6, 0.02, 0.4, -1.9, 0.9, -2.3, mat(C.grey), false);
  // isla
  box(g, 2.2, 0.9, 1, -0.9, 0, -0.4, mat(C.woodLight));
  box(g, 2.4, 0.05, 1.2, -1, 0.9, -0.5, mat(C.white));
  // lámparas
  [-0.4, 0.5].forEach(x => {
    box(g, 0.01, 0.8, 0.01, x, 1.95, 0.1, mat(C.black), false);
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), glow(C.brand, 1.6));
    s.position.set(x, 1.85, 0.1);
    g.add(s);
  });
  // banquetas
  [-0.5, 0.4].forEach(x => cyl(g, 0.18, 0.65, x, 0, 0.95, mat(0xc98a3a)));
}

function bathroom(g: THREE.Group) {
  floorSlab(g, 5, 4, mat(0x8c8a86));
  box(g, 5, 2.8, 0.12, -2.5, 0, -2, mat(0xf2f0ec));
  box(g, 0.12, 2.8, 4, -2.5, 0, -2, mat(0xf2f0ec));
  // vetas de mármol (líneas)
  [[-1.8, 0.4], [-0.6, 1.2], [0.8, 0.2]].forEach(([x, y]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, 1.6, 0.01), mat(0x9a968f));
    m.position.set(x, y + 0.9, -1.87);
    m.rotation.z = 0.5;
    g.add(m);
  });
  // ducha con vidrio y grifería negra
  box(g, 1.6, 0.05, 1.6, -2.38, 0, -1.88, mat(0x6f6c67));
  box(g, 0.03, 2.1, 1.6, -0.78, 0, -1.88, glass());
  box(g, 0.4, 0.03, 0.4, -1.75, 2.3, -1.7, mat(C.black));
  box(g, 0.03, 0.35, 0.03, -1.57, 2.33, -1.86, mat(C.black), false);
  box(g, 0.15, 0.2, 0.03, -1.65, 1.1, -1.88, mat(C.black), false);
  // mueble de lavamanos flotante
  box(g, 1.4, 0.45, 0.5, 0.3, 0.45, -1.88, mat(C.wood));
  box(g, 1.4, 0.05, 0.52, 0.3, 0.9, -1.89, mat(C.white));
  cyl(g, 0.2, 0.12, 1, 0.95, -1.6, mat(C.white));
  // espejo con luz
  box(g, 1.2, 0.85, 0.03, 0.4, 1.3, -1.86, mat(0xd8e4e8, { roughness: 0.05, metalness: 0.6 }));
  box(g, 1.28, 0.02, 0.02, 0.36, 1.27, -1.84, glow(C.brand, 2.2), false);
  // sanitario
  box(g, 0.4, 0.4, 0.55, 1.9, 0, -1.88, mat(C.white));
  box(g, 0.4, 0.5, 0.18, 1.9, 0.4, -1.88, mat(C.white));
}

function ledMirror(g: THREE.Group) {
  floorSlab(g, 4, 3, mat(C.woodLight));
  box(g, 4, 3, 0.12, -2, 0, -1.5, mat(0xd7cfc4));
  // halo LED detrás del espejo
  const halo = new THREE.Mesh(new THREE.CircleGeometry(0.85, 64), glow(C.brand, 1.1));
  halo.position.set(0, 1.85, -1.37);
  g.add(halo);
  const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.05, 64), mat(0xd8e4e8, { roughness: 0.03, metalness: 0.8 }));
  mirror.rotation.x = Math.PI / 2;
  mirror.position.set(0, 1.85, -1.3);
  g.add(mirror);
  torus(g, 0.77, 0.02, 0, 1.85, -1.27, mat(C.black));
  // mueble flotante y lavamanos
  box(g, 1.8, 0.45, 0.5, -0.9, 0.45, -1.38, mat(C.woodDark));
  box(g, 1.8, 0.05, 0.52, -0.9, 0.9, -1.39, mat(0xefe9df));
  cyl(g, 0.22, 0.12, 0, 0.95, -1.1, mat(C.white));
  box(g, 0.03, 0.25, 0.03, 0, 0.95, -1.36, mat(C.black), false);
  box(g, 1.7, 0.02, 0.02, -0.85, 0.43, -1.0, glow(C.brand, 2.4), false);
}

function stairs(g: THREE.Group) {
  floorSlab(g, 4.4, 4, mat(0xe2ddd4));
  box(g, 0.12, 3.4, 4, -2.2, 0, -2, mat(C.wall));
  box(g, 4.4, 3.4, 0.12, -2.2, 0, -2, mat(C.wall));
  const n = 11;
  for (let i = 0; i < n; i++) {
    const y = i * 0.28;
    const z = 1.6 - i * 0.3;
    box(g, 1.2, 0.28, 0.32, -2.08, y, z - 0.32, mat(C.white)); // estructura
    box(g, 1.24, 0.05, 0.34, -2.1, y + 0.26, z - 0.34, mat(C.wood)); // huella en madera
    box(g, 1.2, 0.02, 0.02, -2.08, y + 0.06, z, glow(C.brand, 1.8), false); // luz en zócalo
  }
  // baranda
  for (let i = 0; i < n; i += 2) box(g, 0.03, 0.9, 0.03, -0.9, i * 0.28 + 0.3, 1.45 - i * 0.3, mat(C.black), false);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 3.9), mat(C.black));
  rail.position.set(-0.88, 2.6, -0.05);
  rail.rotation.x = Math.atan2(0.28, 0.3);
  g.add(rail);
  box(g, 1.6, 0.1, 1.4, -2.08, 3.08, -1.88, mat(C.woodLight)); // descanso
}

function hotel(g: THREE.Group) {
  floorSlab(g, 7, 5, mat(0x8f8b84));
  const floors = 6;
  for (let f = 0; f < floors; f++) {
    const y = f * 0.95;
    box(g, 4.6, 0.12, 3, -2.3, y, -1.5, mat(0xbdb6aa));
    if (f === 0) {
      box(g, 4.2, 0.83, 2.6, -2.1, y + 0.12, -1.3, glass());
      box(g, 1.2, 0.7, 0.05, -0.6, y + 0.12, 1.31, mat(C.wood));
      continue;
    }
    box(g, 4.4, 0.83, 2.8, -2.2, y + 0.12, -1.4, mat(C.white));
    for (let w = 0; w < 4; w++) {
      const lit = (f * 3 + w) % 3 !== 0;
      box(g, 0.75, 0.5, 0.04, -2 + w * 1.08, y + 0.3, 1.41, lit ? glow(C.brand, 0.9) : mat(0x47505a), false);
      box(g, 0.75, 0.04, 0.35, -2 + w * 1.08, y + 0.12, 1.4, mat(C.dark), false); // balcón
    }
  }
  box(g, 4.8, 0.2, 3.2, -2.4, floors * 0.95, -1.6, mat(C.dark));
  box(g, 0.04, 1.4, 0.04, 1.8, floors * 0.95 + 0.2, 0.8, mat(C.brand), false); // grúa / mástil
}

const BUILDERS: Record<string, (g: THREE.Group) => void> = {
  'construccion-de-vivienda': g => house(g),
  remodelaciones: livingRoom,
  'carpinteria-a-medida': walkInCloset,
  'cocinas-integrales': kitchen,
  banos: bathroom,
  'espejos-led-e-iluminacion': ledMirror,
  'acabados-y-obra-blanca': stairs,
  'diseno-y-renders-3d': g => {
    edgeOverride = blueprintEdge;
    house(g, true);
    edgeOverride = null;
  },
  'proyectos-comerciales-y-hoteleros': hotel
};

/** Devuelve el modelo centrado y escalado para caber en una esfera de radio ~3 */
export function buildModel(slug: string): THREE.Group {
  const g = new THREE.Group();
  (BUILDERS[slug] ?? house)(g);
  const bb = new THREE.Box3().setFromObject(g);
  const size = bb.getSize(new THREE.Vector3());
  const center = bb.getCenter(new THREE.Vector3());
  g.position.set(-center.x, -bb.min.y, -center.z);
  const wrap = new THREE.Group();
  wrap.add(g);
  wrap.scale.setScalar(5.2 / Math.max(size.x, size.z, size.y * 1.3));
  return wrap;
}
