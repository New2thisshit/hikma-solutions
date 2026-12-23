import * as THREE from "three";
import { DURBAN, R_EQUATOR, STARS, platePosition } from "./sky";

/*
 * The brass astrolabe, built entirely in code. Four loose layers on one pin:
 * the mater (body), the plate, the rete (star map) and the rule (pointer).
 *
 * `spread` pulls the layers apart. `night` fades the wall shadow out and the
 * stars in. Both run from 0 to 1.
 */

const TAU = Math.PI * 2;
const RAD = Math.PI / 180;
const LIMB_IN = 1.03;
const LIMB_OUT = 1.24;

export type LayerName = "mater" | "plate" | "rete" | "rule";

export type Astrolabe = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** Turn the star map, in radians. */
  setSky(angle: number): void;
  setPose(pose: { spread: number; night: number; tiltX: number; tiltY: number }): void;
  /** A point on the edge of a layer, in normalised device coordinates. */
  anchor(layer: LayerName, out: THREE.Vector3): THREE.Vector3;
  dispose(): void;
};

type Fonts = { latin: string; arabic: string };

/* ---------- Engraving ---------- */

function engraving(size: number, extent: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#fff";
  c.fillRect(0, 0, size, size);
  c.translate(size / 2, size / 2);
  c.scale(size / 2 / extent, -size / 2 / extent);
  c.lineCap = "round";
  // Faint turning marks from the lathe.
  for (let r = 0.02; r < extent; r += 0.006) {
    c.strokeStyle = `rgba(60,35,0,${0.01 + 0.025 * Math.abs(Math.sin(r * 913))})`;
    c.lineWidth = 0.003;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();
  }
  draw(c);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Metal turned on a lathe stretches its highlights across the grooves, which
 * gives round brass its fan of light. Red and green hold the groove direction.
 */
function latheMap(size = 256) {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x + 0.5 - size / 2;
      const dy = y + 0.5 - size / 2;
      const d = Math.hypot(dx, dy);
      const i = (y * size + x) * 4;
      data[i] = (dx / d) * 127.5 + 127.5;
      data[i + 1] = (dy / d) * 127.5 + 127.5;
      data[i + 2] = 255;
      data[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.magFilter = texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const CUT = "rgba(52,26,4,.92)";

function text(c: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, turn: number, font: string, weight = 500) {
  c.save();
  c.translate(x, y);
  c.rotate(turn);
  c.scale(size / 100, -size / 100);
  c.font = `${weight} 100px ${font}`;
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = CUT;
  c.fillText(s, 0, 0);
  c.restore();
}

function drawPlate(c: CanvasRenderingContext2D, fonts: Fonts) {
  const circle = (y: number, r: number, w: number, x = 0) => {
    c.lineWidth = w;
    c.beginPath();
    c.arc(x, y, r, 0, TAU);
    c.stroke();
  };
  c.strokeStyle = CUT;
  circle(0, 0.985, 0.006);
  circle(0, R_EQUATOR, 0.006);
  circle(0, R_EQUATOR * Math.tan((90 - 23.44) * 0.5 * RAD), 0.006);
  c.lineWidth = 0.005;
  c.beginPath();
  c.moveTo(0, -0.985);
  c.lineTo(0, 0.985);
  c.moveTo(-0.985, 0);
  c.lineTo(0.985, 0);
  c.stroke();

  const zenith = 90 + DURBAN.lat;
  const edge = (p: number) => R_EQUATOR * Math.tan(p * 0.5 * RAD);
  const height = (alt: number) => {
    const a = edge(zenith - (90 - alt));
    const b = edge(zenith + (90 - alt));
    return { y: (a + b) / 2, r: (b - a) / 2 };
  };

  c.save();
  c.beginPath();
  c.arc(0, 0, 0.985, 0, TAU);
  c.clip();
  const horizon = height(0);
  // Circles of equal height above the Durban horizon, every 5 degrees.
  for (let alt = 0; alt < 90; alt += 5) {
    const h = height(alt);
    circle(h.y, h.r, alt === 0 ? 0.016 : alt % 10 === 0 ? 0.006 : 0.003);
  }
  // Compass directions, every 10 degrees, above the horizon only.
  c.beginPath();
  c.arc(0, horizon.y, horizon.r, 0, TAU);
  c.clip();
  const top = edge(zenith);
  const bottom = -R_EQUATOR / Math.tan(zenith * 0.5 * RAD);
  const k = (top - bottom) / 2;
  for (let t = -80; t <= 80; t += 10) {
    circle((top + bottom) / 2, k / Math.cos(t * RAD), 0.003, k * Math.tan(t * RAD));
  }
  c.restore();
  text(c, "DURBAN", 0, -0.755, 0.085, 0, fonts.latin, 600);
  text(c, "29.86° SOUTH", 0, -0.855, 0.055, 0, fonts.latin, 600);
}

function drawLimb(c: CanvasRenderingContext2D, fonts: Fonts) {
  c.strokeStyle = CUT;
  for (const r of [LIMB_IN + 0.012, LIMB_IN + 0.055, LIMB_OUT - 0.03]) {
    c.lineWidth = 0.004;
    c.beginPath();
    c.arc(0, 0, r, 0, TAU);
    c.stroke();
  }
  for (let d = 0; d < 360; d++) {
    const a = d * RAD;
    const long = d % 15 === 0 ? LIMB_OUT - 0.03 : d % 5 === 0 ? LIMB_IN + 0.075 : LIMB_IN + 0.055;
    c.lineWidth = d % 15 === 0 ? 0.005 : 0.003;
    c.beginPath();
    c.moveTo(Math.cos(a) * (LIMB_IN + 0.012), Math.sin(a) * (LIMB_IN + 0.012));
    c.lineTo(Math.cos(a) * long, Math.sin(a) * long);
    c.stroke();
  }
  for (let h = 0; h < 24; h++) {
    const a = 90 * RAD - (h + 0.5) * 15 * RAD;
    text(c, String(((h + 12) % 24) + 1), Math.cos(a) * 1.136, Math.sin(a) * 1.136, 0.088, a - 90 * RAD, fonts.latin, 600);
  }
}

/* ---------- Shapes ---------- */

function ring(outer: number, inner: number, x = 0, y = 0) {
  const s = new THREE.Shape();
  s.absarc(x, y, outer, 0, TAU, false);
  const hole = new THREE.Path();
  hole.absarc(x, y, inner, 0, TAU, true);
  s.holes.push(hole);
  return s;
}

/** Planar UVs so an engraving drawn in plate coordinates lands where it should. */
function planarUV(g: THREE.BufferGeometry, extent: number) {
  const p = g.attributes.position;
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    uv[i * 2] = p.getX(i) / extent / 2 + 0.5;
    uv[i * 2 + 1] = p.getY(i) / extent / 2 + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

function plateGeometry(shape: THREE.Shape | THREE.Shape[], depth: number, bevel = 0.008, curveSegments = 128) {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    curveSegments,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
  });
}

/** A flame-shaped pointer whose tip marks a star. */
function thorn(from: THREE.Vector2, to: THREE.Vector2, bend: number) {
  const along = to.clone().sub(from);
  const len = along.length();
  const u = along.clone().normalize();
  const n = new THREE.Vector2(-u.y, u.x);
  const girth = Math.min(0.036, len * 0.15);
  const at = (t: number, side: number) =>
    from
      .clone()
      .addScaledVector(along, t)
      .addScaledVector(n, Math.sin(t * Math.PI * 1.5) * (1 - t) * bend * len + side);
  // Narrow at the root, full a third of the way up, then a long taper.
  const width = (t: number) => girth * (0.45 + 1.5 * Math.sqrt(t) * (1 - t)) * (1 - t * t * t) + 0.004;
  const steps = 24;
  const left: THREE.Vector2[] = [];
  const right: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i++) {
    left.push(at(i / steps, width(i / steps)));
    right.unshift(at(i / steps, -width(i / steps)));
  }
  return new THREE.Shape([...left, ...right]);
}

function bar(x1: number, y1: number, x2: number, y2: number, w: number) {
  const a = new THREE.Vector2(x1, y1);
  const b = new THREE.Vector2(x2, y2);
  const n = b.clone().sub(a).normalize().rotateAround(new THREE.Vector2(), Math.PI / 2).multiplyScalar(w / 2);
  return new THREE.Shape([a.clone().add(n), b.clone().add(n), b.clone().sub(n), a.clone().sub(n)]);
}

/** Leave a few stars off the metal where they would crowd each other. */
const POINTERS = STARS.filter((s) => !["Rigil Kentaurus", "Diphda", "Alnair", "Suhail", "Regulus"].includes(s.name));

const ECLIPTIC = (() => {
  const near = R_EQUATOR * Math.tan((90 - 23.44) * 0.5 * RAD);
  return { c: (1 - near) / 2, r: (1 + near) / 2 };
})();

type Circle = { x: number; y: number; r: number };

/** Circles that each touch the rim, the ecliptic and their neighbour. */
function chain(): Circle[] {
  const RIM = 0.958;
  const at = (angle: number): Circle => {
    // Solve |c| = RIM - r and |c - ec| = ECLIPTIC.r + r along one direction.
    let lo = 0;
    let hi = RIM;
    for (let i = 0; i < 40; i++) {
      const d = (lo + hi) / 2;
      const gap = Math.hypot(Math.cos(angle) * d - ECLIPTIC.c, Math.sin(angle) * d) - ECLIPTIC.r - (RIM - d);
      if (gap > 0) hi = d;
      else lo = d;
    }
    return { x: Math.cos(angle) * lo, y: Math.sin(angle) * lo, r: RIM - lo };
  };
  const list = [at(Math.PI)];
  let previous = list[0];
  let angle = Math.PI;
  while (list.length < 9) {
    let lo = 0;
    let hi = 1.2;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      const next = at(angle - mid);
      if (Math.hypot(next.x - previous.x, next.y - previous.y) < next.r + previous.r) lo = mid;
      else hi = mid;
    }
    angle -= lo;
    previous = at(angle);
    list.push(previous, { ...previous, y: -previous.y });
  }
  return list;
}

function reteShapes() {
  // The sun's path is pushed towards 6h right ascension, which is +x here.
  const ec = new THREE.Vector2(ECLIPTIC.c, 0);
  const hub = 0.2;
  const circles = chain();
  const shapes: THREE.Shape[] = [
    ring(1, 0.94),
    ring(ECLIPTIC.r + 0.006, ECLIPTIC.r - 0.085, ec.x, 0),
    ring(0.085, 0.03),
    ring(hub + 0.014, hub - 0.014),
    bar(-0.95, 0, -0.07, 0, 0.034),
    bar(0.07, 0, 0.93, 0, 0.034),
    ...circles.map((c) => ring(c.r + 0.013, Math.max(0.01, c.r - 0.013), c.x, c.y)),
    ...circles.slice(0, 5).map((c) => ring(c.r * 0.5 + 0.009, c.r * 0.5 - 0.009, c.x, c.y)),
  ];
  POINTERS.forEach((star, i) => {
    const [x, y] = platePosition(star);
    const tip = new THREE.Vector2(x, y);
    const fromEc = tip.clone().sub(ec);
    const inside = fromEc.length() < ECLIPTIC.r;
    // Root each pointer on the nearest part of the frame that leaves it room.
    const roots = [
      tip.clone().setLength(hub),
      new THREE.Vector2(tip.x, 0),
      ec.clone().add(fromEc.clone().setLength(ECLIPTIC.r - (inside ? 0.08 : 0))),
      ...circles.slice(0, 5).map((c) => {
        const centre = new THREE.Vector2(c.x, c.y);
        return centre.clone().add(tip.clone().sub(centre).setLength(c.r));
      }),
    ];
    const root = roots
      .filter((p) => p.distanceTo(tip) > 0.12 && Math.abs(p.x) < 0.93)
      .sort((a, b) => a.distanceTo(tip) - b.distanceTo(tip))[0];
    shapes.push(thorn(root, tip, i % 2 ? 0.22 : -0.22));
  });
  return shapes;
}

function throneShape() {
  const s = new THREE.Shape();
  s.moveTo(-0.62, 1.03);
  s.bezierCurveTo(-0.6, 1.2, -0.5, 1.22, -0.44, 1.26);
  s.bezierCurveTo(-0.46, 1.38, -0.34, 1.42, -0.27, 1.36);
  s.bezierCurveTo(-0.27, 1.5, -0.13, 1.54, -0.09, 1.47);
  s.bezierCurveTo(-0.08, 1.56, -0.04, 1.62, 0, 1.66);
  s.bezierCurveTo(0.04, 1.62, 0.08, 1.56, 0.09, 1.47);
  s.bezierCurveTo(0.13, 1.54, 0.27, 1.5, 0.27, 1.36);
  s.bezierCurveTo(0.34, 1.42, 0.46, 1.38, 0.44, 1.26);
  s.bezierCurveTo(0.5, 1.22, 0.6, 1.2, 0.62, 1.03);
  s.closePath();
  for (const [x, y, r] of [
    [-0.36, 1.31, 0.026],
    [0.36, 1.31, 0.026],
    [0, 1.535, 0.026],
  ]) {
    const h = new THREE.Path();
    h.absarc(x, y, r, 0, TAU, true);
    s.holes.push(h);
  }
  return s;
}

/* ---------- Light ---------- */

/** A small photo studio: soft boxes on dark walls, for the brass to reflect. */
function studio(renderer: THREE.WebGLRenderer) {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x3a2c1e);
  const box = (color: number, power: number, w: number, h: number, p: [number, number, number]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  box(0xfff4e2, 7, 7, 5, [-5, 6, 4]);
  box(0xffffff, 4, 3, 9, [8, 1, 3]);
  box(0xcfe4f5, 2.2, 14, 6, [0, -7, 5]);
  box(0xffe2b8, 3, 5, 3, [2, 5, 9]);
  box(0xbfd8ea, 1.6, 16, 10, [0, 0, -9]);
  box(0xd9e8f2, 1.9, 9, 9, [-9, 1.5, -3.2]);
  box(0xfff0d6, 5, 1.6, 8, [-9, 0, 1.5]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(room, 0.03);
  pmrem.dispose();
  room.traverse((o) => {
    if (o instanceof THREE.Mesh) {
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    }
  });
  return target;
}

/* ---------- Assembly ---------- */

const LAYERS: Record<LayerName, { rest: number; spread: number }> = {
  mater: { rest: 0, spread: -1.25 },
  plate: { rest: 0.045, spread: -0.4 },
  rete: { rest: 0.095, spread: 0.42 },
  rule: { rest: 0.165, spread: 1.2 },
};

export function createAstrolabe(
  renderer: THREE.WebGLRenderer,
  fonts: Fonts,
  options: { shadowSize?: number; textureSize?: number } = {},
): Astrolabe {
  const { shadowSize = 2048, textureSize = 2048 } = options;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const env = studio(renderer);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.set(0, 0.2, 8.6);

  const plateArt = engraving(textureSize, 1, (c) => drawPlate(c, fonts));
  const limbArt = engraving(textureSize, LIMB_OUT, (c) => drawLimb(c, fonts));
  const nameArt = engraving(1024, 0.5, (c) => text(c, "حكمة", 0, 0.004, 0.15, 0, fonts.arabic));

  const lathe = latheMap();
  const turned = { anisotropy: 0.75, anisotropyMap: lathe };
  const brass = new THREE.MeshPhysicalMaterial({ color: 0xd9a441, metalness: 1, roughness: 0.27 });
  const engraved = (map: THREE.Texture, color: number, roughness: number) =>
    new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness, map, bumpMap: map, bumpScale: 0.9, ...turned });
  const plateBrass = engraved(plateArt, 0xe6c689, 0.36);
  const limbBrass = engraved(limbArt, 0xdba94a, 0.3);
  const nameBrass = new THREE.MeshPhysicalMaterial({ color: 0xdba94a, metalness: 1, roughness: 0.3, map: nameArt, bumpMap: nameArt });
  const discBrass = new THREE.MeshPhysicalMaterial({ color: 0xd9a441, metalness: 1, roughness: 0.34, ...turned });
  const lacquer = new THREE.MeshPhysicalMaterial({
    color: 0xe0321c,
    metalness: 0,
    roughness: 0.35,
    clearcoat: 0.5,
    clearcoatRoughness: 0.12,
  });

  const root = new THREE.Group();
  scene.add(root);
  const groups = {} as Record<LayerName, THREE.Group>;
  (Object.keys(LAYERS) as LayerName[]).forEach((name) => {
    groups[name] = new THREE.Group();
    root.add(groups[name]);
  });

  const add = (group: THREE.Group, g: THREE.BufferGeometry, m: THREE.Material, z = 0) => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.z = z;
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  };

  // Mater: the body everything sits in.
  const disc = new THREE.Shape();
  disc.absarc(0, 0, LIMB_OUT, 0, TAU, false);
  add(groups.mater, planarUV(plateGeometry(disc, 0.05, 0.012), LIMB_OUT), discBrass, -0.05);
  add(groups.mater, planarUV(plateGeometry(ring(LIMB_OUT, LIMB_IN), 0.1, 0.01, 180), LIMB_OUT), limbBrass, 0.01);
  add(groups.mater, plateGeometry(throneShape(), 0.07, 0.014, 40), brass, -0.02);
  const name = add(groups.mater, planarUV(plateGeometry(roundedPlaque(0.46, 0.17), 0.012, 0.005, 16), 0.5), nameBrass, 0.066);
  name.position.y = 1.345;
  const shackle = add(groups.mater, new THREE.TorusGeometry(0.075, 0.018, 20, 60), brass, 0.02);
  shackle.position.y = 1.69;
  shackle.rotation.y = Math.PI / 2;
  const loop = add(groups.mater, new THREE.TorusGeometry(0.17, 0.02, 20, 90), brass, 0.02);
  loop.position.y = 1.9;

  // Plate: the sky grid for one place on Earth.
  const plateDisc = new THREE.Shape();
  plateDisc.absarc(0, 0, 1, 0, TAU, false);
  add(groups.plate, planarUV(plateGeometry(plateDisc, 0.02, 0.006, 180), 1), plateBrass);

  // Rete: the pierced star map.
  reteShapes().forEach((shape, i) => {
    add(groups.rete, plateGeometry(shape, 0.026, 0.007, i < 2 ? 160 : 60), brass, (i % 5) * 0.0006);
  });
  POINTERS.forEach((star) => {
    const [x, y] = platePosition(star);
    const bead = add(groups.rete, new THREE.SphereGeometry(0.017, 20, 14), brass, 0.024);
    bead.position.x = x;
    bead.position.y = y;
  });

  // Rule: the pointer you turn by hand.
  const rule = new THREE.Shape();
  rule.moveTo(-1.21, 0);
  rule.lineTo(-1.08, 0.055);
  rule.lineTo(-0.16, 0.055);
  rule.bezierCurveTo(-0.1, 0.055, -0.1, 0.1, 0, 0.1);
  rule.bezierCurveTo(0.1, 0.1, 0.1, 0, 0.16, 0);
  rule.lineTo(1.21, 0);
  rule.lineTo(1.08, -0.055);
  rule.lineTo(0.16, -0.055);
  rule.bezierCurveTo(0.1, -0.055, 0.1, -0.1, 0, -0.1);
  rule.bezierCurveTo(-0.1, -0.1, -0.1, 0, -0.16, 0);
  rule.closePath();
  const ruleMesh = add(groups.rule, plateGeometry(rule, 0.022, 0.008, 40), lacquer);
  ruleMesh.rotation.z = 0.62;
  const boss = add(groups.rule, new THREE.CylinderGeometry(0.05, 0.062, 0.05, 48), brass, 0.05);
  boss.rotation.x = Math.PI / 2;
  add(groups.rule, new THREE.SphereGeometry(0.04, 32, 20), brass, 0.072);

  // The wall it hangs on, which only shows its shadow.
  const wallMaterial = new THREE.ShadowMaterial({ color: 0x17324a, opacity: 0.3 });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), wallMaterial);
  wall.position.z = -0.55;
  wall.receiveShadow = true;
  scene.add(wall);

  const key = new THREE.DirectionalLight(0xfff1da, 2.4);
  key.position.set(-3.2, 4.4, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 16 });
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.008;
  key.shadow.radius = 5;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fd0ff, 0);
  rim.position.set(5, -1, -2);
  scene.add(rim);

  // Star field for the night half.
  const count = 1500;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < count; i++) {
    positions.set([(random() - 0.5) * 72, (random() - 0.5) * 34, -16 - random() * 6], i * 3);
    const b = 0.15 + Math.pow(random(), 6) * 0.85;
    colors.set([b * 0.95, b * 0.97, b], i * 3);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  starGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const starMaterial = new THREE.PointsMaterial({
    size: 2.2,
    sizeAttenuation: false,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const field = new THREE.Points(starGeometry, starMaterial);
  scene.add(field);

  const edge: Record<LayerName, THREE.Vector3> = {
    mater: new THREE.Vector3(0, -LIMB_OUT, 0),
    plate: new THREE.Vector3(0, -1, 0),
    rete: new THREE.Vector3(0, -0.98, 0),
    rule: new THREE.Vector3(-1.21 * Math.cos(0.62), -1.21 * Math.sin(0.62), 0),
  };

  return {
    scene,
    camera,
    setSky(angle) {
      groups.rete.rotation.z = angle;
    },
    setPose({ spread, night, tiltX, tiltY }) {
      (Object.keys(LAYERS) as LayerName[]).forEach((n) => {
        groups[n].position.z = LAYERS[n].rest + LAYERS[n].spread * spread;
      });
      root.rotation.set(tiltX, tiltY, 0);
      wallMaterial.opacity = 0.3 * Math.max(0, 1 - night * 2.2);
      wall.visible = wallMaterial.opacity > 0.002;
      starMaterial.opacity = night;
      field.visible = night > 0.01;
      key.intensity = 2.4 - night * 0.9;
      rim.intensity = night * 3;
      scene.environmentIntensity = 1 - night * 0.42;
    },
    anchor(layer, out) {
      root.updateMatrixWorld(true);
      return groups[layer].localToWorld(out.copy(edge[layer])).project(camera);
    },
    dispose() {
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
          o.geometry.dispose();
          (o.material as THREE.Material).dispose();
        }
      });
      [plateArt, limbArt, nameArt, lathe].forEach((t) => t.dispose());
      env.dispose();
      key.dispose();
    },
  };
}

function roundedPlaque(w: number, h: number) {
  const s = new THREE.Shape();
  const r = h / 2;
  s.absarc(w / 2 - r, 0, r, -Math.PI / 2, Math.PI / 2, false);
  s.absarc(-w / 2 + r, 0, r, Math.PI / 2, Math.PI * 1.5, false);
  s.closePath();
  return s;
}
