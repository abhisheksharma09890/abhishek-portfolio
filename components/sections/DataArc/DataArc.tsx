'use client';
import { useRef } from 'react';
import { delay, Eyebrow, HeaderBlurb, SectionFooter, type Vars } from '@/components/ui';
import { Words } from '@/components/ui/Words';
import { useScene } from '@/components/motion/useScene';
import { cta, example, footer, header, steps, sub, tiles } from '@/content/data';
import { MiniChart } from './MiniChart';
import s from './dataArc.module.css';

export function DataArc() {
  const root = useRef<HTMLElement>(null);

  useScene(root, ({ gsap, el, desktop }) => {
    const q = gsap.utils.selector(el);
    if (desktop)
      gsap.fromTo(
        q(`.${s.turn}`),
        { rotation: 16 },
        {
          rotation: -16,
          scrollTrigger: { trigger: q(`.${s.stage}`)[0], start: 'top 80%', end: 'bottom 15%', scrub: 0.6 },
        },
      );
    const trigger = q(`.${s.example}`)[0];
    const slide = { trigger, start: 'top 92%', end: 'top 42%', scrub: 0.6 };
    if (desktop) {
      gsap.from(q(`.${s.dash}`), { x: -90, scrollTrigger: slide });
      gsap.from(q(`.${s.call}`), { x: 90, scrollTrigger: slide });
    }
    gsap.from(q(`.${s.link} path`), {
      strokeDashoffset: 1,
      scrollTrigger: { trigger, start: 'top 75%', end: 'top 25%', scrub: 0.6 },
    });
  });

  return (
    <section id="data" ref={root} data-live="off" className={`section ${s.root}`}>
      <div className="wrap relative z-3 flex flex-col justify-between gap-5 md:flex-row">
        <Eyebrow>{header.eyebrow}</Eyebrow>
        <HeaderBlurb copy={header} />
      </div>

      <div className={s.stage}>
        <div className={s.pivot}>
          <div className={s.turn}>
            <ul className={s.sway}>
              {tiles.map((t, i) => (
                <li key={t.label} className={s.slot} style={{ '--a': `${-84 + i * 14}deg` } as Vars}>
                  <article
                    className={`rise ${s.tile}`}
                    style={{ ...delay(i * 0.08), background: t.bg, color: t.fg }}
                  >
                    <h3 className={s.label} style={{ color: t.labelFg }}>
                      {t.label}
                    </h3>
                    <p className={s.value}>
                      {t.value} {t.unit && <small>{t.unit}</small>}
                    </p>
                    <MiniChart kind={t.chart} />
                    {t.note && <p className={s.note}>{t.note}</p>}
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={s.center}>
          <h2 className="display">
            <Words>{header.line1}</Words>
            <Words className="italic" start={2}>
              {header.line2}
            </Words>
          </h2>
          <p className="rise mx-auto mt-4 max-w-[430px] text-[15.5px] text-muted" style={delay(0.3)}>
            {sub}
          </p>
          <a href="#experience" className="rise pill pill-dark mt-5" style={delay(0.4)}>
            {cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="wrap mt-10 grid max-w-[1040px]! gap-y-6 md:grid-cols-3">
        {steps.map((x, i) => (
          <div
            key={x.title}
            className={`rise px-6 text-center ${i ? 'md:border-l md:border-[#DCD9D0]' : ''}`}
            style={delay(i * 0.1)}
          >
            <h3 className="font-serif text-[26px]">{x.title}</h3>
            <p className="mt-1 text-[13.5px] text-muted">{x.text}</p>
          </div>
        ))}
      </div>

      <div className={`wrap ${s.example}`}>
        <Eyebrow dot="#8A7FD6">{example.eyebrow}</Eyebrow>
        <h3 className="mt-3 font-serif text-[clamp(34px,3.4vw,50px)] leading-none tracking-[-.02em]">
          {example.line1} <i>{example.line2}</i>
        </h3>
        <div className={s.row}>
          <figure className={s.dash}>
            <figcaption className="flex justify-between font-mono text-[10px] text-muted">
              <span>{example.dash.title}</span>
              <span>{example.dash.note}</span>
            </figcaption>
            <svg viewBox="0 0 376 180" role="img" aria-label={example.dash.alt} className="mt-5 w-full">
              <path d="M0 45H376M0 135H376" stroke="#ECEAE4" />
              <path d="M0 90H376" stroke="#121212" strokeWidth="1.6" strokeDasharray="5 5" />
              <path
                className={s.demand}
                pathLength={1}
                d="M0 120C40 40 90 30 130 70S210 150 250 110 330 30 376 60"
                fill="none"
                stroke="#8A7FD6"
                strokeWidth="2.4"
              />
            </svg>
            <div className="flex gap-5 font-mono text-[10.5px]">
              <span className="text-lavender-ink">— {example.dash.demand}</span>
              <span>- - {example.dash.rate}</span>
            </div>
          </figure>
          <div className={s.link}>
            <svg viewBox="0 0 356 300" aria-hidden="true">
              <path
                pathLength={1}
                d="M10 150C120 40 230 260 346 150"
                fill="none"
                stroke="#B9B5AB"
                strokeWidth="1.4"
              />
              <circle r="5" fill="#8A7FD6" className={s.dot} />
            </svg>
            <span>{example.link}</span>
          </div>
          <div className={s.call}>
            <div className="font-mono text-[10.5px] tracking-[.12em] text-[#B9B0F2]">
              {example.call.title}
            </div>
            <p className="mt-4 font-serif text-[clamp(26px,2.4vw,34px)] leading-[1.06]">
              {example.call.text}
            </p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5 text-[12.5px]">
              {example.call.chips.map((c) => (
                <span key={c} className="rounded-full bg-[#2A2A2E] px-3 py-1.5">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <SectionFooter {...footer} />
    </section>
  );
}
