import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '03 · The roles behind the work',
  line1: 'Four badges,',
  line2: 'one operator.',
  blurb: 'Engineer, researcher, hotel operator, MBA. Each role taught me a different way to read a number.',
  note: '04 roles, one thread',
};

export type Role = {
  id: 'srm' | 'isro' | 'trishala' | 'mu';
  num: string;
  tag: string;
  org: string;
  role: string;
  title: string;
  proof: [string, string][];
  /** Drawing: tile ground, hang position and swing on the 1440 artboard. */
  bg: string;
  x: number;
  y: number;
  string: number;
  tilt: number;
  swing: number;
};

export const roles: Role[] = [
  {
    id: 'srm',
    num: '01',
    tag: 'ROLE · 2019–23',
    org: 'SRM IST',
    role: 'B.Tech, Computer Science',
    title: 'Engineer · SRM IST · 2019–23',
    proof: [
      ['CGPA', '9.35'],
      ['Dehazing CNN', 'PSNR 28.19 dB'],
      ['NFT marketplace', '20+ test transactions'],
    ],
    bg: 'linear-gradient(150deg,#E6F0FB,#ECE8FF)',
    x: 175,
    y: 43,
    string: 96,
    tilt: -4,
    swing: 5.2,
  },
  {
    id: 'isro',
    num: '02',
    tag: 'ROLE · [ADD: year]',
    org: 'ISRO · IIRS',
    role: 'Research intern, satellite data',
    title: 'Researcher · ISRO (IIRS) · internship',
    proof: [
      ['Python GUI', '20 years of aerosol data'],
      ['Per-image lookup', '5 min → instant'],
      ['Stack', 'GDAL · NumPy · Pandas'],
    ],
    bg: 'linear-gradient(150deg,#E8D9FF,#FBD3E9)',
    x: 455,
    y: 60,
    string: 150,
    tilt: 3,
    swing: 6.1,
  },
  {
    id: 'trishala',
    num: '03',
    tag: "ROLE · OCT '23–MAR '26",
    org: 'The Trishala Vilas',
    role: "Director's Office, boutique hotel",
    title: 'Operator · The Trishala Vilas, Ranakpur',
    proof: [
      ['Partners', '43% of bookings'],
      ['Seasonal pricing', 'ADR +6.7%'],
      ['Specialty coffee', 'AOV +30%'],
    ],
    bg: 'linear-gradient(150deg,#F3EAD9,#FFF0DC)',
    x: 735,
    y: 55,
    string: 110,
    tilt: -2,
    swing: 5.6,
  },
  {
    id: 'mu',
    num: '04',
    tag: "ROLE · CLASS OF '27",
    org: "Masters' Union",
    role: 'PGP, Business & Technology Mgmt',
    title: "Strategist · Masters' Union · class of '27",
    proof: [
      ['Case finals', "3, Oct–Nov '26"],
      ['DineSight', 'live · 2 paying'],
      ['Mandir Connect', 'pre-seed'],
    ],
    bg: 'linear-gradient(150deg,#E3F3EA,#DDEBE6)',
    x: 1015,
    y: 28,
    string: 74,
    tilt: 4,
    swing: 4.8,
  },
];

export const ui = { view: 'VIEW ROLE', back: 'FLIP BACK', proof: 'SELECTED PROOF', qr: '[ADD: LinkedIn QR]' };
export const footer = { left: 'The roles make the operator', right: 'Hover to shimmer · click to flip' };
