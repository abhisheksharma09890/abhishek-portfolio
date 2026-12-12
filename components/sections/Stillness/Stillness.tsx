'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { Send } from 'lucide-react';
import { delay, Eyebrow, SectionFooter, SectionHeader, type Vars } from '@/components/ui';
import { useScene } from '@/components/motion/useScene';
import { useMedia } from '@/components/motion/useReducedMotion';
import { eq, footer, header, temple } from '@/content/stillness';
import { Mind } from './Mind';
import s from './stillness.module.css';

const Temple = dynamic(() => import('./Temple'), { ssr: false });

/** True once the element is within a couple of screens, so the 3D hall is not built on page load. */
function useNear(ref: React.RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), io.disconnect()), {
      rootMargin: '200% 0px',
    });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return near;
}

export function Stillness() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const near = useNear(stage);
  const wide = useMedia('(min-width: 1024px)');

  useScene(root, ({ gsap, el, desktop }) => {
    const q = gsap.utils.selector(el);
    const track = q('[data-track]')[0];
    if (desktop) {
      // Times follow the spec's percentages of the walk.
      const tl = gsap.timeline({
        scrollTrigger: { trigger: track, start: 'top 45%', end: 'bottom bottom', scrub: 0.6 },
      });
      tl.fromTo(q(`.${s.intro}`), { opacity: 0 }, { keyframes: { opacity: [0, 1, 1, 0] }, duration: 40 }, 2)
        .from(q(`.${s.plaque}`), { opacity: 0, y: 40, scale: 0.96, duration: 13, ease: 'power2.out' }, 50)
        .from(q(`.${s.gen}`), { backgroundColor: '#EDE6D8', scale: 0.6, duration: 2, stagger: 1.1 }, 60)
        .from(q(`.${s.me}`), { scale: 0, duration: 4, ease: 'back.out(2)' }, 82)
        .to({}, { duration: 14 });
    } else {
      gsap.from(q(`.${s.gen}`), {
        scale: 0,
        stagger: 0.06,
        duration: 0.4,
        scrollTrigger: { trigger: q(`.${s.plaque}`)[0], start: 'top 80%' },
      });
    }
    gsap.from(q(`.${s.eq}`), {
      y: 120,
      opacity: 0,
      stagger: 0.18,
      duration: 1,
      scrollTrigger: { trigger: q(`.${s.columns}`)[0], start: 'top 98%', end: 'top 52%', scrub: 0.6 },
    });
    const out = { trigger: q(`.${s.out}`)[0], start: 'top 90%', end: 'bottom 45%', scrub: 0.6 };
    gsap.from(q(`.${s.out} path[data-line]`), { strokeDashoffset: 1, scrollTrigger: out });
    gsap.from(q(`.${s.plane}`), { offsetDistance: '0%', scrollTrigger: out });
  });

  return (
    <section id="stillness" ref={root} data-live="off" className={`section ${s.root}`}>
      <SectionHeader copy={header} accent="italic text-[#B4690F]" dot="#F2A33A" />

      <div className={s.track} data-track>
        <div className={s.stage} ref={stage}>
          <div className={s.hall} aria-hidden="true">
            <picture>
              <source type="image/avif" srcSet="/images/temple.avif" />
              <img
                src="/images/temple.webp"
                alt=""
                width={1280}
                height={740}
                loading="lazy"
                className={s.poster}
              />
            </picture>
            {near && wide && (
              <div className={s.board}>
                <Temple />
              </div>
            )}
            <i className={`${s.tint} ${s.gold}`} />
            <i className={`${s.tint} ${s.blue}`} />
            <i className={s.ray} style={{ left: '11%', rotate: '-20deg' }} />
            <i className={s.ray} style={{ left: '72%', rotate: '16deg', animationDelay: '-3s' }} />
            {[
              [20, 62],
              [37, 73],
              [55, 68],
              [73, 76],
              [83, 60],
            ].map(([x, y], i) => (
              <i
                key={x}
                className={s.mote}
                style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -1.4}s` }}
              />
            ))}
            <span className={s.label}>{temple.label}</span>
          </div>
          <p className="sr">{temple.alt}</p>
          <div className={s.intro}>
            <div className="font-mono text-[10px] tracking-[.12em] text-[#6E5230]">{temple.introTag}</div>
            <p className="mt-2 font-serif text-[30px] leading-[1.1]">{temple.intro}</p>
          </div>
          <div className={s.plaque}>
            <div className="font-mono text-[10.5px] font-semibold tracking-[.16em] text-saffron-ink">
              {temple.plaqueTag}
            </div>
            <h3 className="mt-1.5 font-serif text-[clamp(32px,2.8vw,42px)] leading-none">{temple.plaque}</h3>
            <p className="mt-1.5 text-[14px] text-[#5F4A2C]">{temple.plaqueSub}</p>
            <div className={s.gens} role="img" aria-label={temple.dotsAlt}>
              {Array.from({ length: temple.generations - 1 }, (_, i) => (
                <i key={i} className={s.gen} />
              ))}
              <b className={s.me}>{temple.generations}</b>
            </div>
          </div>
        </div>
      </div>

      <Mind />

      <div className="wrap mt-20">
        <Eyebrow dot="#F2A33A">{eq.eyebrow}</Eyebrow>
        <h3 className="rise mt-3 font-serif text-[clamp(36px,3.8vw,56px)] leading-none tracking-[-.02em]">
          {eq.line1} <i className="text-[#B4690F]">{eq.line2}</i>
        </h3>
        <ol className={s.columns}>
          {eq.pillars.map((p, i) => (
            <li
              key={p.title}
              className={s.eq}
              style={{ '--c': p.c, '--ink': p.ink, ...delay(i * 0.1) } as Vars}
            >
              <div className={s.col} aria-hidden="true">
                <span>0{i + 1}</span>
              </div>
              <div>
                <h4 className="mt-4 font-serif text-[26px] leading-none">{p.title}</h4>
                <p className={s.sub}>{p.sub}</p>
                <p className="mt-1.5 text-[12.5px] leading-[1.45] text-muted-2">{p.proof}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <SectionFooter {...footer} />
      <div className={s.out} aria-hidden="true">
        <svg viewBox="0 0 1440 240">
          <path
            data-line=""
            pathLength={1}
            d="M90 40C420 10 520 230 760 170S1180 20 1350 190"
            fill="none"
            stroke="#8A7FD6"
            strokeWidth="1.8"
          />
          <g className={s.plane}>
            <Send
              x={-12}
              y={-12}
              size={24}
              color="#5B4FB8"
              fill="#fff"
              strokeWidth={1.6}
              transform="rotate(45)"
            />
          </g>
        </svg>
      </div>
    </section>
  );
}
