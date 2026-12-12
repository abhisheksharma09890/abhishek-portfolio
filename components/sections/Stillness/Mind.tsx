'use client';
import { useState } from 'react';
import { Eyebrow, type Vars } from '@/components/ui';
import { cue } from '@/components/sound/cue';
import { mind } from '@/content/stillness';
import { edges, nodes } from './brain';
import s from './mind.module.css';

const frac = (i: number, k: number) => Math.round((((i * 37 + k * 53) % 97) / 97) * 100) / 100;
const signals = Array.from({ length: 30 }, (_, i) => {
  const [a, b] = edges[(i * 23 + 5) % edges.length];
  const [p, q] = i % 2 ? [nodes[a], nodes[b]] : [nodes[b], nodes[a]];
  return {
    path: `M${p[0]} ${p[1]}L${q[0]} ${q[1]}`,
    d: (0.5 + frac(i, 1) * 0.7).toFixed(2),
    at: (-3 * frac(i, 2)).toFixed(2),
  };
});

/** Both traces repeat after 1040 units, so sliding by half the width loops cleanly. */
const trace = (f: (i: number) => number) =>
  'M' + Array.from({ length: 261 }, (_, i) => `${i * 8} ${f(i % 130).toFixed(1)}`).join('L');
const busy = trace((i) => 30 + (((i * 7919 + i * i * 31) % 101) / 101 - 0.5) * 52);
const calm = trace((i) => 30 + Math.sin((i / 65) * Math.PI * 2) * 20);

const BRAIN =
  'M260 40C200 20 110 30 70 90 30 150 50 240 110 280 160 310 230 305 260 290 290 305 360 310 410 280 470 240 490 150 450 90 410 30 320 20 260 40Z';

export function Mind() {
  const [on, setOn] = useState(false);
  const now = on ? mind.on : mind.off;
  const meters = [
    [mind.meters.chatter, now.chatter, on ? '#8A7FD6' : '#FF7A45'],
    [mind.meters.focus, now.focus, '#6FCF97'],
  ] as const;
  return (
    <div className="wrap mt-20">
      <Eyebrow dot="#5B4FB8">{mind.eyebrow}</Eyebrow>
      <h3 className="rise mt-3 font-serif text-[clamp(36px,3.8vw,56px)] leading-none tracking-[-.02em]">
        {mind.line1} <i className="text-lavender-ink">{mind.line2}</i>
      </h3>
      <div className={s.panel} data-calm={on} data-testid="mind">
        <div className="min-w-0">
          <svg viewBox="0 0 520 340" aria-hidden="true" className={s.net}>
            <path d={BRAIN} fill="none" stroke="currentColor" strokeOpacity=".28" strokeWidth="2" />
            <path
              d="M260 40C250 120 270 200 260 290"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".24"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {edges.map(([a, b], i) => (
              <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
            ))}
            {nodes.map(([x, y, r], i) => (
              <circle
                key={i}
                className={s.node}
                cx={x}
                cy={y}
                r={r}
                style={{ animationDelay: `${-2 * frac(i, 3)}s` }}
              />
            ))}
            {signals.map((g, i) => (
              <circle
                key={i}
                className={s.sig}
                r="3.6"
                style={
                  { offsetPath: `path('${g.path}')`, '--t': `${g.d}s`, animationDelay: `${g.at}s` } as Vars
                }
              />
            ))}
          </svg>
          <div className={s.eeg} aria-hidden="true">
            <svg viewBox="0 0 2080 60" className={s.busy}>
              <path d={busy} fill="none" stroke="#FF7A45" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            <svg viewBox="0 0 2080 60" className={s.calm}>
              <path d={calm} fill="none" stroke="#5B4FB8" strokeWidth="2" />
            </svg>
          </div>
          <p className="mt-2 font-mono text-[10.5px] opacity-80">{mind.label}</p>
        </div>
        <div className="flex flex-col justify-center gap-4.5">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => {
              setOn(!on);
              cue(on ? 'busy' : 'calm');
            }}
            className={s.switch}
          >
            <span className={s.rail}>
              <span />
            </span>
            {mind.switch}
          </button>
          <div aria-live="polite" className={s.copy}>
            <div key={String(on)} className="swap">
              <h4 className="font-serif text-[30px] leading-[1.1]">{now.title}</h4>
              <p className="mt-3 text-[13.5px] leading-[1.55] opacity-90">{now.text}</p>
            </div>
          </div>
          <dl className="grid gap-3 font-mono text-[10.5px]">
            {meters.map(([name, [word, pct], color]) => (
              <div key={name} className="grid grid-cols-2">
                <dt>{name}</dt>
                <dd className="text-right">{word}</dd>
                <div className={s.meter} aria-hidden="true">
                  <span style={{ transform: `scaleX(${pct / 100})`, background: color }} />
                </div>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
