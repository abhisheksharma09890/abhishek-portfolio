'use client';
import { useRef, useState } from 'react';

/** Sound is off until asked for, and the code that makes it is only fetched then. */
export function SoundSwitch() {
  const [on, setOn] = useState(false);
  const want = useRef(false);
  const sound = useRef<ReturnType<typeof import('./engine').createSound> | null>(null);

  const toggle = async () => {
    want.current = !want.current;
    setOn(want.current);
    if (!want.current) return sound.current?.off();
    const { createSound } = await import('./engine');
    if (!want.current) return;
    sound.current ??= createSound();
    sound.current.on();
  };
  return (
    <button type="button" role="switch" aria-checked={on} className="sound" onClick={toggle}>
      <span className="sound-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="sound-word">Sound</span>
    </button>
  );
}
