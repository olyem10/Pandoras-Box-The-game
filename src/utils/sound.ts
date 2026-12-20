let audioCtx: AudioContext | null = null;
let muted = false;

function getCtx(): AudioContext | null {
  if (muted || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      audioCtx = new AudioContextCtor();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setSoundMuted(value: boolean) {
  muted = value;
}

export function isSoundMuted(): boolean {
  return muted;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.045, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(gainVal, ctx.currentTime + delay + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration + 0.02);
  } catch {
    // Ignore audio policy errors silently
  }
}

export const clinicalAudio = {
  click() {
    playTone(620, 0.06, 'sine', 0.03);
  },
  admit() {
    playTone(523.25, 0.14, 'sine', 0.04, 0);
    playTone(659.25, 0.18, 'sine', 0.04, 0.11);
  },
  labComplete() {
    playTone(784, 0.1, 'triangle', 0.035, 0);
    playTone(987.77, 0.14, 'triangle', 0.035, 0.09);
  },
  success() {
    playTone(523.25, 0.14, 'sine', 0.045, 0);
    playTone(659.25, 0.14, 'sine', 0.045, 0.1);
    playTone(783.99, 0.24, 'sine', 0.045, 0.2);
  },
  alert() {
    playTone(440, 0.12, 'sawtooth', 0.025, 0);
    playTone(349.23, 0.18, 'sawtooth', 0.025, 0.14);
  },
};
