'use client';
import { useRef } from 'react';
import { useScene } from '@/components/motion/useScene';

/** Scrubbed exit: the headline lifts away while the orbit opens out. */
export function HeroExit() {
  const ref = useRef<HTMLSpanElement>(null);
  useScene(ref, ({ gsap, el, desktop }) => {
    const hero = el.parentElement!;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    });
    tl.to(hero.querySelector('[data-hero-copy]'), { autoAlpha: 0, y: -60, scale: 0.97, duration: 0.6 }, 0);
    if (desktop)
      tl.to(hero.querySelectorAll('[data-orbit]'), { scale: 1.35, autoAlpha: 0, duration: 0.7 }, 0.1);

    if (!desktop || !matchMedia('(hover: hover)').matches) return;
    // Near layers follow the pointer, far ones move against it, so the flat page gains depth.
    const move = (e: PointerEvent) => {
      hero.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3));
      hero.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3));
    };
    hero.addEventListener('pointermove', move);
    return () => hero.removeEventListener('pointermove', move);
  });
  return <span ref={ref} hidden />;
}
