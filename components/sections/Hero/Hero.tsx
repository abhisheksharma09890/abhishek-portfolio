import {
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Code,
  Database,
  Plane,
  Rocket,
  Table2,
  Tag,
  Target,
} from 'lucide-react';
import { hero } from '@/content/hero';
import { sections, site } from '@/content/site';
import { Sparkle, SpinBadge, type Vars } from '@/components/ui';
import { HeroExit } from './HeroExit';
import s from './hero.module.css';

const icons = {
  database: Database,
  code: Code,
  table: Table2,
  chart: ChartColumn,
  tag: Tag,
  target: Target,
  ship: Rocket,
};
const navIds = ['experience', 'data', 'roles', 'cases', 'flight'];
const L = 'M 330 420 C 400 470, 360 570, 430 610';
const R = 'M 1110 500 C 1060 540, 1090 600, 1010 620';

type Orbit = (typeof hero.orbit)[number];

function CardFace({ o }: { o: Orbit }) {
  const Icon = icons[o.icon];
  return (
    <>
      <span className="flex items-center gap-2">
        <span
          className="grid size-[30px] place-items-center rounded-[9px]"
          style={{ background: o.bg, color: o.c }}
        >
          <Icon size={16} />
        </span>
        <span className="font-mono text-[10px] font-medium" style={{ color: o.c }}>
          {o.k}
        </span>
      </span>
      <span>
        <span className="block text-[14.5px] leading-tight font-semibold">{o.t}</span>
        <span className="block text-[11.5px] text-muted">{o.s}</span>
      </span>
    </>
  );
}

/** The orbit is drawn twice: one ring behind the portrait, one in front, so cards truly pass around the head. */
function Ring({ side }: { side: 'back' | 'front' }) {
  return (
    <div className={`${s.orbit} ${s[side]}`} data-orbit={side} aria-hidden={side === 'back' || undefined}>
      <div className={s.ring}>
        {hero.orbit.map((o, i) => (
          <div
            key={o.k}
            className={s.card}
            style={{ '--a': `${(i * 360) / hero.orbit.length}deg`, '--c': o.c, '--glow': `${o.c}40` } as Vars}
          >
            <CardFace o={o} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" data-live="on" className={s.hero} aria-label="Introduction">
      <HeroExit />
      <div className={s.blobs} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={s.art}>
        <header className={s.nav}>
          <a href="#top" className="text-[18px] font-semibold tracking-tight">
            Abhishek Sharma<sup className="text-[13px] text-lavender">°</sup>
          </a>
          <nav aria-label="Highlights" className={s.links}>
            {navIds.map((id) => (
              <a key={id} href={`#${id}`}>
                {sections.find((x) => x.id === id)!.label}
              </a>
            ))}
          </nav>
          <a className="pill pill-dark" href={site.resume}>
            Resume <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </header>

        <svg className={s.lines} viewBox="0 0 1440 900" aria-hidden="true">
          <defs>
            <linearGradient id="ringGrad">
              <stop offset="0" stopColor="#8A7FD6" />
              <stop offset=".5" stopColor="#F28DB2" />
              <stop offset="1" stopColor="#F2A33A" />
            </linearGradient>
          </defs>
          <ellipse
            cx="720"
            cy="600"
            rx="560"
            ry="170"
            fill="none"
            stroke="url(#ringGrad)"
            strokeOpacity=".5"
            strokeWidth="1.4"
          />
          <path className={s.draw} d={L} fill="none" stroke="#8A7FD6" strokeOpacity=".6" strokeWidth="1.4" />
          <path className={s.draw} d={R} fill="none" stroke="#F2A33A" strokeOpacity=".7" strokeWidth="1.4" />
        </svg>
        <span
          className={s.dot}
          style={{ offsetPath: `path('${L}')`, background: '#8A7FD6' }}
          aria-hidden="true"
        />
        <span
          className={s.dot}
          style={{ offsetPath: `path('${R}')`, background: '#D9821E', animationDelay: '2.2s' }}
          aria-hidden="true"
        />
        <div className={s.confetti} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i>+</i>
          <i>+</i>
        </div>

        <div className={s.copy} data-hero-copy>
          <h1 className={s.h1}>
            <span className="block">
              {hero.words.map((w, i) => (
                <span key={w} className={s.load} style={{ '--d': `${0.05 + i * 0.07}s` } as Vars}>
                  {w}
                  {i < 2 ? ' ' : ''}
                </span>
              ))}{' '}
            </span>
            <span className={`${s.load} ${s.line2}`} style={{ '--d': '.3s' } as Vars}>
              <span className={s.grad}>{hero.line2}</span>
            </span>
          </h1>
          <p className={`${s.load} ${s.sub}`} style={{ '--d': '.45s' } as Vars}>
            {hero.sub}
          </p>
          <div className={`${s.load} ${s.ctas}`} style={{ '--d': '.55s' } as Vars}>
            <a className={`pill ${s.cta}`} href="#experience">
              {hero.ctaWork} <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="pill pill-light py-2! pl-2!" href="#flight">
              <span className={s.plane}>
                <Plane size={15} fill="#fff" aria-hidden="true" />
              </span>
              {hero.ctaCall}
            </a>
          </div>
        </div>

        <div className={s.badge}>
          <SpinBadge id="heroBadge" text={hero.badge}>
            <Sparkle />
          </SpinBadge>
        </div>

        <Ring side="back" />
        <div className={s.halo} aria-hidden="true" />
        <div className={s.disc} aria-hidden="true" />
        <div className={s.portrait}>
          <picture>
            <source
              type="image/avif"
              srcSet="/images/portrait-bw-380.avif 1x, /images/portrait-bw-573.avif 1.5x"
            />
            <img
              src="/images/portrait-bw-573.webp"
              alt="Abhishek Sharma, arms crossed, in a charcoal blazer"
              width={380}
              height={674}
              fetchPriority="high"
            />
          </picture>
        </div>
        <Ring side="front" />

        <aside className={`${s.side} ${s.left}`}>
          <div className={s.side_in}>
            <div className={s.eq} aria-hidden="true">
              {['#8A7FD6', '#5AA9E6', '#6FCF97', '#F2A33A', '#F28DB2'].map((c, i) => (
                <i key={c} style={{ background: c, animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
            <p className="mt-4 text-[18px] leading-[1.2] font-semibold">
              {hero.left.title[0]}
              <br />
              {hero.left.title[1]}
            </p>
            <p className="mt-2 text-[13px] leading-[1.45] text-muted">{hero.left.body}</p>
          </div>
        </aside>
        <aside className={`${s.side} ${s.right}`}>
          <div className={s.side_in}>
            <div className={s.chips} aria-hidden="true">
              {hero.right.chips.map((c) => (
                <i key={c}>{c}</i>
              ))}
            </div>
            <p className="mt-4 text-[18px] leading-[1.2] font-semibold">
              {hero.right.title[0]}
              <br />
              {hero.right.title[1]}
            </p>
            <p className="mt-2 text-[13px] leading-[1.45] text-muted">{hero.right.body}</p>
          </div>
        </aside>

        <div className={s.fade} aria-hidden="true" />
        <div className={s.foot}>
          <div className={s.load} style={{ '--d': '.9s' } as Vars}>
            <div className="mb-3.5 h-[3px] w-11 rounded bg-linear-to-r from-lavender to-pink" />
            <p className="text-[14px] leading-[1.45] text-muted-2">
              {hero.proof.big}
              <br />
              <span className="text-muted">{hero.proof.small}</span>
            </p>
            <div className="mt-2.5 flex gap-1" aria-hidden="true">
              {['#8A7FD6', '#5AA9E6', '#F28DB2', '#F2A33A', '#6FCF97', '#CFCCC3', '#CFCCC3'].map((c, i) => (
                <i key={i} className="size-2 rounded-full" style={{ background: c }} />
              ))}
            </div>
          </div>
          <div className={`${s.load} flex items-center gap-3 self-end`} style={{ '--d': '1s' } as Vars}>
            <Sparkle size={20} fill="#8A7FD6" />
            <span className="h-[3px] w-7 rounded bg-linear-to-r from-saffron to-mint" />
            <p className="text-[14px] leading-[1.45] text-muted-2">
              {hero.motto[0]}
              <br />
              {hero.motto[1]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
