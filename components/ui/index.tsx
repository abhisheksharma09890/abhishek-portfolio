import type { CSSProperties, ReactNode } from 'react';

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

export const delay = (s: number): Vars => ({ '--d': `${s}s` });

export function Eyebrow({ children, dot }: { children: ReactNode; dot?: string }) {
  return (
    <div className="eyebrow" style={dot ? ({ '--dot': dot } as Vars) : undefined}>
      {children}
    </div>
  );
}

export type HeaderCopy = {
  eyebrow: string;
  line1: string;
  line2: string;
  blurb: string;
  note: string;
};

/** Eyebrow and two-line headline on the left, short blurb with a green-dot note on the right. */
export function SectionHeader({
  copy,
  accent = 'text-lavender italic',
  dot,
}: {
  copy: HeaderCopy;
  accent?: string;
  dot?: string;
}) {
  return (
    <header className="wrap flex flex-col justify-between gap-6 md:flex-row md:items-start">
      <div>
        <Eyebrow dot={dot}>{copy.eyebrow}</Eyebrow>
        <h2 className="display mt-4">
          <span className="rise block">{copy.line1}</span>
          <span className={`rise block ${accent}`} style={delay(0.15)}>
            {copy.line2}
          </span>
        </h2>
      </div>
      <HeaderBlurb copy={copy} />
    </header>
  );
}

export function HeaderBlurb({ copy }: { copy: Pick<HeaderCopy, 'blurb' | 'note'> }) {
  return (
    <div className="rise max-w-[340px] shrink-0 md:pt-6 md:text-right" style={delay(0.3)}>
      <p className="text-[13.5px] text-muted">{copy.blurb}</p>
      <div className="eyebrow mt-3 inline-flex! text-muted-2!" style={{ '--dot': '#2E9E5B' } as Vars}>
        {copy.note}
      </div>
    </div>
  );
}

export function SectionFooter({ left, right }: { left: string; right: string }) {
  return (
    <div className="wrap mt-9 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[10.5px] tracking-[.14em] text-muted uppercase">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
}

/** Renders copy and turns any [ADD: …] / [CONFIRM: …] token into a visible placeholder. */
export function Copy({ children }: { children: string }) {
  return children.split(/(\[(?:ADD|CONFIRM)[^\]]*\])/g).map((t, i) =>
    /^\[(ADD|CONFIRM)/.test(t) ? (
      <span key={i} className="placeholder">
        {t}
      </span>
    ) : (
      t
    ),
  );
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="wrap mt-9 grid max-w-[1180px]! grid-cols-2 gap-y-7 md:grid-cols-4">
      {items.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col-reverse px-3 text-center ${i ? 'md:border-l md:border-hairline' : ''}`}
        >
          <dt className="mt-1 text-[13px] text-muted">
            <Copy>{s.label}</Copy>
          </dt>
          <dd className="font-serif text-[38px] leading-tight">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export const Sparkle = ({ size = 22, fill = '#F2A33A' }: { size?: number; fill?: string }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="animate-[twinkle_3s_ease-in-out_infinite]"
  >
    <path d="M12 2L13.8 10.2 22 12 13.8 13.8 12 22 10.2 13.8 2 12 10.2 10.2Z" fill={fill} />
  </svg>
);

/** Rotating circular text with a glyph in the middle. */
export function SpinBadge({
  id,
  text,
  size = 116,
  color = '#5B4FB8',
  spacing = 2.6,
  children,
}: {
  id: string;
  text: string;
  size?: number;
  color?: string;
  spacing?: number;
  children: ReactNode;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative grid place-items-center rounded-full"
      style={{ width: size, height: size }}
    >
      <svg
        className="absolute inset-0 animate-[spin_22s_linear_infinite]"
        width={size}
        height={size}
        viewBox="0 0 116 116"
      >
        <defs>
          <path id={id} d="M58,58 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
        </defs>
        <text fontSize="9.6" letterSpacing={spacing} fill={color} style={{ fontFamily: 'var(--font-mono)' }}>
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}
