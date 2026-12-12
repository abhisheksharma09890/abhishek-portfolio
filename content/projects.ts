import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '05 · Projects',
  line1: 'Four builds,',
  line2: 'one gallery.',
  blurb:
    'Walk the room. Each piece is a thing I built, from a live SaaS to a research model to a blockchain marketplace.',
  note: '04 pieces on display',
};

export type View = 'story' | 'stack' | 'proof';
export const views: { id: View; label: string }[] = [
  { id: 'story', label: 'What it does' },
  { id: 'stack', label: 'Built with' },
  { id: 'proof', label: 'Proof' },
];

export type ProjectId = 'dinesight' | 'gman-dehazing' | 'paste-motion' | 'nft-marketplace';
export type Project = Record<View, string[]> & {
  id: ProjectId;
  title: string;
  date: string;
  tag: string;
  quote: string;
  role: string;
  where: string;
  bg: string;
  /** null renders a visible [ADD] placeholder in the detail view. */
  repo: string | null;
  live?: string | null;
};

export const projects: Project[] = [
  {
    id: 'dinesight',
    title: 'DineSight',
    date: "LIVE · NOV '26",
    tag: 'AI · SAAS',
    quote: 'Never leave a guest unanswered.',
    role: 'Founder · built end to end',
    where: 'Next.js · Supabase · Claude API',
    story: [
      'AI drafts replies to Google reviews',
      'Owner approves in one tap',
      'Insights layer is what they pay for',
    ],
    stack: ['Next.js', 'Supabase', 'Vercel', 'Claude API', 'Google Business Profile API'],
    proof: ['2 paying customers', '₹0 ad spend', 'Launched Nov 2026'],
    bg: 'linear-gradient(160deg,#FBE6EE,#F6D9F2 60%,#ECE8FF)',
    repo: null,
    live: 'https://www.dinesight.in',
  },
  {
    id: 'gman-dehazing',
    title: 'Image dehazing · GMAN',
    date: '2023',
    tag: 'RESEARCH · AI',
    quote: 'Clear the haze, keep the detail.',
    role: 'Research project · B.Tech',
    where: 'Python · CNN, residual learning',
    story: ['Model-agnostic CNN', 'Residual learning', 'Removes haze from photos'],
    stack: ['Python', 'CNN', 'Residual learning', '500+ test images'],
    proof: ['PSNR 28.19 dB', '+5% vs 5 benchmark models', '500+ images'],
    bg: '#DDE3E6',
    repo: null,
  },
  {
    id: 'paste-motion',
    title: 'Paste Motion',
    date: 'BUILDING',
    tag: 'WEB · LIBRARY',
    quote: 'See it move. Copy it. Ship it.',
    role: 'Founder · building',
    where: 'HTML · CSS · JS snippets',
    story: ['Animations you can copy-paste', 'Plain HTML, CSS and JS', 'No install'],
    stack: ['HTML', 'CSS', 'JavaScript'],
    proof: ['Status: building', '[ADD: launch date]'],
    bg: 'linear-gradient(160deg,#121212,#2A2440)',
    repo: null,
    live: 'https://www.pastemotion.dev',
  },
  {
    id: 'nft-marketplace',
    title: 'NFT marketplace',
    date: '2022',
    tag: 'WEB3 · ETHEREUM',
    quote: 'Mint, list and convert, on-chain.',
    role: 'Full-stack build',
    where: 'Solidity · Ethereum testnet',
    story: ['Full-stack marketplace', 'Solidity smart contracts', 'Minting and ETH conversion'],
    stack: ['Solidity', 'Ethereum testnet', 'ERC-20', 'Full-stack web'],
    proof: ['20+ test transactions', '12+ NFTs minted', 'Ethereum testnet'],
    bg: 'linear-gradient(160deg,#ECE8FF,#E6F0FB)',
    repo: null,
  },
];

export const address = 'abhisheksharma.tech/projects/';
export const placeholders = { repo: '[ADD: GitHub link]' };

export const stats = [
  { value: '2 paying', label: 'DineSight customers, ₹0 ad spend' },
  { value: '28.19 dB', label: 'GMAN PSNR, +5% vs 5 models' },
  { value: 'Building', label: 'Paste Motion, copy-paste animations' },
  { value: '20+ tx', label: 'NFT marketplace, Ethereum testnet' },
];
export const footer = {
  left: 'The work makes the gallery',
  right: 'Click a side piece or the arrows · switch views in the dock',
};
