import type { Vars } from '@/components/ui';
import { scene } from '@/content/offThePitch';
import s from './offThePitch.module.css';

const C = ['#5AA9E6', '#F2A33A', '#6FCF97', '#F2D45C', '#F28DB2', '#8A7FD6', '#FFFFFF'];
/** Small repeatable scatter so server and client render the same drawing. */
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 100) / 100;
};

/** Four phase layers per stand bounce out of step, which reads as a full crowd at a fraction of the cost. */
const Crowd = ({ seed }: { seed: number }) => (
  <>
    {[0, 1, 2, 3].map((p) => {
      const c = (n: number) => C[(seed + p * 2 + n * 3) % C.length];
      const y = p * 17;
      return (
        <i
          key={p}
          className={s.crowd}
          style={{
            backgroundImage: `radial-gradient(circle at 6px ${y + 7}px, ${c(0)} 3.4px, transparent 3.9px), radial-gradient(circle at 12px ${y + 4}px, ${c(1)} 3.2px, transparent 3.7px), radial-gradient(circle at 18px ${y + 8}px, ${c(2)} 3.4px, transparent 3.9px)`,
            animationDelay: `${p * -0.4}s`,
          }}
        />
      );
    })}
  </>
);

const flashes = Array.from({ length: 22 }, (_, i) => {
  const side = i % 3;
  return {
    left: Math.round(
      side === 0 ? 200 + rnd(i, 1) * 880 : side === 1 ? 20 + rnd(i, 1) * 230 : 1030 + rnd(i, 1) * 230,
    ),
    top: Math.round(side === 0 ? 135 + rnd(i, 2) * 90 : 260 + rnd(i, 2) * 560),
    animationDelay: `${(rnd(i, 3) * -4.5).toFixed(2)}s`,
  };
});

export function Stadium() {
  return (
    <>
      <i className={s.cloud} style={{ left: 260, top: 40, width: 300, height: 40 }} />
      <i className={s.cloud} style={{ left: 760, top: 70, width: 220, height: 30, animationDelay: '-7s' }} />
      <div className={s.back}>
        <Crowd seed={0} />
      </div>
      <div className={`${s.side} ${s.left}`}>
        <Crowd seed={2} />
      </div>
      <div className={`${s.side} ${s.right}`}>
        <Crowd seed={5} />
      </div>
      {flashes.map((f, i) => (
        <i key={i} className={s.flash} style={f} />
      ))}
      <div className={s.pitch}>
        <div className={s.grass}>
          <i style={{ inset: 30 }} />
          <i style={{ left: 350, top: 30, width: 700, height: 300, borderTop: 'none' }} />
          <i style={{ left: 540, top: 30, width: 320, height: 110, borderTop: 'none' }} />
          <i
            style={{
              left: 590,
              top: 324,
              width: 220,
              height: 80,
              borderTop: 'none',
              borderRadius: '0 0 110px 110px',
            }}
          />
          <i style={{ left: 30, right: 30, top: 1100, height: 0, borderWidth: '6px 0 0' }} />
          <i style={{ left: 555, top: 958, width: 290, height: 290, borderRadius: '50%' }} />
        </div>
      </div>
      <div className={s.goalpost}>
        <div className={s.net} />
      </div>
      <i className={`${s.beam} ${s.beamL}`} />
      <i className={`${s.beam} ${s.beamR}`} />
      <i className={s.lamp} style={{ left: 22 }} />
      <i className={s.lamp} style={{ right: 22 }} />
      {Array.from({ length: 22 }, (_, i) => (
        <i
          key={i}
          className={s.conf}
          data-dx={Math.round(rnd(i, 4) * 500 - 250)}
          data-dy={Math.round(rnd(i, 5) * -210 + 25)}
          data-r={Math.round(rnd(i, 6) * 720 - 360)}
          style={{ background: C[i % 6] } as Vars}
        />
      ))}
    </>
  );
}

export function Player() {
  return (
    <>
      <svg width="150" height="250" viewBox="0 0 150 250" className={s.player}>
        <defs>
          <linearGradient id="jersey" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8A7FD6" />
            <stop offset="1" stopColor="#5B4FB8" />
          </linearGradient>
        </defs>
        <ellipse cx="75" cy="244" rx="52" ry="6" fill="rgba(0,0,0,.3)" />
        <rect x="54" y="150" width="17" height="86" rx="8" fill="#F2C9A0" />
        <rect x="52" y="196" width="21" height="30" rx="5" fill="#fff" />
        <rect x="50" y="226" width="26" height="14" rx="6" fill="#121212" />
        <g className={s.leg}>
          <rect x="84" y="150" width="17" height="86" rx="8" fill="#F2C9A0" />
          <rect x="82" y="196" width="21" height="30" rx="5" fill="#fff" />
          <rect x="80" y="226" width="28" height="14" rx="6" fill="#121212" />
        </g>
        <rect x="44" y="128" width="62" height="40" rx="10" fill="#121212" />
        <rect x="66" y="40" width="18" height="18" rx="4" fill="#E8B88C" />
        <g transform="rotate(14 30 62)">
          <rect x="20" y="62" width="20" height="56" rx="10" fill="#8A7FD6" />
          <rect x="20" y="72" width="20" height="13" rx="3" fill="#F2A33A" />
          <text x="30" y="82" textAnchor="middle" fontWeight="700" fontSize="9" fill="#121212">
            C
          </text>
        </g>
        <rect x="110" y="62" width="20" height="56" rx="10" fill="#8A7FD6" transform="rotate(-14 120 62)" />
        <path d="M38 60Q75 44 112 60L118 132Q75 142 32 132Z" fill="url(#jersey)" />
        <text
          x="75"
          y="80"
          textAnchor="middle"
          fontWeight="700"
          fontSize="11"
          letterSpacing="1.5"
          fill="#fff"
        >
          {scene.jersey}
        </text>
        <text x="75" y="120" textAnchor="middle" fontWeight="800" fontSize="38" fill="#fff">
          {scene.number}
        </text>
        <circle cx="75" cy="28" r="19" fill="#2A1D17" />
      </svg>
      {/* offset-path sits on the outer element, depth scale on the inner one: combining them bends the flight. */}
      <div className={s.ball}>
        <div className={s.depth}>
          <svg className={s.spin} width="46" height="46" viewBox="0 0 46 46">
            <circle cx="23" cy="23" r="21" fill="#fff" stroke="#121212" strokeWidth="2" />
            <path d="M23 14 31 20 28 30H18L15 20Z" fill="#121212" />
            <path
              d="M23 2V14M31 20 42 16M28 30 35 40M18 30 11 40M15 20 4 16"
              stroke="#121212"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </>
  );
}
