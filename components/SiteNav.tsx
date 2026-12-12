'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { sections, site } from '@/content/site';

/** Reading progress, drawn as a jittery trace that settles into a straight line by the end of the page. */
const SIGNAL =
  'M0 8' +
  Array.from({ length: 180 }, (_, i) => {
    const jitter = (((i * 7919 + i * i * 31) % 101) / 101 - 0.5) * 12 * (1 - i / 150);
    return `L${(i + 1) * 8} ${(8 + (i < 150 ? jitter : 0)).toFixed(1)}`;
  }).join('');

/** Slides in once the hero has scrolled away; the hero carries its own nav. */
export function SiteNav() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const hero = new IntersectionObserver(([e]) => setShown(!e.isIntersecting), {
      rootMargin: '-72px 0px 0px',
    });
    hero.observe(document.getElementById('top')!);
    // A thin band across the middle of the screen decides which section is current.
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      {
        rootMargin: '-45% 0px -54% 0px',
      },
    );
    sections.forEach((x) => spy.observe(document.getElementById(x.id)!));
    return () => {
      hero.disconnect();
      spy.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      document.getElementById('menu-button')?.focus();
    };
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, [open]);

  return (
    <header className="site-nav" data-shown={shown} inert={!shown} data-testid="site-nav">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#top" className="shrink-0 text-[16px] font-semibold tracking-tight">
          {site.name}
          <sup className="text-[12px] text-lavender">°</sup>
        </a>
        <nav id="site-links" aria-label="Sections" data-open={open} className="site-links">
          {sections.map((x) => (
            <a
              key={x.id}
              href={`#${x.id}`}
              aria-current={active === x.id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {x.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a className="pill pill-dark min-h-10! px-4! text-[13px]!" href={site.resume}>
            Resume <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button
            type="button"
            id="menu-button"
            className="grid size-11 place-items-center rounded-full border border-hairline bg-white lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-links"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      <svg className="signal-line" viewBox="0 0 1440 14" preserveAspectRatio="none" aria-hidden="true">
        <path d={SIGNAL} vectorEffect="non-scaling-stroke" />
      </svg>
    </header>
  );
}
