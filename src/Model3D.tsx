/** Visor 3D (se carga solo en las páginas de servicio). Arrastra para girar; gira solo cuando no lo tocas. */
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { buildModel } from './models';

export default function Model3D({ slug, onReady }: { slug: string; onReady?: () => void }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xfff6e6, 0x3a342c, 1.5));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(5, 9, 6);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 });
    sun.shadow.bias = -0.0008;
    scene.add(sun);

    const model = buildModel(slug);
    model.traverse(o => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    scene.add(model);

    // sombra suave de contacto bajo el modelo
    const ground = new THREE.Mesh(new THREE.CircleGeometry(4.2, 48), new THREE.ShadowMaterial({ opacity: 0.18 }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.01;
    ground.receiveShadow = true;
    scene.add(ground);

    // cámara orbital
    let yaw = 0.75, pitch = 0.5, vel = 0;
    let dragging = false, lastX = 0, lastY = 0, lastT = 0, idleAt = 0;
    const R = 13;
    const place = () => {
      camera.position.set(Math.sin(yaw) * Math.cos(pitch) * R, Math.sin(pitch) * R + 1.2, Math.cos(yaw) * Math.cos(pitch) * R);
      camera.lookAt(0, 1.2, 0);
    };

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    const canvas = renderer.domElement;
    const down = (e: PointerEvent) => {
      dragging = true;
      vel = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = performance.now();
      canvas.setPointerCapture(e.pointerId);
      el.classList.add('grabbing');
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const d = dx * 0.008;
      yaw -= d;
      pitch = Math.min(1.1, Math.max(0.12, pitch + dy * 0.005));
      // velocidad para seguir girando al soltar (con suavizado)
      const dt = Math.max(1, now - lastT);
      vel = vel * 0.6 + (-d / dt) * 16 * 0.4;
      lastX = e.clientX;
      lastY = e.clientY;
      lastT = now;
    };
    const up = (e: PointerEvent) => {
      dragging = false;
      idleAt = performance.now();
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
      el.classList.remove('grabbing');
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    // solo dibuja cuando está en pantalla
    let visible = true, raf = 0;
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(loop);
    });
    io.observe(el);

    let first = true;
    function loop(t: number) {
      raf = 0;
      if (!dragging) {
        if (Math.abs(vel) > 0.0004) {
          yaw += vel;
          vel *= 0.94; // inercia que se frena sola
        } else if (!reduce && t - idleAt > 1800) {
          yaw += 0.0025; // giro lento automático
        }
      }
      place();
      renderer.render(scene, camera);
      if (first) {
        first = false;
        onReady?.();
      }
      if (visible) raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      scene.traverse(o => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose?.();
      });
      renderer.dispose();
      canvas.remove();
    };
  }, [slug, onReady]);

  return <div ref={host} className="m3d-canvas" />;
}
