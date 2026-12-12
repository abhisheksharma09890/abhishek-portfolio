'use client';
import { useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { SectionFooter, SectionHeader, Stats, type Vars } from '@/components/ui';
import { cue } from '@/components/sound/cue';
import { useScene } from '@/components/motion/useScene';
import { banners, footer, header, scene, stats } from '@/content/offThePitch';
import { Player, Stadium } from './Stadium';
import s from './offThePitch.module.css';

export function OffThePitch() {
  const root = useRef<HTMLElement>(null);
  const replay = useRef<(() => void) | null>(null);
  // A press that lands before the scene is built is kept and played as soon as it is.
  const pressed = useRef(false);

  useScene(root, ({ gsap, ScrollTrigger, el, desktop }) => {
    const q = gsap.utils.selector(el);
    // One timeline for the whole sequence. Time runs in the spec's scroll percentages, from 20% to 82%.
    const tl = gsap.timeline({ paused: true });
    const clock = q(`.${s.clock}`)[0] as HTMLElement;
    const match = { min: 0 };
    tl.to(
      match,
      { min: 90, duration: 30, onUpdate: () => clock.style.setProperty('--min', `${Math.round(match.min)}`) },
      0,
    )
      .fromTo(
        q(`.${s.leg}`),
        { rotation: -30 },
        { keyframes: { rotation: [-30, -55, 38, 8], easeEach: 'power1.inOut' }, duration: 8 },
        2,
      )
      .fromTo(
        q(`.${s.ball}`),
        { offsetDistance: '0%' },
        { offsetDistance: '100%', duration: 20, ease: 'power1.out' },
        6,
      )
      .fromTo(q(`.${s.depth}`), { scale: 1 }, { scale: 0.42, duration: 20, ease: 'power1.out' }, 6)
      .fromTo(q(`.${s.spin}`), { rotation: 0 }, { rotation: 1080, duration: 20, ease: 'power1.out' }, 6)
      .fromTo(
        q(`.${s.net}`),
        { y: 0, scaleX: 1, scaleY: 1 },
        { keyframes: { y: [0, 9, 0], scaleX: [1, 1.05, 1], scaleY: [1, 1.1, 1] }, duration: 7 },
        25,
      )
      .fromTo(
        q(`.${s.goal}`),
        { opacity: 0, scale: 0.4 },
        { keyframes: { opacity: [0, 1, 1, 0], scale: [0.4, 1.15, 1, 1.05] }, duration: 17 },
        25,
      );
    tl.call(cue, ['kick'], 6).call(cue, ['goal'], 25);
    q(`.${s.conf}`).forEach((c: HTMLElement) =>
      tl.fromTo(
        c,
        { opacity: 1, x: 0, y: 0, rotation: 0 },
        {
          opacity: 0,
          x: +c.dataset.dx!,
          y: +c.dataset.dy!,
          rotation: +c.dataset.r!,
          duration: 15,
          ease: 'power2.out',
          immediateRender: false,
        },
        25,
      ),
    );
    const cloths = q(`.${s.ban}`);
    if (desktop)
      cloths.forEach((b: Element, i: number) =>
        tl.from(b, { opacity: 0, y: 160, rotation: 0, duration: 8, ease: 'back.out(1.4)' }, 30 + i * 3),
      );
    else
      cloths.forEach((b: Element) =>
        gsap.from(b, {
          opacity: 0,
          y: 70,
          duration: 0.8,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: b, start: 'top 92%' },
        }),
      );
    tl.to({}, { duration: 4 });

    // While a replay runs it owns the timeline; leftover scroll momentum must not cancel it.
    let playing = false;
    const play = () => {
      playing = true;
      tl.progress(0);
      gsap.to(tl, {
        progress: 1,
        duration: desktop ? 4 : 3,
        ease: 'none',
        overwrite: true,
        onComplete: () => {
          playing = false;
        },
      });
    };
    replay.current = play;

    const track = q(`.${s.track}`)[0];
    // Walk out of the tunnel: the arch widens until the whole ground is in view.
    gsap.fromTo(
      q(`.${s.scene}`),
      { clipPath: 'inset(12% 36% 0% 36% round 600px 600px 0px 0px)' },
      {
        clipPath: 'inset(-12% -12% -12% -12% round 28px 28px 28px 28px)',
        ease: 'power1.in',
        scrollTrigger: { trigger: track, start: 'top 88%', end: 'top 26%', scrub: 0.4 },
      },
    );
    if (desktop) {
      ScrollTrigger.create({
        trigger: track,
        start: 'top 35%',
        end: 'bottom bottom',
        onUpdate: (t) => {
          if (playing) return;
          gsap.to(tl, { progress: t.progress, duration: 0.35, ease: 'power1.out', overwrite: true });
        },
        onRefresh: (t) => {
          if (!playing) tl.progress(t.progress);
        },
      });
    } else {
      ScrollTrigger.create({ trigger: track, start: 'top 55%', once: true, onEnter: play });
    }
    if (pressed.current) play();
    pressed.current = false;
    return () => {
      replay.current = null;
      clock.style.removeProperty('--min');
    };
  });

  return (
    <section id="off-the-pitch" ref={root} data-live="off" className="section">
      <SectionHeader copy={header} />
      <div className={s.track}>
        <div className={s.stage}>
          <div className={s.scene} aria-hidden="true">
            <div className={s.board}>
              <Stadium />
              <div className={s.score}>
                <b>{scene.club}</b>
                <span>{scene.role}</span>
                <span className={s.clock} />
              </div>
              <Player />
              <div className={s.goal}>{scene.goal}</div>
            </div>
          </div>
          <p className="sr">{scene.alt}</p>
          <div className={s.over}>
            <ul className={s.banners} aria-label="Achievements outside work" data-testid="banners">
              {banners.map((b, i) => (
                <li
                  key={b.title}
                  className={s.ban}
                  style={
                    { '--x': `${b.x}px`, '--y': `${b.y}px`, '--w': `${b.w}px`, '--rot': `${b.r}deg` } as Vars
                  }
                >
                  <div className={s.sway} style={{ animationDelay: `${i * -0.7}s` }}>
                    <div
                      className={s.cloth}
                      data-main={i === 0}
                      style={{ background: b.bg, color: b.light ? '#fff' : '#121212' }}
                    >
                      <div className={s.tag}>{b.tag}</div>
                      <h3>{b.title}</h3>
                      <p>{b.text}</p>
                    </div>
                    <div className={s.fans} aria-hidden="true">
                      <Fan c={b.fan} />
                      <Fan c={b.fan} flip />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <span className={s.hint} aria-hidden="true">
              {scene.hint}
            </span>
            <button
              type="button"
              className={s.replay}
              onClick={() => {
                if (replay.current) replay.current();
                else pressed.current = true;
              }}
            >
              <RotateCcw size={15} strokeWidth={2.2} aria-hidden="true" />
              {scene.replay}
            </button>
          </div>
        </div>
      </div>
      <Stats items={stats} />
      <SectionFooter {...footer} />
    </section>
  );
}

const Fan = ({ c, flip }: { c: string; flip?: boolean }) => (
  <svg width="16" height="44" viewBox="0 0 16 44">
    <path d={flip ? 'M8 26 14 2' : 'M8 26 2 2'} stroke={c} strokeWidth="3" strokeLinecap="round" />
    <circle cx="8" cy="22" r="5" fill="#F2C9A0" />
    <rect x="2" y="27" width="12" height="17" rx="5" fill={c} />
  </svg>
);
