import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '02 · The data',
  line1: 'Every dataset',
  line2: 'hides a decision.',
  blurb:
    'Thirteen real results from my work, drawn as small charts. The charts are illustrative; the numbers are not.',
  note: '13 tiles, one arc',
};
export const sub =
  "From twenty years of satellite aerosols to a hotel's nightly rate: I build the view, then read the call out of it.";
export const cta = 'Open the dashboards';

export type Chart =
  | 'twoBars'
  | 'spark'
  | 'step'
  | 'ring'
  | 'heat'
  | 'pie'
  | 'fallBars'
  | 'stars'
  | 'dehaze'
  | 'field'
  | 'reply'
  | 'riseBars'
  | 'ten';

export type Tile = {
  chart: Chart;
  label: string;
  value: string;
  unit?: string;
  note?: string;
  bg: string;
  fg?: string;
  labelFg?: string;
};

export const tiles: Tile[] = [
  { chart: 'twoBars', label: 'ADR · ₹', value: '7,452', note: '₹6,986 → ₹7,452 · +6.7%', bg: '#ECE8FF' },
  { chart: 'spark', label: 'OFF-SEASON OCC.', value: '+20%', bg: '#E3F3EA' },
  { chart: 'step', label: 'RECEIVABLES', value: '5 → 3', unit: 'mo', bg: '#FFF0DC' },
  {
    chart: 'ring',
    label: 'WEEKLY REPORTING',
    value: '−87.5%',
    bg: '#121212',
    fg: '#FFFFFF',
    labelFg: '#B9B0F2',
  },
  {
    chart: 'heat',
    label: 'AEROSOL · 20 YRS',
    value: 'AOD',
    note: 'ISRO · IIRS satellite data',
    bg: 'linear-gradient(160deg,#F25AA8,#FFB3D6)',
    labelFg: '#121212',
  },
  { chart: 'pie', label: 'VIA PARTNERS', value: '43%', note: 'of bookings, 20+ partners', bg: '#E6F0FB' },
  { chart: 'fallBars', label: 'FOOD-COST LEAKAGE', value: '−15%', bg: '#F3EAD9' },
  {
    chart: 'stars',
    label: 'GOOGLE · TRIPADVISOR',
    value: '4.8 · 4.9',
    note: "Travellers' Choice, twice",
    bg: '#FFFFFF',
  },
  {
    chart: 'dehaze',
    label: 'DEHAZE CNN',
    value: '28.19',
    unit: 'dB',
    note: 'PSNR · +5% vs 5 models',
    bg: '#DDEBE6',
  },
  { chart: 'field', label: 'BOARDROOM BRAWLZ', value: '10', unit: '/ 496', bg: '#ECE8FF' },
  { chart: 'reply', label: 'DINESIGHT · LIVE', value: '2', unit: 'paying', bg: '#FBE6EE' },
  {
    chart: 'riseBars',
    label: 'CREATOR STAYS',
    value: '112K',
    note: 'reach from hosted creators',
    bg: '#FFF7D6',
  },
  { chart: 'ten', label: 'HNI / CXO REPEAT', value: '90%', note: 'guests who came back', bg: '#E9E4DA' },
];

export const steps = [
  { title: 'Clean it', text: 'SQL and Python first, so every number on screen can be trusted.' },
  { title: 'See it', text: 'Tableau and Excel, one screen per decision, never a wall of charts.' },
  { title: 'Decide it', text: "It isn't done until it changes a price, a partner or a plan." },
];

export const example = {
  eyebrow: 'Data → strategy · one example',
  line1: 'The rate was flat.',
  line2: "Demand wasn't.",
  dash: {
    title: 'DASHBOARD · TRISHALA VILAS',
    note: 'illustrative shape',
    demand: 'demand',
    rate: 'room rate',
    alt: 'Illustrative shape: demand rises and falls across two seasons while the room rate stays flat.',
  },
  link: 'noticed → decided',
  call: {
    title: 'THE CALL',
    text: 'Price two seasonal tiers. Build 10+ off-season experiences.',
    chips: ['ADR +6.7%', 'Off-season occupancy +20%'],
  },
};

export const footer = { left: 'The data makes the case', right: 'Scroll to turn the arc · hover a tile' };
