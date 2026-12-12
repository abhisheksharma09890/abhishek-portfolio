import type { HeaderCopy } from '@/components/ui';

export const header: HeaderCopy = {
  eyebrow: '07 · Stillness',
  line1: 'Before the boardroom,',
  line2: 'the temple.',
  blurb: 'Step inside a hall of carved marble pillars. Someone is already sitting, very still.',
  note: 'Scroll to walk in',
};

export const temple = {
  alt: 'Stylised illustration: a walk down an aisle of carved marble pillars and scalloped arches towards a priest in a saffron cloth, meditating beneath a carved dome.',
  label: 'STYLISED 3D MODEL',
  introTag: '1,444 PILLARS · 80 DOMES · NO TWO PILLARS ALIKE',
  intro: 'Inside a forest of marble, someone sits very still.',
  plaqueTag: "THAT'S ME · ABHISHEK SHARMA",
  plaque: '20th-generation priest',
  plaqueSub: 'Ranakpur Jain Temple · and I meditate every day',
  generations: 20,
  dotsAlt: 'Twenty generations of priests; the twentieth is me',
};

export const mind = {
  eyebrow: 'Calm under pressure',
  line1: 'Pressure fires every neuron.',
  line2: 'Meditation is my switch.',
  label: 'An illustration of a racing mind, not a brain scan.',
  switch: 'Meditate',
  meters: { chatter: 'MENTAL CHATTER', focus: 'FOCUS' },
  off: {
    title: 'Deadlines, guests, a P&L, a case deck. All at once.',
    text: 'Every neuron fires, every thought competes. Flip the switch to see what a daily practice does.',
    chatter: ['high', 92],
    focus: ['scattered', 24],
  },
  on: {
    title: 'Slow signals. One clear call.',
    text: 'This is what my daily practice does for me: the noise slows, I see the one decision that matters, and I make it calmly. It is how I stayed level through three case finals in two months and a hotel full of guests.',
    chatter: ['low', 18],
    focus: ['high', 90],
  },
} as const;

export const eq = {
  eyebrow: 'What the practice builds',
  line1: 'Five pillars of',
  line2: 'emotional intelligence.',
  pillars: [
    {
      title: 'Self-awareness',
      sub: 'A daily sitting',
      proof: '20th-generation priest, Ranakpur Jain Temple',
      c: '#8A7FD6',
      ink: '#5B4FB8',
    },
    {
      title: 'Self-regulation',
      sub: 'Calm under a clock',
      proof: "3 case finals in 2 months, Oct–Nov '26",
      c: '#5AA9E6',
      ink: '#22679F',
    },
    {
      title: 'Empathy',
      sub: 'Reading the guest',
      proof: '90% repeat bookings from HNI/CXO guests',
      c: '#F28DB2',
      ink: '#A8386A',
    },
    {
      title: 'Social skill',
      sub: 'Building the room',
      proof: '20+ partners, a 35-person team, Cultural Secretary (1/120)',
      c: '#6FCF97',
      ink: '#1E7A48',
    },
    {
      title: 'Motivation',
      sub: 'Keeping people',
      proof: 'Attrition cut to ~20% through mentorship',
      c: '#F2A33A',
      ink: '#9A520C',
    },
  ],
};

export const footer = {
  left: 'The stillness makes the leader',
  right: 'Scroll into the temple · flip the switch · hover a pillar',
};
