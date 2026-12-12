'use client';
import { useRef } from 'react';
import { DotField } from '@/components/dots/DotField';
import type { SceneName } from '@/components/dots/scenes';
import type { Line } from '@/content/interludes';
import s from './interlude.module.css';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => t * t * (3 - 2 * t);
const ramp = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

/**
 * A full-screen scene between two sections. It sticks while the visitor scrolls through it and ends on the
 * colour the next section starts with, so there is no visible cut.
 */
export function Interlude({
  scene,
  copy,
  screens,
  over,
  close,
  end,
  counter,
}: {
  scene: SceneName;
  copy: { alt: string; label: string; lines: Line[] };
  /** Height of the scroll track, in screens. */
  screens: number;
  /** How far the next section slides over the end of the scene, in screens. */
  over: number;
  /** The stretch of scroll over which the scene turns into the next section's colour. */
  close: [number, number];
  /** Ground colour of the next section. */
  end: string;
  counter?: { tag: string; years: number; unit: string };
}) {
  const track = useRef<HTMLDivElement>(null);
  const shown = useRef(-1);

  const onProgress = (p: number) => {
    const el = track.current!;
    const top = el.getBoundingClientRect().top;
    // 0 as the top edge enters the screen, 1 once it fills it.
    el.style.setProperty('--in', clamp(1 - top / innerHeight).toFixed(3));
    // The site nav turns see-through while a dark scene is behind it.
    const night = top < 40 && p < close[0] * 0.6 + close[1] * 0.4 && !(scene === 'hush' && p > 0.24);
    if (night) document.documentElement.dataset.night = scene;
    else if (document.documentElement.dataset.night === scene) delete document.documentElement.dataset.night;
    if (p === shown.current) return;
    shown.current = p;
    el.style.setProperty('--p', p.toFixed(4));
    el.style.setProperty('--iris', ramp(p, ...close).toFixed(4));
    el.querySelectorAll<HTMLElement>('[data-from]').forEach((n) => {
      const a = +n.dataset.from!;
      const b = +n.dataset.to!;
      const on = ramp(p, a, a + 0.06);
      const off = ramp(p, b - 0.05, b);
      n.style.opacity = String(on * (1 - off));
      n.style.filter = on * (1 - off) > 0.99 ? 'none' : `blur(${((1 - on + off) * 14).toFixed(1)}px)`;
      n.style.transform = `translateY(${((1 - on) * 46 - off * 46).toFixed(1)}px)`;
    });
    const num = el.querySelector<HTMLElement>('[data-count]');
    if (num && counter) {
      const years = String(Math.round(counter.years * clamp((p - 0.23) / 0.22)));
      if (num.textContent !== years) num.textContent = years;
      // Fall into the digits until their colour is all there is.
      num.style.transform = `scale(${(1 + 130 * ramp(p, 0.69, 0.87) ** 4).toFixed(3)})`;
      el.querySelector<HTMLElement>('[data-hud]')!.style.opacity = String(ramp(p, 0.2, 0.25));
      el.querySelectorAll<HTMLElement>('[data-hud] > :not([data-count])').forEach((n) => {
        n.style.opacity = String(1 - ramp(p, 0.68, 0.73));
      });
    }
  };

  return (
    <div
      ref={track}
      className={s.track}
      data-interlude={scene}
      data-testid={`interlude-${scene}`}
      style={{ '--screens': screens, '--over': over, '--end': end } as React.CSSProperties}
    >
      <div className={s.stage} data-scene={scene}>
        <div className={s.warm} aria-hidden="true" />
        <DotField scene={scene} track={track} className={s.canvas} onProgress={onProgress} />
        {scene === 'orbit' && (
          <svg className={s.paths} viewBox="-400 -300 800 600" aria-hidden="true">
            <ellipse rx="345" ry="92" transform="rotate(-18)" pathLength={1} />
            <ellipse rx="300" ry="120" transform="rotate(38)" pathLength={1} />
            <g transform="rotate(-18)">
              <circle r="5" className={s.sat} />
            </g>
          </svg>
        )}
        <p className="sr">{copy.alt}</p>
        <div className={s.lines}>
          {copy.lines.map((l) => (
            <p key={l.text} data-from={l.show[0]} data-to={l.show[1]} data-dark={l.dark}>
              {l.text}
            </p>
          ))}
        </div>
        {counter && (
          <div className={s.hud} data-hud="">
            <span className={s.tag}>{counter.tag}</span>
            <b data-count="">{counter.years}</b>
            <span className={s.unit}>{counter.unit}</span>
          </div>
        )}
        <span className={s.label}>{copy.label}</span>
        <div className={s.rail} aria-hidden="true">
          <i />
        </div>
        <div className={s.iris} aria-hidden="true" />
      </div>
    </div>
  );
}
