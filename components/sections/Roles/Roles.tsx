'use client';
import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Copy, SectionFooter, SectionHeader, type Vars } from '@/components/ui';
import { useScene } from '@/components/motion/useScene';
import { footer, header, roles, ui, type Role } from '@/content/roles';
import { site } from '@/content/site';
import { RoleArt } from './RoleArt';
import s from './roles.module.css';

export function Roles() {
  const root = useRef<HTMLElement>(null);
  useScene(root, ({ gsap, el }) => {
    gsap.from(el.querySelector(`.${s.wire} path`), {
      strokeDashoffset: 1,
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 25%', scrub: 0.6 },
    });
  });

  return (
    <section id="roles" ref={root} data-live="off" className={`section ${s.root}`}>
      <div className="relative z-3">
        <SectionHeader copy={header} accent="text-lavender" />
      </div>
      <div className={s.stage}>
        <div className={s.board} data-see>
          <svg viewBox="0 0 1440 120" className={s.wire} aria-hidden="true">
            <path pathLength={1} d="M150 25Q720 105 1290 5" fill="none" stroke="#8E8C86" strokeWidth="2" />
            <circle cx="150" cy="25" r="5" fill="#A9A7A0" />
            <circle cx="1290" cy="5" r="5" fill="#A9A7A0" />
          </svg>
          {roles.map((r, i) => (
            <Badge key={r.id} r={r} i={i} />
          ))}
        </div>
      </div>
      <SectionFooter {...footer} />
    </section>
  );
}

function Badge({ r, i }: { r: Role; i: number }) {
  const [flipped, setFlipped] = useState(r.id === 'trishala');
  const front = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const flip = () => {
    setFlipped(!flipped);
    // The visible face is the only one that can be focused, so hand focus over.
    requestAnimationFrame(() => (flipped ? front : back).current?.focus({ preventScroll: true }));
  };
  return (
    <div
      className={s.hang}
      style={
        {
          '--x': `${r.x}px`,
          '--y': `${r.y}px`,
          '--string': `${r.string}px`,
          '--tilt': `${r.tilt}deg`,
          '--swing': `${r.swing}s`,
          '--i': i,
        } as Vars
      }
    >
      <div className={s.swing}>
        <div aria-hidden="true" className={s.string} />
        <div aria-hidden="true" className={s.clip} />
        <div className={s.scene}>
          <div className={s.flipper} data-flipped={flipped} data-testid={`badge-${r.id}`}>
            <article className={`${s.face} ${s.front}`} inert={flipped}>
              <div className={s.meta}>
                <span>
                  <Copy>{r.tag}</Copy>
                </span>
                <span>#{r.num}</span>
              </div>
              <div className={s.art} style={{ background: r.bg }}>
                <RoleArt id={r.id} />
              </div>
              <h3 className="mt-3.5 font-serif text-[29px] leading-none">{r.org}</h3>
              <p className="mt-1 text-[13px] text-muted">{r.role}</p>
              <button
                ref={front}
                type="button"
                onClick={flip}
                className={s.view}
                aria-label={`${ui.view}: ${r.org}`}
              >
                {ui.view}
                <span>
                  <ArrowUpRight size={13} strokeWidth={2.6} aria-hidden="true" />
                </span>
              </button>
              <span className={s.shine} aria-hidden="true" />
            </article>
            <article className={`${s.face} ${s.back} holo`} inert={!flipped}>
              <div className={s.meta}>ROLE / {r.num}</div>
              <div className="mt-3 flex items-center gap-2.5">
                <Avatar size={40} className="border-2 border-white" />
                <div>
                  <h3 className="text-[14px] font-semibold">{site.name}</h3>
                  <p className="text-[11.5px] leading-tight text-muted-2">{r.title}</p>
                </div>
              </div>
              <div className={`${s.meta} mt-3.5`}>{ui.proof}</div>
              <dl className="mt-1">
                {r.proof.map(([a, b]) => (
                  <div key={a} className={s.proof}>
                    <dt>{a}</dt>
                    <dd>{b}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-auto flex items-end justify-between">
                <button
                  ref={back}
                  type="button"
                  onClick={flip}
                  className={s.flipBack}
                  aria-label={`${ui.back}: ${r.org}`}
                >
                  {ui.back}
                </button>
                {site.linkedin ? (
                  // eslint-disable-next-line @next/next/no-img-element -- static export, 46px SVG
                  <img
                    src="/images/linkedin-qr.svg"
                    alt="QR code for my LinkedIn profile"
                    width={46}
                    height={46}
                  />
                ) : (
                  <div className="max-w-[92px] text-center text-[10px]">
                    <Copy>{ui.qr}</Copy>
                  </div>
                )}
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
