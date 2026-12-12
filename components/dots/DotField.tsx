'use client';
import { useEffect, useRef, type RefObject } from 'react';
import { inTurn } from '@/components/motion/inTurn';
import type { SceneName } from './scenes';

/**
 * A canvas of dots driven by how far `track` has scrolled.
 * Built only when it is about to appear and drawn only while it is on screen.
 * With reduced motion it draws one finished picture and stops.
 */
export function DotField({
  scene: name,
  track,
  className,
  pinned = true,
  onProgress,
}: {
  scene: SceneName;
  track: RefObject<HTMLElement | null>;
  className?: string;
  /** Pinned scenes run while the track is stuck; others run while it crosses the screen. */
  pinned?: boolean;
  onProgress?: (p: number) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const report = useRef(onProgress);

  useEffect(() => {
    const canvas = ref.current!;
    const box = track.current!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let dead = false;
    let seen = false;
    let built = false;
    let drawAt: ((p: number, time: number) => void) | undefined;
    let stop = () => {};
    let p = -1;

    const target = () => {
      const r = box.getBoundingClientRect();
      const t = pinned ? -r.top / (r.height - innerHeight) : (innerHeight - r.top) / (innerHeight + r.height);
      return Math.min(1, Math.max(0, t));
    };
    const tick = (ms: number) => {
      frame = 0;
      const to = target();
      p = p < 0 || Math.abs(to - p) < 0.0004 ? to : p + (to - p) * 0.16;
      report.current?.(p);
      drawAt?.(p, ms / 1000);
      if (seen && !dead) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!still && seen && !frame) frame = requestAnimationFrame(tick);
    };

    const ptr: [number, number, number] = [0, 0, 0];
    const move = (e: PointerEvent) => {
      if (!seen || e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      ptr[0] = (((e.clientX - r.left) / r.width) * 2 - 1) * (r.width / r.height);
      ptr[1] = 1 - ((e.clientY - r.top) / r.height) * 2;
      ptr[2] = 1;
    };

    const build = () =>
      inTurn(async () => {
        const [{ createField }, { scenes }] = await Promise.all([import('./field'), import('./scenes')]);
        if (dead) return;
        const scene = scenes[name];
        let aspect = canvas.clientWidth / canvas.clientHeight || 1;
        const field = createField(canvas, scene.make(scene.count[innerWidth < 768 ? 1 : 0], aspect));
        if (!field) return;
        const paint = (at: number, time: number) => {
          const look = scene.look(at, time, aspect);
          // The still version shows all its text at once, so the picture moves over to make room.
          if (still && pinned && aspect > 1.2) look.x = 0.62;
          field.draw(look, time, ptr);
        };
        const watch = new ResizeObserver(() => {
          // Phone address bars change the height mid-scroll; a redraw at the new size is enough.
          if (!canvas.clientWidth) return;

          aspect = canvas.clientWidth / canvas.clientHeight;
          field.resize();
          paint(still ? scene.still : Math.max(p, 0), 0);
        });
        watch.observe(canvas);
        drawAt = paint;
        paint(still ? scene.still : target(), 0);
        canvas.dataset.ready = '';
        stop = () => {
          watch.disconnect();
          field.stop();
        };
        wake();
      });

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || built) return;
        built = true;
        near.disconnect();
        build();
      },
      { rootMargin: '70% 0px' },
    );
    const live = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      // A jump straight past the scene still has to leave it in its final state.
      if (!seen && p >= 0) report.current?.((p = target()));
      wake();
    });
    near.observe(box);
    live.observe(box);
    addEventListener('pointermove', move, { passive: true });
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      near.disconnect();
      live.disconnect();
      removeEventListener('pointermove', move);
      stop();
    };
  }, [name, pinned, track]);

  return <canvas ref={ref} className={className} aria-hidden="true" data-dots={name} />;
}
