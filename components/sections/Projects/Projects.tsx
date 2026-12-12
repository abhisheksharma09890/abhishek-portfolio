'use client';
import { useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import {
  AlignLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Code,
  Copy as CopyIcon,
  Layers,
  Lock,
  Maximize2,
  PanelLeft,
  Plus,
  Share,
  X,
} from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Copy, SectionFooter, SectionHeader, Stats } from '@/components/ui';
import { useScene } from '@/components/motion/useScene';
import {
  address,
  footer,
  header,
  placeholders,
  projects,
  stats,
  views,
  type Project,
  type View,
} from '@/content/projects';
import { site } from '@/content/site';
import { ProjectArt } from './ProjectArt';
import s from './projects.module.css';

const N = projects.length;
const icons = { story: AlignLeft, stack: Layers, proof: Check };

const linkClass = 'font-medium text-lavender-ink underline underline-offset-4 hover:text-violet-deep';

export function Projects() {
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [active, setActive] = useState(0);
  const [view, setView] = useState<View>('story');
  const [said, setSaid] = useState('');
  const cur = projects[active];
  const go = (i: number) => {
    setActive((i + N) % N);
    setSaid('');
  };
  const prev = () => go(active - 1);
  const next = () => go(active + 1);
  const open = () => dialog.current?.showModal();

  useScene(root, ({ gsap, el, desktop }) => {
    const room = el.querySelector(`.${s.room}`);
    if (desktop)
      gsap.from(room, {
        rotationX: 16,
        scale: 0.92,
        y: 60,
        transformPerspective: 1600,
        scrollTrigger: { trigger: room, start: 'top 100%', end: 'top 35%', scrub: 0.6 },
      });
    gsap.fromTo(
      el.querySelector(`.${s.beams}`),
      { x: 0 },
      { x: -200, scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });

  const link = () => `${location.origin}${location.pathname}#projects`;
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link());
      setSaid('Link copied');
    } catch {
      setSaid(link());
    }
  };
  const share = async () => {
    if (!navigator.share) return copyLink();
    try {
      await navigator.share({ title: `${cur.title} · ${site.name}`, url: link() });
    } catch {
      // The visitor closed the share sheet.
    }
  };
  const onTabKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const i = views.findIndex((v) => v.id === view);
    const n = views[(i + step + views.length) % views.length];
    setView(n.id);
    document.getElementById(`dock-${n.id}`)?.focus();
  };
  const swipe = {
    onTouchStart: (e: TouchEvent) => void (touch.current = e.touches[0].clientX),
    onTouchEnd: (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - touch.current;
      if (Math.abs(dx) > 45) (dx > 0 ? prev : next)();
    },
  };

  return (
    <section id="projects" ref={root} data-live="off" className="section">
      <SectionHeader copy={header} />
      <div className="wrap mt-7">
        <div className={s.room} role="group" aria-label="Project gallery">
          <div className={s.beams} aria-hidden="true" />
          <div className={s.floor} aria-hidden="true" />
          <div className={s.board}>
            <div aria-hidden="true">
              <i className={`${s.picture} ${s.picA}`} />
              <i className={`${s.picture} ${s.picB}`} />
              <i className={s.dust} style={{ left: '22%', bottom: 120 }} />
              <i className={s.dust} style={{ left: '70%', bottom: 160, animationDelay: '3s' }} />
              <i className={s.dust} style={{ left: '48%', bottom: 90, animationDelay: '6s' }} />
            </div>

            <div className={`${s.glass} ${s.toolbar}`}>
              <button
                type="button"
                className={s.ico}
                aria-label="Back to the first project"
                onClick={() => go(0)}
              >
                <PanelLeft size={16} />
              </button>
              <button type="button" className={s.ico} aria-label="Previous project" onClick={prev}>
                <ChevronLeft size={17} />
              </button>
              <button type="button" className={s.ico} aria-label="Next project" onClick={next}>
                <ChevronRight size={17} />
              </button>
              <div className={s.address} aria-hidden="true">
                <span className="absolute left-4 text-[12px] font-semibold">aA</span>
                <Lock size={11} strokeWidth={2.6} />
                <span>
                  {address}
                  <b>{cur.id}</b>
                </span>
              </div>
              <button
                type="button"
                className={s.ico}
                aria-label={`Open the details of ${cur.title}`}
                onClick={open}
              >
                <Plus size={17} />
              </button>
              <button type="button" className={s.ico} aria-label="Share the gallery" onClick={share}>
                <Share size={15} />
              </button>
              <button
                type="button"
                className={s.ico}
                aria-label="Copy a link to the gallery"
                onClick={copyLink}
              >
                <CopyIcon size={15} />
              </button>
            </div>

            <div
              className={`${s.glass} ${s.dock}`}
              role="tablist"
              aria-label="Card view"
              onKeyDown={onTabKey}
            >
              {views.map((v) => {
                const Icon = icons[v.id];
                return (
                  <button
                    key={v.id}
                    id={`dock-${v.id}`}
                    type="button"
                    role="tab"
                    aria-selected={view === v.id}
                    aria-controls="project-info"
                    tabIndex={view === v.id ? 0 : -1}
                    onClick={() => setView(v.id)}
                  >
                    <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>

            <ul className={s.flow} {...swipe} data-testid="coverflow">
              {projects.map((p, i) => {
                const off = ((i - active + N + 1) % N) - 1;
                const on = off === 0;
                return (
                  <li key={p.id} data-off={off} className={s.slot}>
                    <article className={s.card} inert={!on} aria-label={p.title}>
                      <div className={s.top} style={{ background: p.bg }}>
                        <ProjectArt id={p.id} />
                        <div className={s.over}>
                          <button
                            type="button"
                            className={s.ico}
                            aria-label="Previous project"
                            onClick={prev}
                          >
                            <ChevronLeft size={15} />
                          </button>
                          <button
                            type="button"
                            className={s.expand}
                            onClick={open}
                            aria-label={`Expand ${p.title}`}
                          >
                            <Maximize2 size={13} strokeWidth={2.2} aria-hidden="true" /> Expand
                          </button>
                          <span className={s.tag}>{p.tag}</span>
                        </div>
                      </div>
                      <div className={s.info}>
                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-serif text-[30px] leading-none">{p.title}</h3>
                          <span className="shrink-0 font-mono text-[10.5px] text-muted-2">{p.date}</span>
                        </div>
                        <p className="mt-2 font-serif text-[19px] leading-tight italic">“{p.quote}”</p>
                        <div
                          id={on ? 'project-info' : undefined}
                          role={on ? 'tabpanel' : undefined}
                          aria-labelledby={on ? `dock-${view}` : undefined}
                        >
                          <Chips p={p} view={view} />
                        </div>
                      </div>
                    </article>
                    {!on && (
                      <button
                        type="button"
                        className={s.pick}
                        aria-label={`Show ${p.title}`}
                        onClick={() => go(i)}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            <div className={`${s.glass} ${s.bar}`}>
              <button type="button" className={s.ico} aria-label="Previous project" onClick={prev}>
                <ChevronLeft size={15} />
              </button>
              <Avatar size={52} className="rounded-2xl!" />
              <div className="min-w-0 flex-1 text-[11.5px] leading-snug text-muted-2">
                <div className="text-[14px] font-semibold text-ink">{site.name}</div>
                {cur.role}
                <br />
                {cur.where}
              </div>
              {cur.repo ? (
                <a className={s.ico} href={cur.repo} aria-label={`${cur.title} on GitHub`}>
                  <Code size={15} />
                </a>
              ) : (
                <button type="button" className={s.ico} onClick={open} aria-label={`Links for ${cur.title}`}>
                  <Code size={15} />
                </button>
              )}
              <button type="button" className={s.ico} aria-label="Next project" onClick={next}>
                <ChevronRight size={15} />
              </button>
            </div>
            <div className={s.dots}>
              {projects.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  aria-label={`Show ${p.title}`}
                  aria-current={i === active}
                  onClick={() => go(i)}
                />
              ))}
            </div>
            <p className={said ? s.said : 'sr'} role="status">
              {said || `Showing ${cur.title}`}
            </p>
          </div>
        </div>
      </div>

      <dialog
        ref={dialog}
        className={s.dialog}
        aria-labelledby="project-dialog"
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="font-mono text-[11px] text-muted">
                {cur.tag} · {cur.date}
              </div>
              <h3 id="project-dialog" className="mt-2 font-serif text-[38px] leading-none">
                {cur.title}
              </h3>
            </div>
            <button
              type="button"
              className={`${s.ico} bg-ground!`}
              aria-label="Close"
              onClick={() => dialog.current?.close()}
            >
              <X size={17} />
            </button>
          </div>
          <p className="mt-3 font-serif text-[21px] italic">“{cur.quote}”</p>
          {views.map((v) => (
            <Chips key={v.id} p={cur} view={v.id} />
          ))}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-hairline pt-5 text-[13px]">
            {cur.repo ? (
              <a href={cur.repo} className={linkClass}>
                GitHub ↗
              </a>
            ) : (
              <Copy>{placeholders.repo}</Copy>
            )}
            {cur.live && (
              <a href={cur.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live site ↗
              </a>
            )}
          </div>
        </div>
      </dialog>

      <Stats items={stats} />
      <SectionFooter {...footer} />
    </section>
  );
}

function Chips({ p, view }: { p: Project; view: View }) {
  return (
    <div key={view} className="swap">
      <h4 className="mt-2.5 text-[12px] font-semibold text-muted-2">
        {views.find((v) => v.id === view)?.label}
      </h4>
      <ul className="mt-1.5 flex flex-wrap gap-1.5">
        {p[view].map((t) => (
          <li key={t} className="rounded-full bg-black/6 px-2.5 py-1 text-[11.5px]">
            <Copy>{t}</Copy>
          </li>
        ))}
      </ul>
    </div>
  );
}
