import type { SoundPresetId } from '../types/catalog';

let audioCtx: AudioContext | null = null;
let noiseBuf: AudioBuffer | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuf && noiseBuf.sampleRate === ctx.sampleRate) return noiseBuf;
  const len = Math.floor(ctx.sampleRate * 0.4);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuf = buf;
  return buf;
}

export interface PlaySoundOptions {
  volume?: number;
  variant?: 'on' | 'off' | 'slop' | 'crafted';
  pitchJitter?: boolean;
}

export function playUiSound(preset: SoundPresetId, opts: PlaySoundOptions = {}): void {
  const ctx = getCtx();
  if (!ctx) return;

  const vol = Math.min(1, Math.max(0, opts.volume ?? 0.55));
  if (vol <= 0.001) return;

  const jitter = opts.pitchJitter ? 1 + (Math.random() * 0.08 - 0.04) : 1;
  const now = ctx.currentTime;

  try {
    const master = ctx.createGain();
    master.gain.setValueAtTime(vol, now);
    master.connect(ctx.destination);

    switch (preset) {
      case 'micro-click': {
        // Short bandpass noise burst + crisp sine impulse (18ms)
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(2400 * jitter, now);
        filter.Q.setValueAtTime(2.6, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.32, now + 0.0015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
        src.connect(filter);
        filter.connect(g);
        g.connect(master);
        src.start(now);
        src.stop(now + 0.025);
        break;
      }

      case 'soft-toggle-pop': {
        const isOff = opts.variant === 'off';
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const startF = (isOff ? 430 : 320) * jitter;
        const endF = (isOff ? 220 : 620) * jitter;
        osc.frequency.setValueAtTime(startF, now);
        osc.frequency.exponentialRampToValueAtTime(endF, now + 0.048);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.24, now + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.07);
        break;
      }

      case 'detent-dial-tick': {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1180 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(520 * jitter, now + 0.014);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.18, now + 0.001);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.022);
        break;
      }

      case 'mechanical-key-thock': {
        // Low body thud + muted top-out transient
        const osc = ctx.createOscillator();
        const g1 = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(88 * jitter, now + 0.038);
        g1.gain.setValueAtTime(0.0001, now);
        g1.gain.linearRampToValueAtTime(0.35, now + 0.002);
        g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.042);
        osc.connect(g1);
        g1.connect(master);
        osc.start(now);
        osc.stop(now + 0.05);

        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const lp = ctx.createBiquadFilter();
        lp.type = 'bandpass';
        lp.frequency.setValueAtTime(1350 * jitter, now);
        lp.Q.setValueAtTime(1.4, now);
        const g2 = ctx.createGain();
        g2.gain.setValueAtTime(0.0001, now);
        g2.gain.linearRampToValueAtTime(0.22, now + 0.0015);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
        src.connect(lp);
        lp.connect(g2);
        g2.connect(master);
        src.start(now);
        src.stop(now + 0.02);
        break;
      }

      case 'checkbox-snap': {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(640 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(980 * jitter, now + 0.028);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.2, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.055);
        break;
      }

      case 'confirm-chime': {
        // Warm ascending perfect fifth (C5 -> G5)
        const notes = [523.25, 783.99];
        notes.forEach((freq, idx) => {
          const t = now + idx * 0.075;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.18, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
          osc.connect(g);
          g.connect(master);
          osc.start(t);
          osc.stop(t + 0.3);
        });
        break;
      }

      case 'soft-error-thud': {
        // Damped double low pulse (zero harsh buzzer)
        [0, 0.09].forEach((offset, idx) => {
          const t = now + offset;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(idx === 0 ? 190 : 152, t);
          osc.frequency.exponentialRampToValueAtTime(92, t + 0.07);
          const lp = ctx.createBiquadFilter();
          lp.type = 'lowpass';
          lp.frequency.setValueAtTime(420, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.28, t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
          osc.connect(lp);
          lp.connect(g);
          g.connect(master);
          osc.start(t);
          osc.stop(t + 0.095);
        });
        break;
      }

      case 'glass-notification-ping': {
        // Pure fundamental + subtle 2.76x harmonic shimmer
        [1046.5, 2888].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.16 : 0.045, now + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 0.42 : 0.18));
          osc.connect(g);
          g.connect(master);
          osc.start(now);
          osc.stop(now + 0.45);
        });
        break;
      }

      case 'upload-complete-bloom': {
        // Soft triad arpeggio bloom (F5, A5, C6)
        [698.46, 880, 1046.5].forEach((freq, idx) => {
          const t = now + idx * 0.055;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.linearRampToValueAtTime(0.12, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
          osc.connect(g);
          g.connect(master);
          osc.start(t);
          osc.stop(t + 0.38);
        });
        break;
      }

      case 'pull-refresh-pop': {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.22, now + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.095);
        break;
      }

      case 'swipe-archive-whoosh': {
        const src = ctx.createBufferSource();
        src.buffer = getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1600, now);
        filter.frequency.exponentialRampToValueAtTime(340, now + 0.16);
        filter.Q.setValueAtTime(1.1, now);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.24, now + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
        src.connect(filter);
        filter.connect(g);
        g.connect(master);
        src.start(now);
        src.stop(now + 0.19);
        break;
      }

      case 'hold-confirm-tension': {
        // Gentle rising tone followed by soft commit snap
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.28);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.11, now + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.29);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.31);

        const snap = ctx.createOscillator();
        const sg = ctx.createGain();
        snap.type = 'sine';
        snap.frequency.setValueAtTime(784, now + 0.28);
        sg.gain.setValueAtTime(0.0001, now + 0.28);
        sg.gain.linearRampToValueAtTime(0.2, now + 0.285);
        sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.39);
        snap.connect(sg);
        sg.connect(master);
        snap.start(now + 0.28);
        snap.stop(now + 0.41);
        break;
      }

      case 'slop-harsh-buzzer': {
        if (opts.variant === 'crafted') {
          playUiSound('soft-error-thud', { volume: vol });
          return;
        }
        // Intentionally harsh sawtooth buzzer demonstrating what to avoid
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(295, now);
        g.gain.setValueAtTime(0.11, now);
        g.gain.setValueAtTime(0.11, now + 0.24);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.26);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + 0.27);
        break;
      }

      case 'slop-hover-spam-audio': {
        if (opts.variant === 'crafted') {
          playUiSound('micro-click', { volume: vol * 0.7, pitchJitter: true });
          return;
        }
        // Rapid repetitive flat beeps illustrating fatiguing hover-spam audio
        [0, 0.08, 0.16, 0.24].forEach((offset) => {
          const t = now + offset;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(1400, t);
          g.gain.setValueAtTime(0.06, t);
          g.gain.linearRampToValueAtTime(0.0001, t + 0.045);
          osc.connect(g);
          g.connect(master);
          osc.start(t);
          osc.stop(t + 0.05);
        });
        break;
      }
    }
  } catch {
    // Gracefully ignore blocked/unsupported audio contexts
  }
}
