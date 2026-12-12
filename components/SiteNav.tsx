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

/** The one menu bar, in the same place with the same links from the hero to the end of the page. */
export function SiteNav() {
  const [top, setTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const scroll = () => setTop(scrollY < 12);
    scroll();
    addEventListener('scroll', scroll, { passive: true });
    // A thin band across the middle of the screen decides which section is current. Sections slide over
    // the scene before them, so when two meet the band the later one wins. Scenes mark no section.
    const parts = [...document.querySelectorAll<HTMLElement>('main > *')];
    const inBand = new Set<Element>();
    const spy = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? inBand.add(e.target) : inBand.delete(e.target)));
        const now = parts.findLast((x) => inBand.has(x));
        if (now) setActive(now.id);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    parts.forEach((x) => spy.observe(x));
    return () => {
      removeEventListener('scroll', scroll);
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
    <header className="site-nav" data-top={top} data-testid="site-nav">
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
