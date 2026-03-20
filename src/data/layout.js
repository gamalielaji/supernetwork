/*
═══════════════════════════════════════════════════════════════════════════════
  SUPERNETWORK — 3D LAYOUT ENGINE
  Fibonacci sphere distribution for network graph visualization
═══════════════════════════════════════════════════════════════════════════════
*/
import { TYPE_META } from "./schema";

const PHI = (1 + Math.sqrt(5)) / 2;

// Distribute N points on a sphere of given radius using Fibonacci spiral
function fibSphere(n, radius) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1 || 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = (2 * Math.PI * i) / PHI;
    pts.push([
      Math.cos(theta) * r * radius,
      y * radius,
      Math.sin(theta) * r * radius,
    ]);
  }
  return pts;
}

// Seeded pseudo-random for deterministic jitter
function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Compute 3D positions for all graph nodes.
 * Groups nodes by type, places each group in its designated zone.
 */
export function computeLayout(nodes) {
  const groups = {};
  nodes.forEach((n) => {
    const t = n.type ?? 0;
    if (!groups[t]) groups[t] = [];
    groups[t].push(n);
  });

  const positions = {};
  const rand = seededRand(42);

  Object.entries(groups).forEach(([typeIdx, group]) => {
    const meta = TYPE_META[typeIdx] || TYPE_META[0];
    const [cx, cy, cz] = meta.zone;
    const r = meta.zoneR || 200;
    const pts = fibSphere(group.length, r);

    group.forEach((node, i) => {
      const [px, py, pz] = pts[i] || [0, 0, 0];
      const jx = (rand() - 0.5) * 20;
      const jy = (rand() - 0.5) * 20;
      const jz = (rand() - 0.5) * 20;
      positions[node.id] = [cx + px + jx, cy + py + jy, cz + pz + jz];
    });
  });

  return positions;
}
