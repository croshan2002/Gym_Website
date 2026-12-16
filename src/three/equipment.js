// Procedural gym equipment built with plain three.js.
// Shared by the live site (React Three Fiber) and scripts/render-images.mjs.
import * as THREE from "three";

export const materials = () => ({
  iron: new THREE.MeshStandardMaterial({ color: 0x1a1a1d, metalness: 0.85, roughness: 0.35 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x0e0e10, metalness: 0.1, roughness: 0.75 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xd8d8de, metalness: 1, roughness: 0.15 }),
  red: new THREE.MeshStandardMaterial({ color: 0xff1f3d, metalness: 0.4, roughness: 0.3, emissive: 0x5a0010, emissiveIntensity: 0.25 }),
  leather: new THREE.MeshStandardMaterial({ color: 0x141416, metalness: 0.05, roughness: 0.55 }),
  glow: new THREE.MeshStandardMaterial({ color: 0xff2a45, emissive: 0xff1f3d, emissiveIntensity: 3, toneMapped: false }),
});

function shadow(obj) {
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });
  return obj;
}

/** Weight plate lying along the X axis. */
export function plate(m, radius = 0.45, thickness = 0.08, accent = true) {
  const g = new THREE.Group();
  const hole = 0.05;
  const pts = [
    [hole, -thickness / 2],
    [radius * 0.92, -thickness / 2],
    [radius, -thickness * 0.35],
    [radius, thickness * 0.35],
    [radius * 0.92, thickness / 2],
    [radius * 0.62, thickness / 2],
    [radius * 0.58, thickness * 0.3],
    [radius * 0.25, thickness * 0.3],
    [radius * 0.2, thickness / 2],
    [hole, thickness / 2],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const lathe = new THREE.Mesh(new THREE.LatheGeometry(pts, 64), m.rubber);
  lathe.rotation.z = Math.PI / 2;
  g.add(lathe);
  if (accent) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.6, 0.008, 8, 96), m.red);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = thickness / 2 - 0.01;
    g.add(ring);
    const ring2 = ring.clone();
    ring2.position.x = -thickness / 2 + 0.01;
    g.add(ring2);
  }
  return g;
}

/** Olympic barbell with plates, along X axis. */
export function barbell(m = materials()) {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.6, 24), m.chrome);
  bar.rotation.z = Math.PI / 2;
  g.add(bar);
  for (const s of [-1, 1]) {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 32), m.chrome);
    sleeve.rotation.z = Math.PI / 2;
    sleeve.position.x = s * 1.12;
    g.add(sleeve);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.04, 32), m.chrome);
    collar.rotation.z = Math.PI / 2;
    collar.position.x = s * 0.86;
    g.add(collar);
    const sizes = [0.45, 0.45, 0.36, 0.28];
    let x = 0.9;
    sizes.forEach((r, i) => {
      const t = i < 2 ? 0.085 : 0.06;
      const p = plate(m, r, t, i < 2);
      p.position.x = s * (x + t / 2);
      x += t + 0.006;
      g.add(p);
    });
  }
  return shadow(g);
}

/** Hex dumbbell along X axis. */
export function dumbbell(m = materials(), scale = 1) {
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 24), m.chrome);
  handle.rotation.z = Math.PI / 2;
  g.add(handle);
  // knurling rings
  for (let i = -4; i <= 4; i++) {
    const k = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.004, 6, 24), m.iron);
    k.rotation.y = Math.PI / 2;
    k.position.x = i * 0.035;
    g.add(k);
  }
  for (const s of [-1, 1]) {
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 6), m.rubber);
    head.rotation.z = Math.PI / 2;
    head.position.x = s * 0.31;
    g.add(head);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.205, 32), m.red);
    cap.rotation.z = Math.PI / 2;
    cap.position.x = s * 0.31;
    g.add(cap);
  }
  g.scale.setScalar(scale);
  return shadow(g);
}

/** Kettlebell, sitting on y=0. */
export function kettlebell(m = materials(), accentMat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 64, 48), m.iron);
  body.scale.set(1, 0.92, 1);
  body.position.y = 0.3;
  g.add(body);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 48), m.iron);
  base.position.y = 0.02;
  g.add(base);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 20, 64, Math.PI), m.iron);
  handle.position.y = 0.58;
  handle.scale.set(1, 1.15, 1);
  g.add(handle);
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.12, 20), m.iron);
    post.position.set(s * 0.2, 0.55, 0);
    g.add(post);
  }
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.012, 10, 96), accentMat || m.red);
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.32;
  g.add(band);
  return shadow(g);
}

/** Hanging punching bag; top of chain at y=0, bag hangs downward. */
export function punchingBag(m = materials()) {
  const g = new THREE.Group();
  const bag = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.3, 16, 48), m.leather);
  bag.position.y = -1.45;
  g.add(bag);
  for (const y of [-0.95, -1.95]) {
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.1, 48, 1, true), m.red);
    strap.position.y = y;
    g.add(strap);
  }
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.3, 0.12, 32), m.chrome);
  cap.position.y = -0.72;
  g.add(cap);
  // chains
  for (let c = 0; c < 4; c++) {
    const a = (c / 4) * Math.PI * 2 + Math.PI / 4;
    const top = new THREE.Vector3(0, 0, 0);
    const bot = new THREE.Vector3(Math.cos(a) * 0.22, -0.7, Math.sin(a) * 0.22);
    const links = 7;
    for (let i = 0; i < links; i++) {
      const t = (i + 0.5) / links;
      const p = top.clone().lerp(bot, t);
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 8, 16), m.chrome);
      link.position.copy(p);
      link.lookAt(bot);
      link.rotateX(Math.PI / 2);
      if (i % 2) link.rotateY(Math.PI / 2);
      link.scale.set(1, 1.6, 1);
      g.add(link);
    }
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.012, 10, 24), m.chrome);
  g.add(ring);
  return shadow(g);
}

/** Boxing glove (stylised), roughly centred on origin. */
export function boxingGlove(m = materials()) {
  const g = new THREE.Group();
  const mat = m.red;
  const fist = new THREE.Mesh(new THREE.SphereGeometry(0.3, 48, 32), mat);
  fist.scale.set(1, 0.9, 1.15);
  g.add(fist);
  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.18, 8, 24), mat);
  thumb.position.set(0.22, -0.05, 0.12);
  thumb.rotation.set(0.4, 0, -0.6);
  g.add(thumb);
  const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.38, 32), mat);
  cuff.position.y = -0.38;
  g.add(cuff);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.1, 32), m.rubber);
  band.position.y = -0.42;
  g.add(band);
  return shadow(g);
}
