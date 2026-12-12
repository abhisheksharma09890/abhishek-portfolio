'use client';
import { useEffect } from 'react';
import { loadMotion } from './gsap';
import { inTurn } from './inTurn';

/** One place for page-wide motion: entrance observer, loop pausing and smooth scroll. */
export function MotionRoot() {
  useEffect(() => {
    const rise = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.setAttribute('data-in', '');
          rise.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' },
    );
    document.querySelectorAll('.rise, [data-see]').forEach((n) => rise.observe(n));

    const live = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.setAttribute('data-live', e.isIntersecting ? 'on' : 'off')),
      { rootMargin: '80px' },
    );
    document.querySelectorAll('[data-live]').forEach((n) => live.observe(n));

    // Scenes wake their own section; once all are awake, measure the page for good.
    inTurn(() => {
      document.documentElement.classList.remove('lazy');
      return loadMotion();
    }).then(({ ScrollTrigger }) => ScrollTrigger.refresh());

    let w = innerWidth;
    const size = () => {
      const d = document.documentElement;
      // Phone URL bars change the height while scrolling; only react when the width changes there.
      if (matchMedia('(pointer: coarse)').matches && innerWidth === w) return;
      w = innerWidth;
      d.style.setProperty('--vw', String(d.clientWidth));
      d.style.setProperty('--vh', String(innerHeight));
    };
    addEventListener('resize', size);

    let stop = () => {};
    let dead = false;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      Promise.all([loadMotion(), import('lenis')]).then(([{ gsap, ScrollTrigger }, { default: Lenis }]) => {
        if (dead) return;
        const lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.12 });
        const tick = (t: number) => lenis.raf(t * 1000);
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
        stop = () => {
          gsap.ticker.remove(tick);
          lenis.destroy();
        };
      });
    }
    return () => {
      dead = true;
      rise.disconnect();
      live.disconnect();
      removeEventListener('resize', size);
      stop();
    };
  }, []);
  return null;
}
