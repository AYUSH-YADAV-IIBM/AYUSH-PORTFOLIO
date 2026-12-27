/**
 * Generates deterministic 3D point-cloud targets for morphing:
 * 1. Core Sphere + Orbital Data Rings (Hero)
 * 2. Twisted Torus Knot (About / Transition)
 * 3. Layered Cybersecurity Shield Lattice (Cybersecurity Section)
 * 4. Architectural Network Cube Lattice (Projects / Contact)
 */
export interface ParticleGeometryData {
  positions: Float32Array;
  torusPositions: Float32Array;
  shieldPositions: Float32Array;
  latticePositions: Float32Array;
  scales: Float32Array;
  seeds: Float32Array;
  colorMix: Float32Array;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateCyberParticleData(count: number): ParticleGeometryData {
  const rand = seededRandom(20261227);

  const positions = new Float32Array(count * 3);
  const torusPositions = new Float32Array(count * 3);
  const shieldPositions = new Float32Array(count * 3);
  const latticePositions = new Float32Array(count * 3);
  const scales = new Float32Array(count);
  const seeds = new Float32Array(count);
  const colorMix = new Float32Array(count);

  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const t = i / count;

    // 1. HERO: Layered Futuristic Digital Core (inner core + Fibonacci shell + angled orbital rings)
    if (t < 0.56) {
      // Main outer sculpted shell with subtle latitude banding
      const u = i / Math.floor(count * 0.56);
      const y = 1 - u * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const bandNoise = Math.sin(y * 12.0) * 0.06 + (rand() - 0.5) * 0.09;
      const r = 1.65 + bandNoise;
      positions[i3] = Math.cos(theta) * radiusAtY * r;
      positions[i3 + 1] = y * r * 1.06;
      positions[i3 + 2] = Math.sin(theta) * radiusAtY * r;
    } else if (t < 0.78) {
      // Inner dense glowing core
      const r = 0.25 + Math.pow(rand(), 0.7) * 0.72;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      positions[i3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = r * Math.cos(phi);
    } else if (t < 0.9) {
      // Angled orbital security ring A
      const angle = rand() * Math.PI * 2;
      const ringR = 2.28 + (rand() - 0.5) * 0.2;
      const x = Math.cos(angle) * ringR;
      const z = Math.sin(angle) * ringR;
      const y = (rand() - 0.5) * 0.06;
      // Tilt around X
      const tilt = 0.48;
      positions[i3] = x;
      positions[i3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt);
      positions[i3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt);
    } else {
      // Counter-angled orbital ring B
      const angle = rand() * Math.PI * 2;
      const ringR = 2.65 + (rand() - 0.5) * 0.14;
      const x = Math.cos(angle) * ringR;
      const z = Math.sin(angle) * ringR;
      const y = (rand() - 0.5) * 0.04;
      const tiltX = -0.35;
      const tiltZ = 0.35;
      const y1 = y * Math.cos(tiltX) - z * Math.sin(tiltX);
      const z1 = y * Math.sin(tiltX) + z * Math.cos(tiltX);
      positions[i3] = x * Math.cos(tiltZ) - y1 * Math.sin(tiltZ);
      positions[i3 + 1] = x * Math.sin(tiltZ) + y1 * Math.cos(tiltZ);
      positions[i3 + 2] = z1;
    }

    // 2. ABOUT / TRANSITION: Sculpted Torus Knot
    const p = 2;
    const q = 3;
    const uKnot = t * Math.PI * 2 * 3.0 + rand() * 0.08;
    const R = 1.45;
    const rKnot = 0.58;
    const cosQ = Math.cos(q * uKnot);
    const sinQ = Math.sin(q * uKnot);
    const cosP = Math.cos(p * uKnot);
    const sinP = Math.sin(p * uKnot);
    const spread = (rand() - 0.5) * 0.28;
    const spread2 = (rand() - 0.5) * 0.28;
    torusPositions[i3] = (R + rKnot * cosQ) * cosP + spread;
    torusPositions[i3 + 1] = (R + rKnot * cosQ) * sinP + spread2;
    torusPositions[i3 + 2] = rKnot * sinQ + (rand() - 0.5) * 0.26;

    // 3. CYBERSECURITY: 3D Geometric Shield Crest
    const sLayer = rand() < 0.72 ? 0 : 1;
    if (sLayer === 0) {
      // Parametric shield silhouette extruded with depth curvature
      const sy = rand() * 2.0 - 1.0; // -1 bottom tip to +1 top edge
      // Width narrows smoothly toward bottom tip (-1) and curves gently at top
      const widthProfile =
        sy >= 0.35
          ? 1.55 - Math.pow((sy - 0.35) / 0.65, 2) * 0.3
          : 1.55 * Math.pow((sy + 1.0) / 1.35, 0.72);
      const side = rand() * 2.0 - 1.0;
      const sx = side * widthProfile;
      // Slightly push more particles onto the border for crisp shield contour
      const isEdge = rand() < 0.35;
      const edgeX = isEdge ? Math.sign(side || 1) * widthProfile * (0.94 + rand() * 0.06) : sx;
      const depthCurve = Math.cos(edgeX * 0.7) * 0.42 + (rand() - 0.5) * 0.16;
      shieldPositions[i3] = edgeX * 1.15;
      shieldPositions[i3 + 1] = sy * 1.85;
      shieldPositions[i3 + 2] = depthCurve + (rand() < 0.5 ? 0.12 : -0.12);
    } else {
      // Protective halo ring around the shield
      const ang = rand() * Math.PI * 2;
      const rad = 2.45 + (rand() - 0.5) * 0.12;
      shieldPositions[i3] = Math.cos(ang) * rad;
      shieldPositions[i3 + 1] = Math.sin(ang) * rad * 0.92;
      shieldPositions[i3 + 2] = (rand() - 0.5) * 0.45 - 0.4;
    }

    // 4. PROJECTS / LOWER: Architectural 3D Network Cube Lattice
    const cubeSide = Math.ceil(Math.cbrt(count));
    const xi = i % cubeSide;
    const yi = Math.floor(i / cubeSide) % cubeSide;
    const zi = Math.floor(i / (cubeSide * cubeSide));
    const norm = (v: number) => (v / Math.max(cubeSide - 1, 1) - 0.5) * 3.4;
    if (rand() < 0.72) {
      latticePositions[i3] = norm(xi) + (rand() - 0.5) * 0.08;
      latticePositions[i3 + 1] = norm(yi) + (rand() - 0.5) * 0.08;
      latticePositions[i3 + 2] = norm(zi) + (rand() - 0.5) * 0.08;
    } else {
      // Outer drifting network nodes
      const ang = rand() * Math.PI * 2;
      const rr = 2.5 + rand() * 1.5;
      latticePositions[i3] = Math.cos(ang) * rr;
      latticePositions[i3 + 1] = (rand() - 0.5) * 3.8;
      latticePositions[i3 + 2] = Math.sin(ang) * rr * 0.7;
    }

    scales[i] = 0.55 + Math.pow(rand(), 2.2) * 1.45;
    seeds[i] = rand();
    colorMix[i] = rand();
  }

  return {
    positions,
    torusPositions,
    shieldPositions,
    latticePositions,
    scales,
    seeds,
    colorMix,
  };
}
