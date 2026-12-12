'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { loadMotion, type Motion } from './gsap';

type Build = (ctx: Motion & { el: HTMLElement; desktop: boolean }) => void | (() => void);

/**
 * ScrollScene: builds GSAP timelines scoped to `ref`.
 * CSS always describes the finished, readable state; scenes only animate towards it.
 * With reduced motion the build never runs, so that end state is what visitors see.
 */
export function useScene(ref: RefObject<HTMLElement | null>, build: Build) {
  const saved = useRef(build);
  useEffect(() => {
    let dead = false;
    let revert = () => {};
    loadMotion().then((m) => {
      const el = ref.current;
      if (dead || !el) return;
      const mm = m.gsap.matchMedia(el);
      mm.add(
        {
          desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
          small: '(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)',
        },
        (c) => saved.current({ ...m, el, desktop: !!c.conditions?.desktop }),
      );
      revert = () => mm.revert();
    });
    return () => {
      dead = true;
      revert();
    };
  }, [ref]);
}
