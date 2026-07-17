"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/* ---------- helpers: canvas-generated textures ---------- */

function makeCircleTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,0.8)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeTextTexture(text, { size = 120, color = "#b9962c", font = "900 %spx 'Cinzel', 'Times New Roman', serif", letterSpacing = 14 } = {}) {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  const fontStr = font.replace("%s", size);
  ctx.font = fontStr;
  const w = ctx.measureText(text).width + letterSpacing * text.length + 80;
  c.width = Math.ceil(w);
  c.height = size * 1.8;
  const ctx2 = c.getContext("2d");
  ctx2.font = fontStr;
  ctx2.textBaseline = "middle";
  ctx2.fillStyle = color;
  if ("letterSpacing" in ctx2) ctx2.letterSpacing = `${letterSpacing}px`;
  ctx2.shadowColor = "rgba(201,162,39,0.55)";
  ctx2.shadowBlur = 24;
  ctx2.fillText(text, 40, c.height / 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return { texture: t, aspect: c.width / c.height };
}

/* ---------- main scene ---------- */

export default function Scene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      200
    );
    camera.position.z = 34;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    /* ----- gold / gray particle field ----- */
    const COUNT = 1600;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const seeds = new Float32Array(COUNT);

    const goldA = new THREE.Color("#e8c547");
    const goldB = new THREE.Color("#c9a227");
    const grayC = new THREE.Color("#b8bcc4");

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 90;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 55;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
      const r = Math.random();
      const col = r < 0.45 ? goldA : r < 0.8 ? goldB : grayC;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
      seeds[i] = Math.random() * Math.PI * 2;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.45,
      map: makeCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // second, sparser layer of bigger "dust" particles
    const COUNT2 = 120;
    const pos2 = new Float32Array(COUNT2 * 3);
    for (let i = 0; i < COUNT2; i++) {
      pos2[i * 3] = (Math.random() - 0.5) * 80;
      pos2[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos2[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    const pGeo2 = new THREE.BufferGeometry();
    pGeo2.setAttribute("position", new THREE.BufferAttribute(pos2, 3));
    const pMat2 = new THREE.PointsMaterial({
      size: 1.2,
      map: makeCircleTexture(),
      color: new THREE.Color("#d4af37"),
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    const dust = new THREE.Points(pGeo2, pMat2);
    scene.add(dust);

    /* ----- floating brand wordmarks ----- */
    const brands = [
      { text: "HELLSTAR", pos: [-22, 9, -18], scale: 10 },
      { text: "GOD SPEED", pos: [20, -10, -22], scale: 11 },
      { text: "NIKE", pos: [23, 11, -14], scale: 7 },
      { text: "ADIDAS", pos: [-21, -9, -12], scale: 8 },
      { text: "LOUIS VUITTON", pos: [2, -15, -26], scale: 11 },
      { text: "SUCCES", pos: [0, 16, -30], scale: 12 },
    ];

    const floaters = [];

    brands.forEach((b, i) => {
      const { texture, aspect } = makeTextTexture(b.text, {
        color: i % 2 === 0 ? "rgba(185,150,44,0.9)" : "rgba(150,155,165,0.85)",
      });
      const mat = new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const geo = new THREE.PlaneGeometry(b.scale * aspect * 0.35, b.scale * 0.35);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...b.pos);
      scene.add(mesh);
      floaters.push({
        mesh,
        seed: Math.random() * Math.PI * 2,
        ampY: 1.2 + Math.random() * 1.4,
        ampR: 0.06 + Math.random() * 0.05,
        speed: 0.25 + Math.random() * 0.2,
        baseY: b.pos[1],
      });
    });

    /* ----- golden wire rings for depth ----- */
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(6 + i * 5, 0.02, 8, 120),
        new THREE.MeshBasicMaterial({
          color: 0xc9a227,
          transparent: true,
          opacity: 0.18 - i * 0.04,
        })
      );
      ring.position.set(0, 0, -20 - i * 6);
      ring.rotation.x = Math.PI / 2.4;
      scene.add(ring);
      floaters.push({
        mesh: ring,
        seed: i * 2,
        ampY: 0.6,
        ampR: 0.15,
        speed: 0.12 + i * 0.05,
        baseY: 0,
        ring: true,
      });
    }

    /* ----- interaction + animation ----- */
    const mouse = { x: 0, y: 0 };
    const onMouse = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", onMouse);

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let raf;

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // drift particle field
      particles.rotation.y = t * 0.02;
      const pp = pGeo.attributes.position.array;
      for (let i = 0; i < COUNT; i++) {
        pp[i * 3 + 1] += Math.sin(t * 0.6 + seeds[i]) * 0.004;
      }
      pGeo.attributes.position.needsUpdate = true;
      dust.rotation.y = -t * 0.015;

      // float everything
      floaters.forEach((f) => {
        f.mesh.position.y = f.baseY + Math.sin(t * f.speed + f.seed) * f.ampY;
        if (f.ring) {
          f.mesh.rotation.z = t * f.speed * 0.6;
        } else {
          f.mesh.rotation.z = Math.sin(t * f.speed * 0.8 + f.seed) * f.ampR;
          f.mesh.rotation.y = Math.sin(t * f.speed * 0.5 + f.seed) * f.ampR * 2;
        }
      });

      // mouse parallax
      camera.position.x += (mouse.x * 4 - camera.position.x) * 0.03;
      camera.position.y += (mouse.y * 2.5 - camera.position.y) * 0.03;
      camera.lookAt(0, 0, -10);

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      });
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="hero-canvas" aria-hidden="true" />;
}
