import type { CSSProperties } from 'react';

/** A headline line whose words slide together and come into focus as it enters the screen. */
export function Words({
  children,
  className = '',
  start = 0,
}: {
  children: string;
  className?: string;
  start?: number;
}) {
  return (
    <span className={`words block ${className}`} data-see="">
      {children.split(' ').map((w, i) => (
        <span key={i}>
          {i > 0 && ' '}
          <span className="word" style={{ '--i': i + start } as CSSProperties}>
            {w}
          </span>
        </span>
      ))}
    </span>
  );
}
