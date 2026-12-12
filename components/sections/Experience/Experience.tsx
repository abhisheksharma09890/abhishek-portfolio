'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  Bell,
  Box as BoxIcon,
  Droplet,
  Hotel,
  Layers,
  LayoutGrid,
  Minus,
  Plus,
  RotateCw,
  Search,
  Zap,
} from 'lucide-react';
import {
  footer,
  header,
  store,
  tabIds,
  tabs,
  wholeStore,
  zoneIds,
  zones,
  type TabId,
} from '@/content/experience';
import { useScene } from '@/components/motion/useScene';
import { SectionFooter, SectionHeader } from '@/components/ui';
import { Avatar } from '@/components/ui/Avatar';
import type { View } from './Store';
import s from './experience.module.css';

const Store = dynamic(() => import('./Store'), { ssr: false });

const views = [
  { id: 'store', label: 'Store view', Icon: BoxIcon },
  { id: 'aisle', label: 'Aisle view', Icon: Layers },
  { id: 'planogram', label: 'Planogram', Icon: LayoutGrid },
  { id: 'heat', label: 'Heatmap', Icon: Droplet },
] as const;

const UP = 'M0 30 H30 L38 8 H70';
const DOWN = 'M0 8 H30 L38 30 H70';
const FLAT = 'M0 20 H70';

const Panel = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`${s.panel} ${className}`}>{children}</div>
);
const Chip = ({ children, off }: { children: ReactNode; off?: boolean }) => (
  <span className={`${s.chip} ${off ? s.chipOff : ''}`}>{children}</span>
);

function Legend({ items, square }: { items: { c: string; t: string; v: string }[]; square?: boolean }) {
  return (
    <ul className="mt-2 flex flex-col gap-1">
      {items.map((l) => (
        <li key={l.t} className="flex justify-between gap-2 text-[11.5px] leading-snug">
          <span className="flex items-center gap-1.5">
            <i
              className={`size-2 shrink-0 ${square ? 'rounded-[3px]' : 'rounded-full'}`}
              style={{ background: l.c }}
            />
            {l.t}
          </span>
          <b className="text-right font-semibold">{l.v}</b>
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  const [tab, setTab] = useState<TabId>('category');
  const [before, setBefore] = useState(false);
  const [view, setView] = useState<View>('store');
  const [zoom, setZoom] = useState(1);
  const [spin, setSpin] = useState(0);
  const [tick, setTick] = useState(0);
  const [near, setNear] = useState(false);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);

  // The 3D store is heavy: load it when it is about to scroll into view, and only where it is shown.
  useEffect(() => {
    if (!matchMedia('(min-width: 768px)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: '700px' },
    );
    io.observe(stage.current!);
    return () => io.disconnect();
  }, []);

  useScene(root, ({ gsap, el, desktop }) => {
    if (!desktop) return;
    const dash = el.querySelector(`.${s.dash}`);
    gsap.fromTo(
      dash,
      { rotateX: 10, y: 50, scale: 0.97, transformPerspective: 1600 },
      {
        rotateX: 0,
        y: 0,
        scale: 1,
        scrollTrigger: { trigger: dash, start: 'top bottom', end: 'top 45%', scrub: true },
      },
    );
  });

  const pick = (t: TabId) => {
    setTab(t);
    setTick((n) => n + 1);
  };
  const onKeys = (e: KeyboardEvent) => {
    const i = tabIds.indexOf(tab);
    const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabIds.length - 1 }[e.key];
    if (n === undefined) return;
    e.preventDefault();
    const next = (n + tabIds.length) % tabIds.length;
    pick(tabIds[next]);
    (list.current!.children[next] as HTMLElement).focus();
  };
  const search = (q: string) => {
    const needle = q.trim().toLowerCase();
    const hit = needle && tabIds.find((t) => JSON.stringify(tabs[t]).toLowerCase().includes(needle));
    if (hit) pick(hit);
  };

  const d = tabs[tab];
  const hud = d.zone === 'all' ? wholeStore : zones[d.zone];
  const stops = d.donut.segs.map((x, i, all) => {
    const from = all.slice(0, i).reduce((a, b) => a + b.p, 0);
    return `${x.c} ${from}% ${from + x.p}%`;
  });

  return (
    <section id="experience" data-live="off" ref={root} className="section">
      <SectionHeader copy={header} />
      <div className="wrap mt-7">
        <div className={s.dash}>
          <div className={s.bar}>
            <div className="flex items-center gap-2.5">
              <span className={s.mono}>TV</span>
              <span className="leading-[1.15]">
                <b className="block text-[15px] font-bold">Trishala Vilas</b>
                <span className="text-[11px] text-muted">Category Control Tower</span>
              </span>
            </div>
            <div ref={list} role="tablist" aria-label="Category levers" className={s.tabs} onKeyDown={onKeys}>
              {tabIds.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  id={`tab-${t}`}
                  aria-selected={tab === t}
                  aria-controls="tower-panel"
                  tabIndex={tab === t ? 0 : -1}
                  className={s.tab}
                  onClick={() => pick(t)}
                >
                  {tabs[t].label}
                </button>
              ))}
            </div>
            <label className={s.search}>
              <Search size={15} aria-hidden="true" />
              <span className="sr">Search the dashboard, then press Enter</span>
              <input
                type="search"
                placeholder="Search SKU, partner…"
                onKeyDown={(e) => e.key === 'Enter' && search(e.currentTarget.value)}
              />
            </label>
            <span className={s.bell} aria-hidden="true">
              <Bell size={20} />
              <i />
            </span>
            <Avatar size={38} className="max-md:hidden" />
          </div>

          <div role="tabpanel" id="tower-panel" aria-labelledby={`tab-${tab}`}>
            <div className={s.grid}>
              <div className={s.colL}>
                <Panel className="p-3.5">
                  <div className="text-[13px] font-semibold">Category</div>
                  <div className={s.select}>
                    <Hotel size={14} aria-hidden="true" /> Hospitality › Luxury stays
                  </div>
                </Panel>
                <div key={`k${tab}${before}`} className={`swap ${s.kpis}`} data-testid="kpis">
                  {d.kpis.map((x) => {
                    const line = before ? FLAT : x.down ? DOWN : UP;
                    const v = before ? x.before : x.value;
                    return (
                      <Panel key={x.label} className={s.kpi}>
                        <div className="min-w-0">
                          <div className="text-[12px] text-muted">{x.label}</div>
                          <div className={/^([a-zA-Z]|1 )/.test(v) ? s.word : s.big}>{v}</div>
                          <Chip off={before}>{before ? 'before' : x.delta}</Chip>
                        </div>
                        <svg
                          width="60"
                          height="31"
                          viewBox="0 0 70 36"
                          aria-hidden="true"
                          className="shrink-0"
                        >
                          <path d={`${line} V36 H0 Z`} fill="rgba(46,158,91,.12)" />
                          <path d={line} fill="none" stroke="#2E9E5B" strokeWidth="2" />
                        </svg>
                      </Panel>
                    );
                  })}
                </div>
                <Panel className="px-3.5 py-3">
                  <div className="text-[12px] text-muted">{d.health.title}</div>
                  <div className="mt-1 flex items-center gap-2.5">
                    <b className="text-[23px] whitespace-nowrap">{d.health.value}</b>
                    <span className={s.meter}>
                      <i style={{ transform: `scaleX(${d.health.pct / 100})` }} />
                    </span>
                  </div>
                  <Legend items={d.health.legend} />
                </Panel>
              </div>

              <div className={s.center}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div key={tab} className="swap">
                    <h3 className="text-[27px] leading-tight font-bold tracking-tight">{d.title}</h3>
                    <div className="mt-0.5 text-[13.5px] text-muted">
                      Hospitality › Luxury stays › {d.crumb}
                    </div>
                  </div>
                  <div role="group" aria-label="Period" className={s.toggle}>
                    <button type="button" aria-pressed={before} onClick={() => setBefore(true)}>
                      Before
                    </button>
                    <button type="button" aria-pressed={!before} onClick={() => setBefore(false)}>
                      After
                    </button>
                  </div>
                </div>
                <div key={`c${tab}`} className={`swap ${s.translate}`}>
                  <p className="bg-ink text-white">
                    <span className="text-[#B9B0F2]">IN CM TERMS</span>
                    {d.cm}
                  </p>
                  <p className="border border-hairline bg-white">
                    <span className="text-lavender-ink">AT THE HOTEL</span>
                    {d.hotel}
                  </p>
                </div>

                <div ref={stage} className={s.stage}>
                  {near && (
                    <Store
                      active={d.zone}
                      view={view}
                      zoom={zoom}
                      spin={spin}
                      tick={tick}
                      onPick={(z) => pick(zones[z].tab)}
                    />
                  )}
                  <img
                    className={s.poster}
                    src="/images/store.webp"
                    alt={store.alt}
                    width={760}
                    height={603}
                    loading="lazy"
                  />
                  <div className={s.stageTag}>{store.label}</div>
                  <div key={`h${tab}`} className={`swap ${s.hud}`}>
                    <div
                      className="font-mono text-[9.5px] font-medium tracking-[.06em]"
                      style={{ color: hud.c }}
                    >
                      {hud.role}
                    </div>
                    <div className="mt-0.5 text-[14px] font-bold">{hud.name}</div>
                    <dl>
                      <dt>Lever</dt>
                      <dd>{hud.lever}</dd>
                      <dt>At the hotel</dt>
                      <dd>{hud.what}</dd>
                      <dt>Result</dt>
                      <dd className="text-green-ink">{hud.res}</dd>
                    </dl>
                    {view === 'heat' && (
                      <p className="mt-1.5 text-[10.5px] text-[#8E3420]">{store.heatNote}</p>
                    )}
                  </div>
                  <div role="group" aria-label="Store view" className={s.views}>
                    {views.map(({ id, label, Icon }) => (
                      <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                        <Icon size={14} aria-hidden="true" />
                        {label}
                      </button>
                    ))}
                  </div>
                  <div className={s.cam}>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.2).toFixed(1)))}
                    >
                      <Plus size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom out"
                      onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(1)))}
                    >
                      <Minus size={16} />
                    </button>
                    <button
                      type="button"
                      aria-label="Rotate the store 30 degrees"
                      onClick={() => setSpin((r) => (r >= 60 ? 0 : r + 30))}
                    >
                      <RotateCw size={15} />
                    </button>
                  </div>
                </div>
                <div className={s.zoneChips}>
                  {zoneIds.map((z) => (
                    <button
                      key={z}
                      type="button"
                      aria-pressed={d.zone === z}
                      onClick={() => pick(zones[z].tab)}
                      style={{ borderLeftColor: zones[z].ring }}
                    >
                      <small style={{ color: zones[z].c }}>{zones[z].role}</small>
                      {zones[z].name}
                    </button>
                  ))}
                </div>
              </div>

              <div className={s.colR}>
                <Panel className="p-3.5">
                  <div className="text-[15px] font-bold">{d.donut.title}</div>
                  <div className="mt-2.5 flex items-center gap-3">
                    <div
                      key={tab}
                      className={s.donut}
                      style={{ background: `conic-gradient(${stops.join(',')})` }}
                    >
                      <div>
                        <b className="text-[17px] leading-tight">{d.donut.center}</b>
                        <span className="text-[9.5px] text-muted">{d.donut.sub}</span>
                      </div>
                    </div>
                    <div className="min-w-0 flex-1">
                      <Legend items={d.donut.segs} square />
                    </div>
                  </div>
                  {d.donut.note && <p className="mt-2 text-[11px] text-muted">{d.donut.note}</p>}
                </Panel>
                <Panel className="flex-1 p-3.5">
                  <div className="text-[15px] font-bold">{d.trend.title}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <b className="text-[25px] leading-tight">{d.trend.value}</b>
                    <Chip>{d.trend.delta}</Chip>
                  </div>
                  <div className={s.bars}>
                    {d.trend.bars.map((b, i) => (
                      <div key={i}>
                        <span className="text-[11px] font-semibold">{b.v}</span>
                        <i style={{ height: `${b.h}%`, background: b.c }} />
                      </div>
                    ))}
                  </div>
                  <div className="mt-1.5 flex gap-2.5 text-center text-[10.5px] text-muted">
                    {d.trend.bars.map((b) => (
                      <span key={b.t} className="flex-1">
                        {b.t}
                      </span>
                    ))}
                  </div>
                  {d.trend.note && <p className="mt-2 text-[11px] text-muted">{d.trend.note}</p>}
                </Panel>
              </div>
            </div>

            <div className={s.bottom}>
              <Panel className="px-4 py-3.5">
                <table key={tab} className={`swap ${s.table}`}>
                  <caption>{d.table.title}</caption>
                  <thead>
                    <tr>
                      <th scope="col">#</th>
                      {d.table.cols.map((c) => (
                        <th key={c} scope="col">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {d.table.rows.map((r, i) => (
                      <tr key={r[0]}>
                        <td className="text-muted">{i + 1}</td>
                        <td className="font-semibold">{r[0]}</td>
                        <td>{r[1]}</td>
                        <td>
                          <Chip>{r[2]}</Chip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Panel>
              <Panel className="px-4 py-3.5">
                <div className="text-[15px] font-bold">{d.mid.title}</div>
                <div key={tab} className="swap mt-2 flex items-end gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-[36px] leading-tight font-bold tracking-tight text-green-ink">
                      {d.mid.big}
                    </div>
                    <div className="text-[12.5px] text-muted-2">{d.mid.sub}</div>
                    <div className={`${s.meter} mt-2.5`}>
                      <i style={{ transform: `scaleX(${d.mid.pct / 100})`, background: '#1E7A48' }} />
                    </div>
                  </div>
                  <div className="w-[140px] shrink-0 rounded-xl border border-hairline p-2.5">
                    <div className="text-[12px] font-semibold">{d.mid.oppTitle}</div>
                    <div className="mt-0.5 text-[20px] font-bold">{d.mid.oppNum}</div>
                    <div className="text-[11px] text-muted">{d.mid.oppSub}</div>
                  </div>
                </div>
              </Panel>
              <Panel className={`px-4 py-3.5 ${s.actions}`}>
                <div className="flex items-center gap-2 text-[15px] font-bold">
                  <Zap size={16} fill="#2E9E5B" stroke="none" aria-hidden="true" />
                  Action Center · what I did
                </div>
                <div key={tab} className="swap mt-2 flex flex-col gap-1.5">
                  {d.actions.map((a) => (
                    <label key={a}>
                      <input type="checkbox" defaultChecked /> {a}
                    </label>
                  ))}
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>
      <SectionFooter {...footer} />
    </section>
  );
}
