'use client';
import { useRef } from 'react';
import { delay, Eyebrow, HeaderBlurb, type Vars } from '@/components/ui';
import { Words } from '@/components/ui/Words';
import { DotField } from '@/components/dots/DotField';
import { useScene } from '@/components/motion/useScene';
import { flight } from '@/content/flight';
import { site } from '@/content/site';
import { BoardingPass } from './BoardingPass';
import s from './contact.module.css';

const ARC = 'M86.2 950.9A640 640 0 0 1 1353.8 950.9';

export function Contact() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap, el, desktop }) => {
    if (!desktop) return;
    const q = gsap.utils.selector(el);
    const scrollTrigger = { trigger: el, start: 'top 60%', end: 'bottom bottom', scrub: 0.6 };
    gsap.from(q(`.${s.trail}`), { strokeDashoffset: 0.88, ease: 'none', scrollTrigger });
    gsap.from(q(`.${s.plane}`), { offsetDistance: '0%', ease: 'none', scrollTrigger });
  });

  return (
    <section id="flight" ref={root} data-live="off" className={`section ${s.root}`}>
      <div className={`wrap ${s.top}`}>
        <Eyebrow dot="#121212">{flight.eyebrow}</Eyebrow>
        <HeaderBlurb copy={flight} />
      </div>

      <div className={s.stage}>
        <div className={s.title}>
          <h2 className="display">
            <Words>{flight.line1}</Words>
            <Words className="italic" start={2}>
              {flight.line2}
            </Words>
          </h2>
          <p className="rise mt-4 text-[15.5px] text-muted" style={delay(0.3)}>
            {flight.sub}
          </p>
        </div>

        <div className={s.board}>
          <DotField scene="horizon" track={root} pinned={false} className={s.globe} />
          <svg className={s.route} viewBox="0 0 1440 1000" aria-hidden="true">
            <path
              d={ARC}
              fill="none"
              stroke="#CFCBBF"
              strokeWidth="1.6"
              strokeDasharray="2 8"
              strokeLinecap="round"
            />
            <path className={s.trail} d={ARC} pathLength={1} fill="none" stroke="#8A7FD6" strokeWidth="1.8" />
          </svg>
          <ol className={s.stops} aria-label="Route so far">
            {flight.stops.map((p, i) => (
              <li key={p.code} style={{ '--a': `${p.a}deg` } as Vars}>
                <div className="rise" style={delay(i * 0.12)}>
                  <div className={s.stop} data-open={p.open} style={{ background: p.bg }}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif text-[34px] leading-none">{p.code}</span>
                      <span className="text-right font-mono text-[9.5px] text-muted">{p.when}</span>
                    </div>
                    <div className="text-[12.5px] leading-snug font-semibold">
                      {p.what}
                      <span className="block text-[11px] font-normal text-muted">{p.city}</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <span className={s.plane} aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24">
              <path
                d="M21 12.5c0-.8-.7-1.5-1.5-1.5H14L9 3H7l2.5 8H5L3.5 9H2l1 3.5L2 16h1.5L5 14h4.5L7 22h2l5-8h5.5c.8 0 1.5-.7 1.5-1.5z"
                fill="#121212"
              />
            </svg>
          </span>
        </div>

        <BoardingPass />

        <div className={s.links}>
          <a className="pill pill-light" href={`mailto:${site.email}`}>
            Email
          </a>
          <a className="pill pill-light" href={site.linkedin} target="_blank" rel="noopener">
            LinkedIn<span className="sr"> (opens in a new tab)</span>
          </a>
          <a className="pill pill-dark" href={site.resume}>
            Resume
          </a>
        </div>
      </div>
    </section>
  );
}
