'use client';
import { useRef } from 'react';
import { useScene } from '@/components/motion/useScene';
import { Priest } from './Priest';
import s from './temple.module.css';

const XS = [-630, -390, -150, 150, 390, 630];
const ZS = [-200, -600, -1000, -1400, -1800, -2200];

/** Multi-foil (scalloped) arch between two pillars, nine lobes on an ellipse. */
function torana(x: number, w: number) {
  const rx = w / 2 - 28;
  const ry = rx * 0.62;
  const pt = (i: number) => {
    const a = (i * Math.PI) / 9;
    return [x + w / 2 + rx * Math.cos(a), 120 - ry * Math.sin(a)];
  };
  let d = `M${x} 0H${x + w}V120H${x + w - 28}`;
  for (let i = 1; i <= 9; i++) {
    const [px, py] = pt(i - 1);
    const [qx, qy] = pt(i);
    const r = Math.hypot(qx - px, qy - py) * 0.62;
    d += `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${qx.toFixed(1)} ${qy.toFixed(1)}`;
  }
  return `${d}H${x}Z`;
}
const arches = XS.slice(0, -1).map((x, i) => torana(x + 658 - 28, XS[i + 1] - x + 56));

export default function Temple() {
  const world = useRef<HTMLDivElement>(null);

  useScene(world, ({ gsap, el }) => {
    const track = el.closest('[data-track]')!;
    gsap.fromTo(
      el,
      { z: 0 },
      {
        z: 760,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: track, start: 'top 45%', end: '70% bottom', scrub: 0.8 },
      },
    );
  });

  return (
    <div className={s.scene}>
      <svg width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="marble" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFDF8" />
            <stop offset="1" stopColor="#E6D9C3" />
          </linearGradient>
        </defs>
      </svg>
      <div className={s.world} ref={world} data-testid="temple-world">
        <div className={s.ceiling} />
        <div className={s.floor} />
        {ZS.map((z) => (
          <div key={z} className={s.row} style={{ transform: `translateZ(${z}px)` }}>
            <svg className={s.arch} width="1316" height="120" viewBox="0 0 1316 120">
              {arches.map((d, i) => (
                <path key={i} d={d} fill="url(#marble)" stroke="rgba(150,128,96,.45)" strokeWidth="1.5" />
              ))}
              <path d="M0 14H1316M0 24H1316" stroke="rgba(150,128,96,.35)" strokeWidth="1.5" />
              <path d="M0 19H1316" stroke="rgba(150,128,96,.4)" strokeWidth="4" strokeDasharray="4 6" />
            </svg>
            {XS.map((x) => (
              <div key={x} className={s.pillar} style={{ transform: `translateX(${x}px)` }}>
                <i className={s.front} />
                <i
                  className={s.cheek}
                  style={{ transform: `rotateY(${x < 0 ? 90 : -90}deg) translateZ(28px)` }}
                />
                <i className={s.cap} />
                <i className={s.base} />
              </div>
            ))}
          </div>
        ))}
        <div className={s.pendant}>
          <svg className={s.pend} width="120" height="190" viewBox="0 0 120 190">
            <path d="M60 0V20" stroke="#D9C9AA" strokeWidth="3" />
            {[50, 42, 33, 24, 16, 9].map((r, i) => {
              const y = [20, 46, 70, 94, 118, 140][i];
              return (
                <g key={r}>
                  <path
                    d={`M${60 - r} ${y}Q60 ${y + 34} ${60 + r} ${y}Z`}
                    fill={i % 2 ? '#F0E4D0' : '#FBF6EC'}
                    stroke="rgba(150,128,96,.5)"
                  />
                  <path
                    d={`M${60 - r * 0.8} ${y + 4}H${60 + r * 0.8}`}
                    stroke="rgba(150,128,96,.4)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={`.1 ${(r * 0.4).toFixed(1)}`}
                  />
                </g>
              );
            })}
            <circle cx="60" cy="166" r="5" fill="#F2A33A" />
          </svg>
        </div>
        <div className={s.plinth} />
        <div className={s.plinthTop} />
        <div className={s.priest}>
          <Priest />
        </div>
      </div>
    </div>
  );
}
