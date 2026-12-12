import type { Vars } from '@/components/ui';
import type { CaseId } from '@/content/cases';
import s from './cases.module.css';

const kept = [4, 11, 19, 27, 33, 40, 46, 52, 57, 62];

const art: Record<CaseId, React.ReactNode> = {
  brawlz: (
    <div className={s.field}>
      {Array.from({ length: 66 }, (_, i) => (
        <i
          key={i}
          data-k={i === 27 ? 'me' : kept.includes(i) ? 'in' : undefined}
          style={{ '--i': (i * 7) % 12 } as Vars}
        />
      ))}
    </div>
  ),
  pepperfry: (
    <div className={s.ladder}>
      <span>T3 · manager</span>
      <span>T2 · lead</span>
      <span>T1 · agent</span>
      <b className={s.ticket}>#TKT</b>
      <b className={s.ok}>RESOLVED ✓</b>
    </div>
  ),
  perfora: (
    <div className={s.ceiling}>
      <span>₹3 Cr ceiling</span>
      <i className={s.low} />
      <i className={s.high} />
      <svg className={s.crack} viewBox="0 0 60 30" width="60" height="30">
        <path d="M0 15 10 11 18 18 28 10 38 19 48 12 60 16" fill="none" stroke="#B4462E" strokeWidth="2" />
        <path d="M6 3 12 6 5 8ZM50 2 56 5 49 7ZM27 0 32 2 26 5Z" fill="#B4462E" />
      </svg>
      <b>2×</b>
    </div>
  ),
  agoda: (
    <div className={s.seq}>
      <div>
        <span>App</span>
        <span data-me>my API</span>
        <span>Agoda</span>
      </div>
      {['cancel', 'policy', 'refund', 'confirm'].map((t, i) => (
        <i key={t} data-n={i + 1} style={{ left: i === 1 || i === 2 ? 100 : 14, top: 22 + i * 18 }}>
          {t}
          <em />
        </i>
      ))}
    </div>
  ),
  luma: (
    <div className={s.quads}>
      {[
        ['Product', 'mix', 0],
        ['Price', 'ladder', 1.5],
        ['Promotion', 'calendar', 4.5],
        ['Place', 'channels', 3],
      ].map(([t, u, d]) => (
        <span key={t} style={{ '--q': `${d}s` } as Vars}>
          {t}
          <small>{u}</small>
        </span>
      ))}
    </div>
  ),
};

/** Decorative scenes; the card text carries the facts. */
export const CaseArt = ({ id }: { id: CaseId }) => <div aria-hidden="true">{art[id]}</div>;
