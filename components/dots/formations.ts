/**
 * Shapes the dots can take. Each is a list of positions (x, y, z, size) and colours (r, g, b, a).
 * One unit is half the height of the canvas. Random numbers are seeded, so every visit looks the same.
 */
export type Formation = { pos: Float32Array; col: Float32Array };
type Put = (i: number, x: number, y: number, z: number, size: number, c: string, a?: number) => void;

const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const rgb = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255);

export function random(seed = 7) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shape(n: number, draw: (put: Put) => void): Formation {
  const pos = new Float32Array(n * 4);
  const col = new Float32Array(n * 4);
  const cache = new Map<string, number[]>();
  draw((i, x, y, z, size, c, a = 1) => {
    if (!cache.has(c)) cache.set(c, rgb(c));
    pos.set([x, y, z, size], i * 4);
    col.set([...cache.get(c)!, a], i * 4);
  });
  return { pos, col };
}

const RAINBOW = ['#8A7FD6', '#5AA9E6', '#6FCF97', '#F2A33A', '#F28DB2', '#F2D45C', '#F4F3EF'];

/** Loose dots everywhere: raw data before anyone has touched it. */
export const noise = (n: number, wide: number) =>
  shape(n, (put) => {
    const r = random(11);
    for (let i = 0; i < n; i++)
      put(
        i,
        (r() - 0.5) * 2.5 * wide,
        (r() - 0.5) * 2.5,
        (r() - 0.5) * 2.2,
        1.4 + r() * r() * 5,
        RAINBOW[(r() * 7) | 0],
        0.35 + r() * 0.6,
      );
  });

/** The same dots in tidy rows and columns. */
export const table = (n: number, wide: number) =>
  shape(n, (put) => {
    const w = Math.min(2.7, wide * 1.7);
    const h = 1.06;
    const cols = Math.ceil(Math.sqrt((n * w) / h));
    const rows = Math.ceil(n / cols);
    for (let i = 0; i < n; i++) {
      const c = i % cols;
      const r = (i / cols) | 0;
      const head = r < 3 || c < 3;
      put(
        i,
        (c / (cols - 1) - 0.5) * w,
        0.13 + (0.5 - r / (rows - 1)) * h,
        0,
        head ? 3.6 : 3,
        head ? '#FFFFFF' : '#A79DF0',
        head ? 1 : 0.9,
      );
    }
  });

/** A bar chart. The heights are a drawing, not a dataset. */
export const bars = (n: number, wide: number) =>
  shape(n, (put) => {
    const heights = [0.3, 0.42, 0.36, 0.5, 0.46, 0.62, 0.55, 0.68, 1.02];
    const total = heights.reduce((a, b) => a + b);
    const w = Math.min(2.7, wide * 1.7);
    const slot = w / heights.length;
    const bw = slot * 0.66;
    let i = 0;
    heights.forEach((h, b) => {
      const last = b === heights.length - 1;
      const count = last ? n - i : Math.round((n * h) / total);
      const cols = Math.max(4, Math.round(Math.sqrt((count * bw) / h)));
      const rows = Math.ceil(count / cols);
      for (let k = 0; k < count; k++, i++)
        put(
          i,
          -w / 2 + slot * (b + 0.17) + ((k % cols) / (cols - 1)) * bw,
          -0.42 + (((k / cols) | 0) / rows) * h,
          0,
          3.2,
          last ? '#F7AE48' : b % 2 ? '#6CB8F2' : '#A79DF0',
          last ? 1 : 0.92,
        );
    });
  });

/** Every dot pulled into one. */
export const one = (n: number) =>
  shape(n, (put) => {
    for (let i = 0; i < n; i++) {
      const r = 0.15 * Math.sqrt(i / n);
      put(i, Math.cos(i * GOLDEN) * r, 0.12 + Math.sin(i * GOLDEN) * r, 0, 4, '#F2A33A', 0.9);
    }
  });

/** A dotted Earth. `haze` is how far the second set of dots has lifted off the surface (0 = hidden). */
export const globe = (n: number, land: (lon: number, lat: number) => boolean, haze: number, day = false) =>
  shape(n, (put) => {
    const r = random(5);
    const ground = Math.round(n * (day ? 1 : 0.72));
    const spots: [number, number, number][] = [];
    const sea: [number, number, number][] = [];
    // Oversample the sphere, then keep the land and a thin scatter of sea.
    for (let k = 0, m = ground * 3; k < m; k++) {
      const y = 1 - (2 * (k + 0.5)) / m;
      const a = k * GOLDEN;
      const c = Math.sqrt(1 - y * y);
      const p: [number, number, number] = [Math.sin(a) * c, y, Math.cos(a) * c];
      (land((Math.atan2(p[0], p[2]) * 180) / Math.PI, (Math.asin(y) * 180) / Math.PI) ? spots : sea).push(p);
    }
    const keep = Math.min(spots.length, Math.round(ground * 0.85));
    for (let i = 0; i < ground; i++) {
      const isLand = i < keep;
      const from = isLand ? spots : sea;
      const p = from[Math.floor((i - (isLand ? 0 : keep)) * (from.length / (isLand ? keep : ground - keep)))];
      put(i, ...p, isLand ? 3 : 1.8, day ? '#6F63C9' : isLand ? '#A9C8F5' : '#4C5FA8', isLand ? 0.95 : 0.5);
    }
    const dust = ['#F2A33A', '#F28DB2', '#F2D45C'];
    for (let i = ground; i < n; i++) {
      const y = r() * 2 - 1;
      const a = r() * TAU;
      const c = Math.sqrt(1 - y * y);
      const up = haze ? 1.04 + r() * r() * 0.34 * haze : 0.98;
      put(
        i,
        Math.sin(a) * c * up,
        y * up,
        Math.cos(a) * c * up,
        1.6 + r() * 2.4,
        dust[i % 3],
        haze ? 0.9 : 0,
      );
    }
  });

/** A packed night crowd, tier over tier. */
export const crowd = (n: number, wide: number) =>
  shape(n, (put) => {
    const r = random(3);
    const rows = 26;
    const per = Math.ceil(n / rows);
    for (let i = 0; i < n; i++) {
      const row = (i / per) | 0;
      const u = (i % per) / per - 0.5;
      const y = 1 - (row / rows) * 2.1;
      put(
        i,
        (u + (row % 2) * (0.5 / per)) * 2.7 * wide + (r() - 0.5) * 0.02,
        y - Math.cos(u * 3) * 0.16 + (r() - 0.5) * 0.02,
        -0.4 + (row / rows) * 0.9,
        3 + r() * 2.6,
        RAINBOW[(r() * 7) | 0],
        0.55 + r() * 0.45,
      );
    }
  });

/** Concentric carved rings, like looking straight up into a temple dome. */
export const dome = (n: number) =>
  shape(n, (put) => {
    const rings = 17;
    const weight = Array.from({ length: rings }, (_, k) => k + 2);
    const total = weight.reduce((a, b) => a + b);
    let i = 0;
    weight.forEach((w, k) => {
      const count = k === rings - 1 ? n - i : Math.round((n * w) / total);
      const petals = 8 + (k >> 2) * 8;
      const base = 0.12 + k * 0.066;
      for (let j = 0; j < count; j++, i++) {
        const a = (j / count) * TAU;
        // Every ring is scalloped; alternate rings are offset by half a petal.
        const wave = Math.abs(Math.sin((a * petals) / 2 + (k % 2 ? Math.PI / 2 : 0)));
        const rad = base + wave * 0.052;
        put(
          i,
          Math.cos(a) * rad,
          Math.sin(a) * rad,
          -0.55 + k * 0.05,
          2.2 + wave * 1.2,
          k % 4 === 0 ? '#C9791A' : k % 2 ? '#B08A55' : '#8C6A3C',
          0.5 + wave * 0.45,
        );
      }
    });
  });
