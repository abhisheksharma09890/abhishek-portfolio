export type Cue = 'kick' | 'goal' | 'calm' | 'busy' | 'chime' | 'flip' | 'whoosh';

/** Announces a moment. Nothing listens unless the visitor has turned sound on. */
export const cue = (name: Cue) => dispatchEvent(new CustomEvent('cue', { detail: name }));
