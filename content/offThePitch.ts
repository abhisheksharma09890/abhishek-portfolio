import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '06 · Off the pitch',
  line1: 'Captain on the pitch,',
  line2: 'before the boardroom.',
  blurb:
    'Football taught me the job before any MBA did: read the field, call the play, carry the team. The crowd is holding up the rest.',
  note: 'Scroll to take the shot',
};

export const scene = {
  alt: 'Illustration: a footballer in a SHARMA 10 jersey kicks the ball into the goal and the crowd raises seven banners.',
  club: 'FSI UDAIPUR',
  role: 'CAPTAIN · #10',
  goal: 'Goal!',
  hint: 'SCROLL TO TAKE THE SHOT ↓',
  replay: 'Replay the kick',
  jersey: 'SHARMA',
  number: '10',
};

export type Banner = {
  tag: string;
  title: string;
  text: string;
  bg: string;
  light?: boolean;
  fan: string;
  /** Position on the 1280 × 860 stage. */
  x: number;
  y: number;
  w: number;
  r: number;
};

export const banners: Banner[] = [
  {
    tag: 'SPORTS · FOOTBALL',
    title: 'Captain, district-level football',
    text: 'Led a 15+ player squad in inter-district tournaments',
    bg: 'linear-gradient(110deg,#5B4FB8,#7A4BC4 50%,#B5458C)',
    light: true,
    fan: '#121212',
    x: 380,
    y: 62,
    w: 520,
    r: -1,
  },
  {
    tag: 'FSI UDAIPUR · CAPTAIN',
    title: 'Goa Super Cup & Mumbai Inter Championship',
    text: 'Faced teams from the Gulf',
    bg: 'linear-gradient(120deg,#EE9430,#F7BC6B)',
    fan: '#3A3A40',
    x: 22,
    y: 296,
    w: 236,
    r: -3,
  },
  {
    tag: 'PODIUMS',
    title: '10+ finishes',
    text: 'Football, athletics, cross-country · fields of 20–40+',
    bg: 'linear-gradient(120deg,#58BF85,#97E3B6)',
    fan: '#5B4FB8',
    x: 36,
    y: 480,
    w: 220,
    r: 2,
  },
  {
    tag: 'THEATRE',
    title: '1st, Inter-House Nukkad Natak',
    text: 'Led the team against 4+ houses',
    bg: 'linear-gradient(120deg,#EC7FA6,#F8B3CC)',
    fan: '#C8457E',
    x: 18,
    y: 645,
    w: 236,
    r: -2,
  },
  {
    tag: 'SOCIAL SERVICE',
    title: "Recognised by Udaipur's District Collector",
    text: 'Cleanliness and healthcare-support drives',
    bg: 'linear-gradient(120deg,#5AA9E6,#A3D2F5)',
    fan: '#121212',
    x: 1020,
    y: 296,
    w: 240,
    r: 3,
  },
  {
    tag: 'OUTREACH',
    title: 'Letter of Appreciation',
    text: 'NGO content on mental-health awareness',
    bg: 'linear-gradient(120deg,#3F3399,#6A5EC4)',
    light: true,
    fan: '#3A3A40',
    x: 1030,
    y: 475,
    w: 226,
    r: -2,
  },
  {
    tag: 'BHARAT SCOUTS',
    title: 'Tritiya Sopan, Stage III',
    text: 'Leadership certification',
    bg: 'linear-gradient(120deg,#E0B83A,#F7E08C)',
    fan: '#5B4FB8',
    x: 1020,
    y: 645,
    w: 240,
    r: 2,
  },
];

export const stats = [
  { value: '15+', label: 'player squad I captained' },
  { value: '10+', label: 'podiums across 3 sports' },
  { value: '2', label: 'championships vs Gulf teams [CONFIRM: wording]' },
  { value: '1st', label: 'Inter-House Nukkad Natak' },
];
export const footer = {
  left: 'The captain makes the call',
  right: 'Scroll to kick · hover a banner · replay the shot',
};
