import type { Vars } from '@/components/ui';
import type { Chart } from '@/content/data';
import s from './dataArc.module.css';

const Bars = ({ hs, cs }: { hs: number[]; cs: string[] }) => (
  <div className={s.bars}>
    {hs.map((h, i) => (
      <i key={i} style={{ height: h, background: cs[i], '--i': i } as Vars} />
    ))}
  </div>
);
const Line = ({ d, c }: { d: string; c: string }) => (
  <svg viewBox="0 0 122 52" className={s.line}>
    <path
      d={d}
      pathLength={1}
      fill="none"
      stroke={c}
      strokeWidth="2.4"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </svg>
);
const kept = [3, 9, 17, 22, 30, 35];

const charts: Record<Chart, () => React.ReactNode> = {
  twoBars: () => <Bars hs={[40, 46]} cs={['#C9C1F2', '#121212']} />,
  spark: () => <Line d="M0 46 18 42 34 44 52 34 70 30 88 20 104 16 122 6" c="#1E7A48" />,
  step: () => <Line d="M0 8H40V24H80V42H122" c="#A8590E" />,
  ring: () => (
    <svg viewBox="0 0 56 56" className={s.ring}>
      <circle cx="28" cy="28" r="20" fill="none" stroke="#3A3A40" strokeWidth="7" />
      <circle
        cx="28"
        cy="28"
        r="20"
        fill="none"
        stroke="#B9B0F2"
        strokeWidth="7"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset="12.5"
      />
    </svg>
  ),
  heat: () => (
    <div className={s.heat}>
      {Array.from({ length: 24 }, (_, i) => (
        <i
          key={i}
          style={
            {
              background: `rgba(18,18,18,${(0.1 + ((i * 5) % 9) * 0.084).toFixed(2)})`,
              '--i': (i * 5) % 9,
            } as Vars
          }
        />
      ))}
    </div>
  ),
  pie: () => <div className={s.pie} />,
  fallBars: () => <Bars hs={[46, 40, 34, 30]} cs={['#C9B68E', '#B8A274', '#8C7650', '#121212']} />,
  stars: () => <div className="mt-auto text-[15px] tracking-[2px] text-[#B4690F]">★★★★★</div>,
  dehaze: () => (
    <div className={s.dehaze}>
      <i />
      <i />
    </div>
  ),
  field: () => (
    <div className={s.field}>
      {Array.from({ length: 36 }, (_, i) => (
        <i
          key={i}
          data-k={i === 17 ? 'me' : kept.includes(i) ? 'in' : undefined}
          style={{ '--i': (i * 7) % 12 } as Vars}
        />
      ))}
    </div>
  ),
  reply: () => (
    <div className={s.reply}>
      <span>★★★☆☆ 40-min wait</span>
      <span>AI reply · approved ✓</span>
    </div>
  ),
  riseBars: () => (
    <Bars hs={[14, 20, 26, 34, 46]} cs={['#E8D48A', '#E8D48A', '#D9BE5C', '#C7A63A', '#121212']} />
  ),
  ten: () => (
    <div className={s.ten}>
      {Array.from({ length: 10 }, (_, i) => (
        <i key={i} style={{ background: i < 9 ? '#121212' : '#C9C2B3', '--i': i } as Vars} />
      ))}
    </div>
  ),
};

/** Decorative: the number next to it carries the meaning. */
export const MiniChart = ({ kind }: { kind: Chart }) => (
  <div aria-hidden="true" className={s.chart}>
    {charts[kind]()}
  </div>
);
