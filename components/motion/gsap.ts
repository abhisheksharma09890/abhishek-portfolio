import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger';

export type Motion = { gsap: typeof Gsap; ScrollTrigger: typeof ST };
let pending: Promise<Motion> | undefined;

/** GSAP is loaded once, after hydration, so it never blocks first paint. */
export function loadMotion(): Promise<Motion> {
  pending ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
    g.gsap.registerPlugin(s.ScrollTrigger);
    g.gsap.defaults({ ease: 'none' });
    document.fonts?.ready.then(() => s.ScrollTrigger.refresh());
    return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger };
  });
  return pending;
}
