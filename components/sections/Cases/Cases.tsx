'use client';
import { useRef } from 'react';
import { Clock } from 'lucide-react';
import { Copy, delay, Eyebrow, HeaderBlurb, SectionFooter, SpinBadge, type Vars } from '@/components/ui';
import { Words } from '@/components/ui/Words';
import { useScene } from '@/components/motion/useScene';
import { badge, cases, footer, header, moves, sub } from '@/content/cases';
import { CaseArt } from './CaseArt';
import s from './cases.module.css';

export function Cases() {
  const root = useRef<HTMLElement>(null);

  useScene(root, ({ gsap, el, desktop }) => {
    const q = gsap.utils.selector(el);
    const deck = q(`.${s.deck}`)[0];
    if (desktop) {
      gsap.from(q(`.${s.deal}`), {
        x: 0,
        y: 60,
        rotation: 0,
        scrollTrigger: { trigger: deck, start: 'top 90%', end: 'top 34%', scrub: 0.6 },
      });
    } else {
      q(`.${s.deal}`).forEach((c: Element) =>
        gsap.from(c, {
          y: 80,
          rotation: 0,
          scrollTrigger: { trigger: c, start: 'top 100%', end: 'top 65%', scrub: 0.5 },
        }),
      );
    }
    const row = q(`.${s.moves}`)[0];
    const tl = gsap.timeline({
      scrollTrigger: { trigger: row, start: 'top 92%', end: 'top 55%', scrub: 0.6 },
    });
    tl.from(q(`.${s.lineOn}`), { scaleX: 0, duration: 4 }, 0);
    q(`.${s.num}`).forEach((n: Element, i: number) =>
      tl.from(n, { backgroundColor: '#F4F3EF', color: '#121212', duration: 0.35 }, i * 0.95),
    );
  });

  return (
    <section id="cases" ref={root} data-live="off" className={`section ${s.root}`}>
      <div className="wrap flex flex-col justify-between gap-5 md:flex-row">
        <Eyebrow>{header.eyebrow}</Eyebrow>
        <HeaderBlurb copy={header} />
      </div>
      <div className={s.head}>
        <h2 className="display">
          <Words>{header.line1}</Words>
          <Words className="italic" start={2}>
            {header.line2}
          </Words>
        </h2>
        <p className="rise mx-auto mt-4 max-w-[470px] text-[15.5px] text-muted" style={delay(0.3)}>
          {sub}
        </p>
        <div className={s.badge}>
          <SpinBadge id="clock" text={badge} color="#121212" spacing={4}>
            <Clock size={34} strokeWidth={1.5} />
          </SpinBadge>
        </div>
      </div>

      <div className={s.deck}>
        <ul className={s.hand}>
          {cases.map((c, i) => (
            <li
              key={c.id}
              className={s.deal}
              style={
                {
                  '--x': `${c.x}px`,
                  '--y': `${c.y}px`,
                  '--r': `${c.r}deg`,
                  '--tilt': `${i % 2 ? 1.2 : -1.2}deg`,
                  zIndex: 5 - Math.abs(i - 2),
                } as Vars
              }
            >
              <article className={s.card}>
                <div className={s.art} style={{ background: c.bg }}>
                  <CaseArt id={c.id} />
                  <span className={s.chip}>{c.chip}</span>
                </div>
                <div className="flex flex-1 flex-col px-1.5 pt-3">
                  <div className="font-mono text-[9.5px] text-muted">{c.meta}</div>
                  <h3 className="mt-1.5 font-serif text-[27px] leading-[1.02]">{c.title}</h3>
                  <p className="mt-2 text-[22px] leading-tight font-semibold">
                    {c.stat} <small className="text-[14px] font-medium text-muted">{c.statSub}</small>
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-[1.45] text-muted-2">
                    <Copy>{c.note}</Copy>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>

      <div className={`wrap ${s.moves}`}>
        <div className="flex justify-center">
          <Eyebrow dot="#8A7FD6">{moves.title}</Eyebrow>
        </div>
        <div className="relative mt-6">
          <div className={s.lineOff} />
          <div className={s.lineOn} />
          <ol className={s.row}>
            {moves.items.map((m, i) => (
              <li key={m.t}>
                <span className={s.num} aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-serif text-[24px] leading-tight">{m.t}</h3>
                  <p className="mt-1 text-[13px] leading-[1.45] text-muted">{m.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <SectionFooter {...footer} />
    </section>
  );
}
