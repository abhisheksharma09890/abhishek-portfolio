import type { Look } from './field';
import { bars, crowd, dome, globe, noise, one, table, type Formation } from './formations';
import { LAND } from './land';

export type SceneName = 'signal' | 'orbit' | 'hush' | 'horizon';
export type Scene = {
  make: (n: number, aspect: number) => Formation[];
  look: (p: number, time: number, aspect: number) => Look;
  /** The moment shown to visitors who have asked for less motion. */
  still: number;
  /** Dots on laptops and on phones. */
  count: [number, number];
};

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 before `a`, 1 after `b`, eased between. */
export const ramp = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const linear = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

let bits: Uint8Array | undefined;
const land = (lon: number, lat: number) => {
  bits ??= Uint8Array.from(atob(LAND), (c) => c.charCodeAt(0));
  const x = Math.min(239, Math.floor(((lon + 180) / 360) * 240));
  const y = Math.min(119, Math.floor(((90 - lat) / 180) * 120));
  const k = y * 240 + x;
  return !!(bits[k >> 3] & (1 << (k & 7)));
};

/** Turn and tilt that bring India to face the visitor. */
const INDIA: [number, number] = [-1.36, 0.36];

export const scenes: Record<SceneName, Scene> = {
  signal: {
    count: [7600, 3400],
    still: 0.54,
    make: (n, a) => [noise(n, a), table(n, a), bars(n, a), one(n)],
    look: (p, time) => ({
      at: linear(p, 0.08, 0.26) + linear(p, 0.34, 0.5) + linear(p, 0.58, 0.74),
      stir: 0.05 * (1 - ramp(p, 0.08, 0.26)) + 0.002,
      turn: [Math.sin(time * 0.1) * 0.12 * (1 - ramp(p, 0.08, 0.26)), 0],
      zoom: 1 + 0.16 * (1 - ramp(p, 0, 0.26)),
    }),
  },
  orbit: {
    count: [9000, 4200],
    still: 0.55,
    make: (n, a) => [noise(n, a * 1.2), globe(n, land, 0), globe(n, land, 1)],
    look: (p, time, aspect) => {
      const turn = INDIA[0] - 1.7 * (1 - ramp(p, 0, 0.46)) + Math.sin(time * 0.2) * 0.1;
      return {
        at: linear(p, 0.02, 0.2) + linear(p, 0.24, 0.5),
        turn: [p < 0.2 ? 0 : turn, turn],
        tilt: [p < 0.2 ? 0 : INDIA[1], INDIA[1]],
        solid: [p < 0.2 ? 0 : 1, 1],
        zoom: (1 + ((aspect < 1 ? 0.42 : 0.62) - 1) * ramp(p, 0, 0.2)) * (1 - 0.35 * ramp(p, 0.68, 0.86)),
        x: aspect < 1 ? 0 : 0.5 * ramp(p, 0, 0.3) - 0.1,
        y: aspect < 1 ? -0.06 * ramp(p, 0, 0.2) : 0,
        fade: 1 - ramp(p, 0.75, 0.84),
      };
    },
  },
  hush: {
    count: [7200, 3400],
    still: 0.5,
    make: (n, a) => [crowd(n, a), dome(n)],
    look: (p, time, aspect) => ({
      at: linear(p, 0.12, 0.44),
      stir: 0.012 * (1 - ramp(p, 0.1, 0.36)),
      turn: [0, 0],
      zoom: (aspect < 1 ? 0.72 : 1) * (1 + 3.2 * ramp(p, 0.54, 0.8) ** 2),
      y: Math.sin(time * 6) * 0.008 * (1 - ramp(p, 0.1, 0.3)),
      fade: 1 - ramp(p, 0.64, 0.74),
    }),
  },
  horizon: {
    count: [6500, 2600],
    still: 0.5,
    make: (n) => [globe(n, land, 0, true)],
    look: (p, time) => ({
      at: 0,
      turn: [INDIA[0] + 0.5 - p * 1 + time * 0.015, 0],
      tilt: [0.75, 0],
      solid: [1, 1],
      zoom: 0.83,
      fade: 0.62,
    }),
  },
};
