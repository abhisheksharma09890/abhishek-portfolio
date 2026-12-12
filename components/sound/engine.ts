import type { Cue } from './cue';

/**
 * Every sound is made live by the browser: no audio files, nothing to license or download.
 * Three beds (a warm pad, a stadium crowd, a low temple drone) fade with the section on screen,
 * and short cues mark the moments that matter.
 */
export function createSound() {
  const ctx = new AudioContext();
  const now = () => ctx.currentTime;
  const gain = (v: number, to: AudioNode | AudioParam) => {
    const g = ctx.createGain();
    g.gain.value = v;
    g.connect(to as AudioNode);
    return g;
  };
  const filter = (type: BiquadFilterType, freq: number, to: AudioNode, q = 0.7) => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    f.connect(to);
    return f;
  };
  const tone = (type: OscillatorType, freq: number, to: AudioNode, detune = 0) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.detune.value = detune;
    o.connect(to);
    return o;
  };

  const limit = ctx.createDynamicsCompressor();
  limit.connect(ctx.destination);
  const master = gain(0, limit);

  const hiss = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
  const raw = hiss.getChannelData(0);
  for (let i = 0; i < raw.length; i++) raw[i] = Math.random() * 2 - 1;
  const noise = (to: AudioNode, loop = false) => {
    const n = ctx.createBufferSource();
    n.buffer = hiss;
    n.loop = loop;
    n.connect(to);
    return n;
  };

  // A large stone room.
  const room = ctx.createConvolver();
  const tail = ctx.createBuffer(2, ctx.sampleRate * 3.2, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = tail.getChannelData(c);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  }
  room.buffer = tail;
  room.connect(gain(0.5, master));
  const wet = gain(1, master);
  wet.connect(room);

  const pad = gain(0, wet);
  const padTone = filter('lowpass', 620, pad);
  [146.83, 220, 293.66, 369.99, 440].forEach((f, i) => {
    const swell = gain(0.16, padTone);
    const lfo = tone('sine', 0.05 + i * 0.017, gain(0.1, swell.gain));
    lfo.start();
    tone('triangle', f, swell, i % 2 ? 5 : -5).start();
  });

  const crowd = gain(0, master);
  const roar = gain(0.8, crowd);
  tone('sine', 0.23, gain(0.22, roar.gain)).start();
  noise(filter('bandpass', 520, roar, 0.6), true).start();
  noise(filter('bandpass', 1250, gain(0.35, roar), 0.9), true).start(0, 2);

  const drone = gain(0, wet);
  const droneTone = filter('lowpass', 480, drone);
  [73.42, 110, 146.83, 147.5].forEach((f, i) => {
    const g = gain(0.22, droneTone);
    tone('sine', 0.07 + i * 0.03, gain(0.1, g.gain)).start();
    tone('sawtooth', f, g).start();
  });

  const bell = (f: number, level = 0.22, length = 5) =>
    [1, 2.01, 2.74, 4.1, 5.43].forEach((m, i) => {
      const g = gain(0, wet);
      const o = tone('sine', f * m, g);
      g.gain.setValueAtTime(0, now());
      g.gain.linearRampToValueAtTime(level / (i + 1.2), now() + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now() + length / (1 + i * 0.5));
      o.start();
      o.stop(now() + length);
    });
  const sweep = (from: number, to: number, length: number, level: number, q = 1.2) => {
    const g = gain(0, wet);
    const f = filter('bandpass', from, g, q);
    f.frequency.exponentialRampToValueAtTime(to, now() + length);
    g.gain.linearRampToValueAtTime(level, now() + length * 0.4);
    g.gain.linearRampToValueAtTime(0, now() + length);
    const n = noise(f);
    n.start(0, Math.random() * 2);
    n.stop(now() + length);
  };

  const cues: Record<Cue, () => void> = {
    kick() {
      const g = gain(0.9, master);
      const o = tone('sine', 170, g);
      o.frequency.exponentialRampToValueAtTime(48, now() + 0.14);
      g.gain.exponentialRampToValueAtTime(0.0001, now() + 0.26);
      o.start();
      o.stop(now() + 0.3);
      sweep(2400, 500, 0.08, 0.4);
    },
    goal: () => sweep(420, 900, 3.2, 0.75, 0.4),
    calm: () => bell(293.66, 0.2, 6),
    busy: () => sweep(300, 2200, 0.5, 0.16),
    chime() {
      bell(587.33, 0.12, 2.4);
      setTimeout(() => bell(440, 0.12, 2.8), 320);
    },
    flip: () => sweep(900, 2600, 0.16, 0.14),
    whoosh: () => sweep(180, 1100, 1.6, 0.16),
  };
  const last: Partial<Record<Cue, number>> = {};
  const onCue = (e: Event) => {
    const name = (e as CustomEvent<Cue>).detail;
    // Scrubbing back and forth must not machine-gun a cue.
    if (now() - (last[name] ?? -9) < 0.5) return;
    last[name] = now();
    cues[name]();
  };

  const beds = { pad, crowd, drone };
  const set = (b: keyof typeof beds, v: number) => beds[b].gain.setTargetAtTime(v, now(), 0.7);
  let place = '';
  const listen = () => {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
    const here = el?.closest<HTMLElement>('main > *');
    if (!here) return;
    const id = here.dataset.interlude ?? here.id;
    if (id === 'hush') {
      const p = Number(here.style.getPropertyValue('--p')) || 0;
      set('crowd', 0.3 * Math.max(0, 1 - p * 2.6));
      set('drone', 0.2 * Math.min(1, p * 2));
      set('pad', 0);
    } else if (id !== place) {
      set('crowd', id === 'off-the-pitch' ? 0.2 : 0);
      set('drone', id === 'stillness' ? 0.2 : 0);
      set('pad', id === 'off-the-pitch' ? 0.03 : id === 'stillness' ? 0.04 : 0.15);
      padTone.frequency.setTargetAtTime(here.dataset.interlude ? 1100 : 620, now(), 0.8);
      if (here.dataset.interlude) cues.whoosh();
      if (id === 'stillness' && place) bell(220, 0.16, 7);
    }
    place = id;
  };

  let timer = 0;
  const pause = () => (document.hidden ? ctx.suspend() : timer && ctx.resume());
  document.addEventListener('visibilitychange', pause);
  return {
    on() {
      void ctx.resume();
      master.gain.setTargetAtTime(0.85, now(), 0.4);
      addEventListener('cue', onCue);
      place = '';
      listen();
      timer = window.setInterval(listen, 250);
    },
    off() {
      master.gain.setTargetAtTime(0, now(), 0.12);
      removeEventListener('cue', onCue);
      clearInterval(timer);
      timer = 0;
      setTimeout(() => timer || ctx.suspend(), 700);
    },
  };
}
