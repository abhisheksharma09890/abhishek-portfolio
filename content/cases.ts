import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '04 · Strategy under a clock',
  line1: 'Three finals.',
  line2: 'Two months.',
  blurb: 'Case competitions and team projects. Each card is one brief, one call, one result.',
  note: "3 finals · Oct–Nov '26",
};
export const sub =
  'One-day challenges reward the same habit as a dashboard: find the one number that matters, then commit.';
export const badge = 'ONE-DAY CHALLENGE · 24H · ';

export type CaseId = 'brawlz' | 'pepperfry' | 'perfora' | 'agoda' | 'luma';
export type Case = {
  id: CaseId;
  chip: string;
  meta: string;
  title: string;
  stat: string;
  statSub: string;
  note: string;
  bg: string;
  /** Place in the dealt hand. */
  x: number;
  y: number;
  r: number;
};

export const cases: Case[] = [
  {
    id: 'brawlz',
    chip: 'FINALIST',
    meta: "IIM BANGALORE · NOV '26",
    title: 'Boardroom Brawlz',
    stat: 'Top 10',
    statSub: 'of 496 teams',
    note: '[ADD: the brief and our call]',
    bg: '#ECE8FF',
    x: -520,
    y: 70,
    r: -11,
  },
  {
    id: 'pepperfry',
    chip: 'FINALIST',
    meta: "PEPPERFRY · OCT '26",
    title: 'The complaint loop',
    stat: 'Top 11',
    statSub: 'of 46',
    note: "SLA escalation with an owner at every stage. I'm building the demo.",
    bg: '#F3EAD9',
    x: -262,
    y: 18,
    r: -5.5,
  },
  {
    id: 'perfora',
    chip: 'FINALIST',
    meta: "PERFORA · OCT '26 · GROUP 22",
    title: 'Break the ₹3 Cr ceiling',
    stat: '2×',
    statSub: 'in 6 months (the brief)',
    note: '3-slide deck, Excel appendix, interactive prototype, in one day. [ADD: my part]',
    bg: '#FBE6EE',
    x: 0,
    y: 0,
    r: 0,
  },
  {
    id: 'agoda',
    chip: 'TEAM',
    meta: 'AGODA · TEAM PROJECT',
    title: "Cancel, don't lose",
    stat: 'API',
    statSub: 'side, owned',
    note: "Android hotel-cancellation flow built on Agoda's APIs.",
    bg: '#E6F0FB',
    x: 262,
    y: 18,
    r: 5.5,
  },
  {
    id: 'luma',
    chip: 'CASE',
    meta: 'LUMA & LEAF · CATEGORY',
    title: 'Workstream C: the 4Ps',
    stat: '4Ps',
    statSub: 'owned',
    note: 'Product, price, promotion and place for a category case.',
    bg: '#E3F3EA',
    x: 520,
    y: 70,
    r: 11,
  },
];

export const moves = {
  title: 'Same five moves, every clock',
  items: [
    { t: 'Frame', d: 'What decision is really on the table?' },
    { t: 'Size', d: 'Rough numbers first, precise later.' },
    { t: 'Bet', d: 'Two hypotheses worth testing, not ten.' },
    { t: 'Prove', d: 'A model, a prototype, a data cut.' },
    { t: 'Call', d: 'One recommendation, owned.' },
  ],
};
export const footer = { left: 'The clock makes the call', right: 'Scroll to deal the cards · hover to lift' };
