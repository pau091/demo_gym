import { forwardRef, useMemo } from 'react';
import styles from './Lightning.module.css';

type Point = [number, number];

interface LightningProps {
  /** Tamaño del lienzo SVG (viewBox). */
  width?: number;
  height?: number;
  from: Point;
  to: Point;
  seed?: number;
  /** Número de ramificaciones secundarias. */
  branches?: number;
  /** Desplazamiento máximo del zigzag (proporción de la longitud). */
  roughness?: number;
  className?: string;
}

function random(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Genera un trazo quebrado entre dos puntos por desplazamiento de punto medio. */
function bolt(a: Point, b: Point, rough: number, rand: () => number, depth = 6): Point[] {
  let pts: Point[] = [a, b];
  let disp = Math.hypot(b[0] - a[0], b[1] - a[1]) * rough;
  for (let i = 0; i < depth; i++) {
    const next: Point[] = [pts[0]];
    for (let j = 0; j < pts.length - 1; j++) {
      const [x1, y1] = pts[j];
      const [x2, y2] = pts[j + 1];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const nx = -(y2 - y1) / len;
      const ny = (x2 - x1) / len;
      const off = (rand() - 0.5) * disp;
      next.push([(x1 + x2) / 2 + nx * off, (y1 + y2) / 2 + ny * off], pts[j + 1]);
    }
    pts = next;
    disp *= 0.55;
  }
  return pts;
}

const toPath = (pts: Point[]) =>
  pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');

/**
 * Relámpago procedural en SVG. Invisible por defecto: se activa con
 * strike() (animations/electric.ts) en momentos concretos.
 */
export const Lightning = forwardRef<SVGSVGElement, LightningProps>(function Lightning(
  { width = 400, height = 200, from, to, seed = 7, branches = 3, roughness = 0.28, className = '' },
  ref,
) {
  const { main, forks } = useMemo(() => {
    const rand = random(seed);
    const mainPts = bolt(from, to, roughness, rand);
    const forkPaths: string[] = [];
    for (let i = 0; i < branches; i++) {
      const start = mainPts[Math.floor((0.2 + rand() * 0.6) * mainPts.length)];
      const ang = Math.atan2(to[1] - from[1], to[0] - from[0]) + (rand() - 0.5) * 1.6;
      const len = Math.hypot(to[0] - from[0], to[1] - from[1]) * (0.18 + rand() * 0.22);
      const end: Point = [start[0] + Math.cos(ang) * len, start[1] + Math.sin(ang) * len];
      forkPaths.push(toPath(bolt(start, end, roughness * 1.1, rand, 4)));
    }
    return { main: toPath(mainPts), forks: forkPaths };
  }, [from, to, seed, branches, roughness]);

  return (
    <svg
      ref={ref}
      className={`${styles.bolt} ${className}`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className={styles.glow} d={main} pathLength={1} />
      {forks.map((d, i) => (
        <path key={i} className={styles.fork} d={d} pathLength={1} />
      ))}
      <path className={styles.core} d={main} pathLength={1} />
    </svg>
  );
});
