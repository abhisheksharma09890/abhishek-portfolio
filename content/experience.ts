import type { HeaderCopy } from '@/components/ui';

const G = '#2E9E5B';
const GL = '#A9D3BB';
const Y = '#F2C14E';
const L = '#8A7FD6';
const N = '#D6D2C7';
const I = '#121212';

export const header: HeaderCopy = {
  eyebrow: "01 · Experience · The Trishala Vilas, Oct '23 – Mar '26",
  line1: 'I ran a hotel',
  line2: 'like a category.',
  blurb:
    'A 20-room heritage hotel has everything a category manager runs: a range to curate, a price ladder, perishable inventory, trade partners and promotions. The numbers are real; the 3D model is stylised.',
  note: '6 category levers, one P&L',
};
export const footer = {
  left: 'The hotel was my first category',
  right: 'Switch levers · click a zone · change the view',
};

export type TabId = 'category' | 'assortment' | 'pricing' | 'inventory' | 'promotions' | 'growth';
export type ZoneId = 'rooms' | 'exp' | 'cafe' | 'kitchen' | 'out' | 'in';

type Kpi = { label: string; value: string; before: string; delta: string; down?: boolean };
const k = (label: string, value: string, before: string, delta: string, down = false): Kpi => ({
  label,
  value,
  before,
  delta,
  down,
});

export type TabData = {
  label: string;
  title: string;
  crumb: string;
  zone: ZoneId | 'all';
  cm: string;
  hotel: string;
  kpis: Kpi[];
  /** pct / p / h are drawing sizes for the meter, ring and bars. */
  health: { title: string; value: string; pct: number; legend: { c: string; t: string; v: string }[] };
  donut: {
    title: string;
    center: string;
    sub: string;
    note?: string;
    segs: { c: string; t: string; v: string; p: number }[];
  };
  trend: {
    title: string;
    value: string;
    delta: string;
    note?: string;
    bars: { t: string; v: string; h: number; c: string }[];
  };
  table: { title: string; cols: [string, string, string]; rows: [string, string, string][] };
  mid: {
    title: string;
    big: string;
    sub: string;
    pct: number;
    oppTitle: string;
    oppNum: string;
    oppSub: string;
  };
  actions: string[];
};

const channelMix = {
  title: 'Channel mix (bookings)',
  center: '43%',
  sub: 'via partners',
  segs: [
    { c: G, t: 'Trade partners', v: '43%', p: 43 },
    { c: N, t: 'OTAs + direct', v: '57%', p: 57 },
  ],
};

export const tabs: Record<TabId, TabData> = {
  category: {
    label: 'Category',
    title: 'Category Control Tower',
    crumb: 'Ranakpur',
    zone: 'all',
    cm: 'One category, one P&L: own the range, the price, the stock and the trade.',
    hotel: "Director's Office for 2.5 years: 20 rooms, 2 restaurants, 35 people.",
    kpis: [
      k('Annual revenue (GMV)', '₹1.2 Cr', 'baseline', 'category P&L'),
      k('ADR', '₹7,452', '₹6,986', '▲ 6.7%'),
      k('Off-season occupancy', '+20%', 'flat-rate year', '▲ 20%'),
      k('HNI / CXO repeat', '90%', 'baseline', 'loyalty'),
    ],
    health: {
      title: 'Shopper rating (reputation)',
      value: '4.9★',
      pct: 98,
      legend: [
        { c: G, t: 'TripAdvisor', v: '4.9' },
        { c: GL, t: 'Google', v: '4.8' },
        { c: Y, t: "Travellers' Choice", v: '×2' },
      ],
    },
    donut: channelMix,
    trend: {
      title: 'ADR, before → after',
      value: '₹7,452',
      delta: '▲ 6.7%',
      bars: [
        { t: 'Flat rate', v: '₹6,986', h: 84, c: N },
        { t: 'Seasonal tiers', v: '₹7,452', h: 90, c: G },
      ],
      note: 'Average daily rate after splitting one flat rate into two seasonal tiers.',
    },
    table: {
      title: 'Top SKUs (what earned the shelf)',
      cols: ['SKU', 'Role', 'Result'],
      rows: [
        ['Rooms ×20', 'Core range', 'ADR +6.7%'],
        ['Off-season experiences', 'Seasonal', 'Occ. +20%'],
        ['Specialty coffee', 'New launch', 'AOV +30%'],
      ],
    },
    mid: {
      title: 'Team & operations',
      big: '35',
      sub: 'people led across rooms, F&B and ops',
      pct: 100,
      oppTitle: 'Reporting time',
      oppNum: '−87.5%',
      oppSub: '8+ KPIs in one AI dashboard',
    },
    actions: [
      'Signed 20+ tour-operator & referral partners',
      'Split one flat rate into two seasonal tiers',
      'Launched the only authentic-bean coffee in Ranakpur',
      'Built an AI KPI dashboard for 8+ KPIs',
    ],
  },
  assortment: {
    label: 'Assortment',
    title: 'Assortment',
    crumb: 'Range & experiences',
    zone: 'exp',
    cm: 'Range review: core SKUs, seasonal SKUs, new launches and range gaps.',
    hotel: 'Rooms are the core range; experiences, F&B outlets and coffee are the add-on range.',
    kpis: [
      k('Experiences curated', '10+', 'baseline', 'seasonal range'),
      k('Core range (rooms)', '20', '20', '10 + 10 balcony'),
      k('Coffee menu SKUs', '8', 'not launched', 'new launch'),
      k('Operators adopting coffee', '90%+', 'not launched', '▲ trade buy-in'),
    ],
    health: {
      title: 'Range live (rooms)',
      value: '20/25',
      pct: 80,
      legend: [
        { c: G, t: 'Regal Heritage', v: '10' },
        { c: GL, t: 'with Balcony', v: '10' },
        { c: L, t: 'Terrace (in build)', v: '5' },
      ],
    },
    donut: {
      title: 'Signature experiences',
      center: '6',
      sub: 'in the range',
      note: 'Range, not sales share.',
      segs: [
        { c: G, t: 'Jain Temple visit', v: 'heritage', p: 17 },
        { c: GL, t: 'Leopard safari', v: 'wildlife', p: 17 },
        { c: Y, t: 'Jain-guru meditation', v: 'wellness', p: 17 },
        { c: L, t: 'Poolside dining', v: 'F&B', p: 17 },
        { c: '#C7A63A', t: 'Dam viewpoints', v: 'nature', p: 16 },
        { c: N, t: 'Tribal village visit', v: 'culture', p: 16 },
      ],
    },
    trend: {
      title: 'Order value with coffee',
      value: '+30%',
      delta: '▲ AOV',
      bars: [
        { t: 'Before launch', v: '100', h: 68, c: N },
        { t: 'After launch', v: '130', h: 88, c: G },
      ],
      note: 'Indexed AOV (before = 100).',
    },
    table: {
      title: 'Range by role',
      cols: ['SKU', 'Role', "Why it's there"],
      rows: [
        ['Leopard safari', 'Destination', '₹8,000 / jeep'],
        ['Café Italiano', 'Differentiator', 'only Italian in town'],
        ['Specialty coffee ×8', 'New launch', 'AOV +30%'],
      ],
    },
    mid: {
      title: 'Assortment health',
      big: '80%',
      sub: 'room range live (20 of 25)',
      pct: 80,
      oppTitle: 'Range extension',
      oppNum: '5',
      oppSub: 'terrace rooms in build',
    },
    actions: [
      'Curated 10+ off-season experiences',
      'Added an 8-drink specialty-coffee menu',
      'Got 90%+ of tour operators to adopt it',
      'Planned 5 terrace rooms as a range extension',
    ],
  },
  pricing: {
    label: 'Pricing',
    title: 'Pricing',
    crumb: 'Price ladder',
    zone: 'rooms',
    cm: 'Price ladder: good-better-best tiers, seasonal pricing, bundles.',
    hotel: 'Room-only → meal plan → festive package, priced by season.',
    kpis: [
      k('ADR', '₹7,452', '₹6,986', '▲ 6.7%'),
      k('Rate tiers', '2', '1 flat rate', 'summer + winter'),
      k('Off-season occupancy', '+20%', 'flat-rate year', '▲ 20%'),
      k('Top of ladder', '₹16,000', 'flat-rate year', 'festive package'),
    ],
    health: {
      title: 'Ladder coverage',
      value: '3 rungs',
      pct: 100,
      legend: [
        { c: N, t: 'Room only (CPAI)', v: '₹7–9K' },
        { c: GL, t: 'Meal plan (MAPAI)', v: '₹10–13K' },
        { c: G, t: 'Festive package', v: '₹12–16K' },
      ],
    },
    donut: {
      title: 'ADR uplift',
      center: '+₹466',
      sub: 'per room-night',
      segs: [
        { c: N, t: 'Old flat ADR', v: '₹6,986', p: 93.7 },
        { c: G, t: 'Uplift', v: '₹466', p: 6.3 },
      ],
    },
    trend: {
      title: 'Room-only ladder (CPAI)',
      value: '₹9,000',
      delta: 'winter tier',
      bars: [
        { t: 'Summer', v: '₹7,000', h: 56, c: GL },
        { t: 'Winter', v: '₹9,000', h: 72, c: G },
        { t: 'Festive pkg', v: '₹12,000', h: 96, c: I },
      ],
    },
    table: {
      title: 'Price ladder (2026–27 general tariff)',
      cols: ['Tier', 'Summer', 'Winter'],
      rows: [
        ['Room only (CPAI)', '₹7,000', '₹9,000'],
        ['Meal plan (MAPAI)', '₹10,000', '₹13,000'],
        ['Diwali / NYE package', '₹12,000', '₹16,000'],
      ],
    },
    mid: {
      title: 'Price realisation',
      big: '+6.7%',
      sub: 'ADR: ₹6,986 → ₹7,452',
      pct: 67,
      oppTitle: 'Bundles',
      oppNum: '10+',
      oppSub: 'experiences paired with off-season stays',
    },
    actions: [
      'Mapped demand into two clear seasons',
      'Priced summer and winter rate tiers',
      'Built meal-plan and festive-package rungs',
      'Paired the off-season with experiences',
    ],
  },
  inventory: {
    label: 'Inventory',
    title: 'Inventory',
    crumb: 'Perishables & working capital',
    zone: 'kitchen',
    cm: 'Inventory health: shrink, stock cover, working capital, replenishment.',
    hotel: 'Room-nights expire daily; F&B stock leaks; receivables tie up cash.',
    kpis: [
      k('Food-cost leakage', '−15%', 'baseline', '▼ shrink', true),
      k('Saved per year', '₹2L', 'baseline', 'from F&B controls'),
      k('Receivables cycle', '3 mo', '5 mo', '▼ 5 → 3 months', true),
      k('Weekly reporting time', '−87.5%', 'manual', '▼ AI dashboard', true),
    ],
    health: {
      title: 'Cash cycle improvement',
      value: '−40%',
      pct: 40,
      legend: [
        { c: N, t: 'Before', v: '5 months' },
        { c: G, t: 'After', v: '3 months' },
        { c: L, t: 'Tool', v: 'credit-priority dashboard' },
      ],
    },
    donut: {
      title: 'Reporting time saved',
      center: '87.5%',
      sub: 'of weekly hours',
      segs: [
        { c: G, t: 'Saved', v: '87.5%', p: 87.5 },
        { c: N, t: 'Remaining', v: 'the rest', p: 12.5 },
      ],
    },
    trend: {
      title: 'Receivables cycle',
      value: '3 mo',
      delta: '▼ 40%',
      bars: [
        { t: 'Before', v: '5 mo', h: 90, c: N },
        { t: 'After', v: '3 mo', h: 54, c: G },
      ],
    },
    table: {
      title: 'Inventory & control tools',
      cols: ['Tool', 'Covers', 'Result'],
      rows: [
        ['AI KPI dashboard', 'ADR, OCC, F&B, REV, NPS', '−87.5% time'],
        ['Credit-priority dashboard', 'Open receivables', '5 → 3 mo'],
        ['F&B cost controls', 'Manvaar + Café', '−15% leakage'],
      ],
    },
    mid: {
      title: 'Shrink control',
      big: '−15%',
      sub: 'food-cost leakage across 2 outlets',
      pct: 15,
      oppTitle: 'Savings',
      oppNum: '₹2L',
      oppSub: 'a year',
    },
    actions: [
      'Pulled 8+ scattered KPIs into one AI view',
      'Re-ranked receivables so we chased the right invoice',
      'Tightened F&B costing at Manvaar and Café Italiano',
      'Tracked room-nights as perishable stock',
    ],
  },
  promotions: {
    label: 'Promotions',
    title: 'Promotions',
    crumb: 'Trade & channel',
    zone: 'in',
    cm: 'Trade marketing: channel partners, joint promotions, influencer reach.',
    hotel: 'OTAs ate the margin, so I built a partner channel and creator stays.',
    kpis: [
      k('Trade partners signed', '20+', 'OTA-led', 'operators + referrals'),
      k('Bookings via partners', '43%', 'OTA-led', '▲ channel shift'),
      k('Creator-stay reach', '112K', 'baseline', 'influencer'),
      k('Ratings', '4.8 · 4.9', 'baseline', 'Google · TripAdvisor'),
    ],
    health: {
      title: 'Partner share of bookings',
      value: '43%',
      pct: 43,
      legend: [
        { c: G, t: 'Partners', v: '43%' },
        { c: N, t: 'OTAs + direct', v: '57%' },
        { c: Y, t: 'Operators on coffee', v: '90%+' },
      ],
    },
    donut: channelMix,
    trend: {
      title: 'Reputation by channel',
      value: '4.9★',
      delta: 'TripAdvisor',
      bars: [
        { t: 'Google', v: '4.8', h: 84, c: GL },
        { t: 'TripAdvisor', v: '4.9', h: 86, c: G },
      ],
      note: "Travellers' Choice twice; top 10% globally.",
    },
    table: {
      title: 'Channel plan',
      cols: ['Channel', 'Type', 'Result'],
      rows: [
        ['Tour operators & referrals', 'Trade', '43% of bookings'],
        ['Creator stays', 'Influencer', '112K reach'],
        ['Coffee via operators', 'Trade adoption', '90%+'],
      ],
    },
    mid: {
      title: 'Channel shift',
      big: '43%',
      sub: 'of bookings now via partners, not OTAs',
      pct: 43,
      oppTitle: 'Partners',
      oppNum: '20+',
      oppSub: 'signed',
    },
    actions: [
      'Spotted OTA commission eating the margin',
      'Signed 20+ tour-operator & referral partners',
      'Hosted creator stays (112K reach)',
      'Kept ratings at 4.8 Google / 4.9 TripAdvisor',
    ],
  },
  growth: {
    label: 'Growth',
    title: 'Growth',
    crumb: 'Levers & outcomes',
    zone: 'cafe',
    cm: 'Category growth: price, mix, penetration and basket size.',
    hotel: 'Three levers moved the P&L: price tiers, partners and a premium add-on.',
    kpis: [
      k('Basket size (AOV)', '+30%', 'baseline', '▲ coffee'),
      k('ADR', '+6.7%', 'baseline', '▲ pricing'),
      k('Off-season occupancy', '+20%', 'flat-rate year', '▲ experiences'),
      k('Repeat HNI / CXO', '90%', 'baseline', 'retention'),
    ],
    health: {
      title: 'Recognition',
      value: 'Top 10%',
      pct: 90,
      legend: [
        { c: G, t: "TripAdvisor Travellers' Choice", v: '×2' },
        { c: GL, t: 'Globally', v: 'top 10%' },
        { c: Y, t: 'Repeat HNI/CXO', v: '90%' },
      ],
    },
    donut: {
      title: 'Repeat guests (HNI / CXO)',
      center: '90%',
      sub: 'come back',
      segs: [
        { c: G, t: 'Repeat', v: '90%', p: 90 },
        { c: N, t: 'One-time', v: '10%', p: 10 },
      ],
    },
    trend: {
      title: 'Uplift by lever',
      value: '+30%',
      delta: 'biggest: AOV',
      bars: [
        { t: 'ADR', v: '+6.7%', h: 21, c: GL },
        { t: 'Off-season occ.', v: '+20%', h: 62, c: G },
        { t: 'AOV', v: '+30%', h: 92, c: I },
      ],
    },
    table: {
      title: 'Growth levers',
      cols: ['Lever', 'Move', 'Result'],
      rows: [
        ['Price', '2 seasonal tiers', 'ADR +6.7%'],
        ['Mix', 'Specialty coffee', 'AOV +30%'],
        ['Penetration', 'Off-season experiences', 'Occ. +20%'],
      ],
    },
    mid: {
      title: 'Category size',
      big: '₹1.2 Cr',
      sub: 'annual revenue under my office',
      pct: 100,
      oppTitle: 'Team',
      oppNum: '35',
      oppSub: 'people led',
    },
    actions: [
      'Grew ADR with seasonal tiers',
      'Grew basket size with a premium coffee line',
      'Filled the off-season with experiences',
      'Kept 90% of HNI/CXO guests coming back',
    ],
  },
};
export const tabIds = Object.keys(tabs) as TabId[];

/** x / y / h / foot place the zone on the 720×460 store floor. */
export type Zone = {
  tab: TabId;
  x: number;
  y: number;
  h: number;
  foot: [number, number, number, number];
  c: string;
  ring: string;
  role: string;
  name: string;
  val: string;
  delta: string;
  lever: string;
  what: string;
  res: string;
};
export const zones: Record<ZoneId, Zone> = {
  rooms: {
    tab: 'pricing',
    x: 195,
    y: 75,
    h: 150,
    foot: [54, 54, 282, 46],
    c: '#5B4FB8',
    ring: '#8A7FD6',
    role: 'AISLE A1 · CORE RANGE',
    name: 'Rooms ×20 (+5 coming)',
    val: 'ADR ₹7,452',
    delta: '▲ 6.7%',
    lever: 'Pricing',
    what: 'Two seasonal rate tiers',
    res: 'ADR +6.7%',
  },
  exp: {
    tab: 'assortment',
    x: 195,
    y: 205,
    h: 126,
    foot: [54, 184, 282, 46],
    c: '#1E7A48',
    ring: '#6FCF97',
    role: 'AISLE A2 · SEASONAL',
    name: 'Experiences ×10+',
    val: 'Off-season occ.',
    delta: '▲ 20%',
    lever: 'Assortment',
    what: 'Curated off-season range',
    res: 'Occupancy +20%',
  },
  cafe: {
    tab: 'growth',
    x: 426,
    y: 158,
    h: 96,
    foot: [374, 106, 104, 104],
    c: '#A85A0E',
    ring: '#F2A33A',
    role: 'ENDCAP · NEW LAUNCH',
    name: 'Specialty coffee ×8',
    val: 'AOV',
    delta: '▲ 30%',
    lever: 'Growth',
    what: 'Premium add-on, only one in Ranakpur',
    res: 'AOV +30%',
  },
  kitchen: {
    tab: 'inventory',
    x: 610,
    y: 62,
    h: 170,
    foot: [514, 34, 198, 56],
    c: '#7E5A12',
    ring: '#C9A26B',
    role: 'BACK OF HOUSE · STOCK',
    name: 'F&B stockroom',
    val: 'Leakage',
    delta: '▼ 15%',
    lever: 'Inventory',
    what: 'F&B costing at 2 outlets',
    res: '₹2L saved a year',
  },
  out: {
    tab: 'category',
    x: 610,
    y: 322,
    h: 96,
    foot: [514, 294, 192, 56],
    c: '#B23569',
    ring: '#F28DB2',
    role: 'CHECKOUT · SHOPPER VOICE',
    name: 'Reviews & repeat',
    val: '4.9★',
    delta: '90% repeat',
    lever: 'Category',
    what: 'Guest experience across the stay',
    res: 'Top 10% globally',
  },
  in: {
    tab: 'promotions',
    x: 106,
    y: 402,
    h: 64,
    foot: [4, 348, 204, 108],
    c: '#2468AB',
    ring: '#5AA9E6',
    role: 'TRADE DOCK · CHANNEL',
    name: 'Partners ×20+',
    val: '43%',
    delta: 'of bookings',
    lever: 'Promotions',
    what: 'Tour-operator & referral deals',
    res: '43% of bookings',
  },
};
export const zoneIds = Object.keys(zones) as ZoneId[];

export const wholeStore = {
  c: '#5B4FB8',
  role: 'WHOLE STORE · 6 ZONES',
  name: 'The hotel as one category',
  lever: 'Category P&L',
  what: '20 rooms, 2 restaurants, 35 people',
  res: '₹1.2 Cr a year',
};

export const store = {
  label: 'CATEGORY STORE · STYLISED MODEL · CLICK AN AISLE',
  heatNote: 'Heatmap = illustrative footfall, not tracked data.',
  sign: ['THE TRISHALA VILAS', 'CATEGORY STORE'],
  strip1: 'ROOM ONLY ₹7,000 SUMMER · ₹9,000 WINTER',
  strip2: 'SEASONAL RANGE · 10+ EXPERIENCES',
  experiences: ['SAFARI', 'TEMPLE', 'GURU', 'POOLSIDE', 'DAM', 'TRIBAL'],
  coffees: ['ESP', 'CAP', 'AME', 'LAT', 'ICE', 'VAN', 'IAM', 'AFF'],
  alt: 'Stylised isometric model of the hotel drawn as a retail store: two aisles, a coffee endcap, a stockroom, a checkout and a trade dock.',
};
