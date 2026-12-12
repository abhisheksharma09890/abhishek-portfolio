/** Words for the three scroll scenes between sections. `show` is the stretch of scroll, 0 to 1, each line is up for. */
export type Line = { text: string; show: [number, number]; dark?: boolean };

export const signal = {
  alt: 'Illustration: a cloud of scattered dots lines up into a table, becomes a bar chart, then collapses into a single point.',
  label: 'Illustration · noise → signal',
  lines: [
    { text: 'It starts as noise.', show: [-1, 0.14] },
    { text: 'Clean it.', show: [0.2, 0.36] },
    { text: 'See it.', show: [0.43, 0.6] },
    { text: 'Make the call.', show: [0.66, 0.84] },
  ] as Line[],
};

export const orbit = {
  alt: 'Illustration: a dotted Earth fills with airborne particles while a counter runs to 20 years of aerosol data.',
  label: 'Illustration · not the real dataset',
  lines: [
    { text: 'Some of my data came from orbit.', show: [-1, 0.22] },
    { text: 'One lookup: 5 min → instant.', show: [0.46, 0.68] },
  ] as Line[],
  tag: 'ISRO · IIRS',
  years: 20,
  unit: 'years of aerosol data',
};

export const hush = {
  alt: 'Illustration: a packed stadium crowd drifts apart and settles into the carved rings of a temple dome.',
  label: 'Illustration',
  lines: [
    { text: 'All that noise.', show: [-1, 0.22] },
    { text: 'Then, quiet.', show: [0.38, 0.62], dark: true },
  ] as Line[],
};
