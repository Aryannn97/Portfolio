"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** A 3D "neural sound orb": a wireframe sphere whose surface ripples like an audio signal. */
export function NeuralOrb({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.z = 5.2;

    const tilt = new THREE.Group(); // follows the mouse
    const group = new THREE.Group(); // spins on its own
    tilt.add(group);
    scene.add(tilt);

    const geo = new THREE.IcosahedronGeometry(1.55, 5);
    const base = (geo.attributes.position.array as Float32Array).slice();
    const count = geo.attributes.position.count;

    // Gradient vertex colors: violet → cyan along Y
    const colors = new Float32Array(count * 3);
    const cA = new THREE.Color("#8b5cf6"), cB = new THREE.Color("#22d3ee"), tmp = new THREE.Color();
    for (let i = 0; i < count; i++) {
      const y = base[i * 3 + 1];
      tmp.copy(cA).lerp(cB, (y + 1.55) / 3.1);
      colors.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(geo),
      new THREE.LineBasicMaterial({ color: "#8b5cf6", transparent: true, opacity: 0.16 }),
    );
    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }),
    );
    group.add(wire, points);

    // Inner glow core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.7, 32, 32),
      new THREE.MeshBasicMaterial({ color: "#6d28d9", transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending }),
    );
    group.add(core);

    // Orbiting ring of points
    const ringGeo = new THREE.BufferGeometry();
    const ringPts: number[] = [];
    for (let i = 0; i < 260; i++) {
      const a = (i / 260) * Math.PI * 2, r = 2.25 + Math.sin(i * 0.9) * 0.04;
      ringPts.push(Math.cos(a) * r, Math.sin(a * 3) * 0.05, Math.sin(a) * r);
    }
    ringGeo.setAttribute("position", new THREE.Float32BufferAttribute(ringPts, 3));
    const ring = new THREE.Points(ringGeo, new THREE.PointsMaterial({ color: "#22d3ee", size: 0.025, transparent: true, opacity: 0.7 }));
    ring.rotation.x = 1.15;
    group.add(ring);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.y = (e.clientX / window.innerWidth - 0.5) * 0.8;
      target.x = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };

    const resize = () => {
      const s = el.clientWidth;
      renderer.setSize(s, el.clientHeight, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = s / el.clientHeight;
      camera.updateProjectionMatrix();
    };

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    let raf = 0, visible = true;
    const clock = new THREE.Clock();
    const tick = () => {
      const t = clock.getElapsedTime();
      if (!reduce) {
        for (let i = 0; i < count; i++) {
          v.set(base[i * 3], base[i * 3 + 1], base[i * 3 + 2]);
          const n = Math.sin(v.x * 2.2 + t * 1.6) * Math.cos(v.y * 2.6 + t * 1.2) * Math.sin(v.z * 2.0 + t);
          const amp = 1 + n * 0.09 + Math.sin(t * 3 + v.y * 4) * 0.015;
          pos.setXYZ(i, v.x * amp, v.y * amp, v.z * amp);
        }
        pos.needsUpdate = true;
        group.rotation.y += 0.0025;
        ring.rotation.z += 0.003;
      }
      tilt.rotation.x += (target.x - tilt.rotation.x) * 0.04;
      tilt.rotation.y += (target.y - tilt.rotation.y) * 0.04;
      core.scale.setScalar(1 + Math.sin(t * 2) * 0.06);
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });

    resize();
    io.observe(el);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      renderer.dispose();
      geo.dispose(); ringGeo.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className={className} aria-hidden="true" />;
}
