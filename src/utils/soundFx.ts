let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

export function playTone(type: 'correct' | 'wrong' | 'complete'): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;

  const schedule = (freq: number, start: number, dur: number, vol = 0.08, wave: OscillatorType = 'sine') => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + start);
    gain.gain.setValueAtTime(0.001, now + start);
    gain.gain.exponentialRampToValueAtTime(vol, now + start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + dur + 0.02);
  };

  if (type === 'correct') {
    schedule(523.25, 0, 0.14, 0.07);
    schedule(659.25, 0.08, 0.18, 0.07);
  } else if (type === 'wrong') {
    schedule(260, 0, 0.18, 0.06, 'triangle');
    schedule(210, 0.1, 0.22, 0.05, 'triangle');
  } else {
    schedule(523.25, 0, 0.16, 0.08);
    schedule(659.25, 0.1, 0.16, 0.08);
    schedule(783.99, 0.2, 0.2, 0.08);
    schedule(1046.5, 0.3, 0.35, 0.09);
  }
}

export function playWheelTick(): void {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(760, now);
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.032);
  gain.gain.setValueAtTime(0.05, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.04);
}

