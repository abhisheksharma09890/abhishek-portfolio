import type { Role } from '@/content/roles';
import s from './roles.module.css';

const art: Record<Role['id'], React.ReactNode> = {
  srm: (
    <>
      <text x="18" y="88" fontSize="52" fill="#2F5E9E" style={{ fontFamily: 'var(--font-mono)' }}>
        {'</>'}
      </text>
      <g className={s.bob}>
        <path d="M75 14 118 30 75 46 32 30ZM50 37V56C62 66 88 66 100 56V37" fill="#121212" />
        <path d="M118 30V52" stroke="#121212" strokeWidth="3" />
        <circle cx="118" cy="55" r="4" fill="#D9821E" />
      </g>
    </>
  ),
  isro: (
    <>
      <ellipse
        cx="75"
        cy="62"
        rx="62"
        ry="22"
        fill="none"
        stroke="#121212"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <g className={s.sat}>
        <rect x="63" y="48" width="24" height="28" rx="4" fill="#121212" />
        <rect x="22" y="54" width="36" height="16" rx="2" fill="#5B4FB8" />
        <rect x="92" y="54" width="36" height="16" rx="2" fill="#5B4FB8" />
        <path d="M40 54v16M110 54v16" stroke="#E8D9FF" />
        <circle cx="75" cy="40" r="5" fill="none" stroke="#121212" strokeWidth="2" />
      </g>
      <circle className={s.orbit} r="4" fill="#D9821E" />
    </>
  ),
  trishala: (
    <>
      <path d="M30 110V58C30 30 120 30 120 58V110" fill="none" stroke="#121212" strokeWidth="3" />
      <path d="M48 110V62C48 44 102 44 102 62V110" fill="#fff" stroke="#121212" strokeWidth="2" />
      <g className={s.key} stroke="#A8590E" strokeWidth="3" fill="none">
        <circle cx="75" cy="70" r="9" />
        <path d="M75 79V100M75 92h7M75 98h5" />
      </g>
      <path d="M22 110H128" stroke="#121212" strokeWidth="2" />
    </>
  ),
  mu: (
    <>
      <path d="M20 104H130" stroke="#121212" strokeWidth="2" />
      {[
        [30, 34, '#A9D3BB'],
        [56, 48, '#6FB18D'],
        [82, 64, '#1E7A48'],
        [108, 80, '#121212'],
      ].map(([x, h, c], i) => (
        <rect
          key={x}
          className={s.growBar}
          style={{ animationDelay: `${i * 0.2}s` }}
          x={x}
          y={104 - +h}
          width="18"
          height={h}
          rx="3"
          fill={String(c)}
        />
      ))}
      <path
        d="M28 60 60 44 90 30 124 12"
        fill="none"
        stroke="#D9821E"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
    </>
  ),
};

export const RoleArt = ({ id }: { id: Role['id'] }) => (
  <svg width="150" height="120" viewBox="0 0 150 120" aria-hidden="true">
    {art[id]}
  </svg>
);
