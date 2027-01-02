import type { SoundEntry } from '../types/catalog';

export const SOUND_PRINCIPLES = [
  {
    title: 'Envelope & zero-pop ramps',
    detail: 'Always ramp gain from 0.0001 -> peak in 1–4ms and decay exponentially back to 0.0001. Instant gain cuts cause audible DC speaker clicks.',
  },
  {
    title: 'Respect silent mode & opt-out',
    detail: 'Check an explicit user Sound toggle before synthesizing audio, keep peak gain conservative (-18 to -12 dBFS), and respect device mute switches on iOS/Android.',
  },
  {
    title: 'Natural ±4% pitch jitter',
    detail: 'When a user scrubs dials, ticks lists, or presses keys quickly, randomize center frequency by ±4% so rapid feedback sounds organic instead of robotic.',
  },
  {
    title: 'Never audio-only feedback',
    detail: 'Always pair every UI sound with visual motion, state change, or ARIA status so muted rooms, deaf users, and screen-reader users lose zero meaning.',
  },
];

export const SOUND_LIBRARY: SoundEntry[] = [
  // --- Tactile Controls (5) ---
  {
    id: 'micro-click',
    title: 'Micro-click (keyboard / tap tick)',
    category: 'tactile-controls',
    preset: 'micro-click',
    summary: 'Ultra-short bandpass noise transient inspired by native iOS key taps and precision trackpad clicks.',
    whenToUse: 'Primary taps, segmented controls, toolbar toggles, and lightweight command confirmations.',
    timingSpec: '1.5ms attack · 18ms decay',
    frequencySpec: 'Bandpass 2.4 kHz · Q 2.6',
    hapticPairing: 'iOS: UIImpactFeedbackGenerator(.light) · Android: CLOCK_TICK',
    prompt: `Synthesize a crisp 18ms UI micro-click using Web Audio API (no MP3 assets):
- Filtered white-noise burst through a bandpass BiquadFilter at 2400 Hz (Q: 2.6) with ±4% pitch jitter.
- Envelope: linear ramp 0.0001 -> 0.32 in 1.5ms, exponential ramp back to 0.0001 by 18ms.
- Pair with light haptic feedback and respect a user sound mute toggle.`,
    dos: [
      'Keep total duration under 25ms so rapid clicking never blurs together.',
      'Apply subtle ±4% bandpass frequency variance across consecutive clicks.',
    ],
    donts: [
      'Do not play click ticks on mouse hover or passive scroll.',
      'Do not drop gain abruptly to 0 (always ramp exponentially).',
    ],
    codeSnippet: `const filter = ctx.createBiquadFilter();
filter.type = 'bandpass';
filter.frequency.value = 2400 * (1 + (Math.random() * 0.08 - 0.04));
filter.Q.value = 2.6;
gain.gain.setValueAtTime(0.0001, now);
gain.gain.linearRampToValueAtTime(0.32, now + 0.0015);
gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);`,
    tags: ['click', 'tick', 'tap', 'ios', 'keyboard', 'webaudio', 'haptic'],
  },
  {
    id: 'soft-toggle-pop',
    title: 'Soft toggle pop (ON vs OFF)',
    category: 'tactile-controls',
    preset: 'soft-toggle-pop',
    summary: 'Directional pitch bend that rises subtly for ON and drops gently for OFF so state is audible with eyes closed.',
    whenToUse: 'Switch controls, dark-mode toggles, bookmarking, and binary settings.',
    timingSpec: '3ms attack · 48ms pitch sweep',
    frequencySpec: 'ON 320→620 Hz · OFF 430→220 Hz',
    hapticPairing: 'iOS: UIImpactFeedbackGenerator(.soft) · Android: VIRTUAL_KEY',
    prompt: `Build a directional toggle sound with Web Audio API sine oscillator:
- ON state: sweep frequency 320 Hz -> 620 Hz over 48ms (exponential).
- OFF state: sweep frequency 430 Hz -> 220 Hz over 48ms (exponential).
- Envelope: 3ms attack to 0.24 gain, exponential decay to 0.0001 at 60ms.
- Pair with visual thumb motion and an explicit sound mute preference.`,
    dos: [
      'Distinguish ON (rising) from OFF (falling) so binary state is intuitive.',
      'Keep gain gentle so toggling multiple settings stays pleasant.',
    ],
    donts: [
      'Do not use the exact same flat beep for both ON and OFF.',
      'Do not let decay exceed 90ms on crisp switch controls.',
    ],
    codeSnippet: `osc.type = 'sine';
osc.frequency.setValueAtTime(isOn ? 320 : 430, now);
osc.frequency.exponentialRampToValueAtTime(isOn ? 620 : 220, now + 0.048);`,
    tags: ['toggle', 'switch', 'pop', 'directional', 'sine', 'webaudio'],
  },
  {
    id: 'detent-dial-tick',
    title: 'Wheel / dial detent tick',
    category: 'tactile-controls',
    preset: 'detent-dial-tick',
    summary: 'Crisp low-energy triangle tick designed to repeat across scroll wheels, sliders, and scrubber steps.',
    whenToUse: 'Time pickers, color hue sliders, volume knobs, and stepped zoom controls.',
    timingSpec: '1ms attack · 16ms decay',
    frequencySpec: 'Triangle 1180→520 Hz (±4% jitter)',
    hapticPairing: 'iOS: UISelectionFeedbackGenerator · Android: SEGMENT_TICK',
    prompt: `Implement a rapid detent-wheel tick using Web Audio API:
- Triangle oscillator sweeping 1180 Hz -> 520 Hz over 14ms with ±4% pitch randomization per tick.
- Envelope: 1ms attack to 0.18 gain, exponential decay to 0.0001 at 16ms.
- Rate-limit ticks (~35ms minimum gap) during fast drags so audio never clips.`,
    dos: [
      'Rate-limit rapid slider drags so oscillators never pile up into buzzing.',
      'Always randomize pitch slightly across consecutive steps.',
    ],
    donts: [
      'Do not trigger loud ticks on every single pixel of pointermove.',
      'Do not use harsh square waves for continuous wheels.',
    ],
    codeSnippet: `const j = 1 + (Math.random() * 0.08 - 0.04);
osc.type = 'triangle';
osc.frequency.setValueAtTime(1180 * j, now);
osc.frequency.exponentialRampToValueAtTime(520 * j, now + 0.014);`,
    tags: ['wheel', 'dial', 'slider', 'detent', 'picker', 'tick', 'haptic'],
  },
  {
    id: 'mechanical-key-thock',
    title: 'Mechanical key thock',
    category: 'tactile-controls',
    preset: 'mechanical-key-thock',
    summary: 'Layered low-end body resonance plus muted bandpass transient recreating a damped tactile key switch.',
    whenToUse: 'Command palettes, custom calculators, PIN pads, and tactile creative tools.',
    timingSpec: '2ms attack · 42ms body + 14ms top',
    frequencySpec: 'Sine 210→88 Hz + 1.35 kHz noise',
    hapticPairing: 'iOS: UIImpactFeedbackGenerator(.rigid, intensity: 0.45)',
    prompt: `Synthesize a two-layer tactile key "thock" using Web Audio API:
- Layer 1 (body): sine oscillator 210 Hz -> 88 Hz over 38ms, 2ms attack to 0.35 gain, exponential decay to 0.0001 at 42ms.
- Layer 2 (transient): bandpass noise at 1350 Hz (Q: 1.4), 1.5ms attack to 0.22 gain, decay 14ms.
- Add ±4% pitch jitter and never enable by default on long prose typing.`,
    dos: [
      'Keep key sound opt-in for apps involving heavy text entry.',
      'Attenuate top-end hiss above 3 kHz for a warm, premium thock.',
    ],
    donts: [
      'Do not force typing clicks on every keystroke without a toggle.',
      'Do not boost harsh 5–8 kHz trebles that cause listener fatigue.',
    ],
    codeSnippet: `osc.frequency.setValueAtTime(210 * jitter, now);
osc.frequency.exponentialRampToValueAtTime(88 * jitter, now + 0.038);`,
    tags: ['keyboard', 'thock', 'key', 'pin', 'calculator', 'tactile'],
  },
  {
    id: 'checkbox-snap',
    title: 'Task checkbox snap',
    category: 'tactile-controls',
    preset: 'checkbox-snap',
    summary: 'Cheerful compact upward micro-chirp that makes completing a list item feel quietly rewarding.',
    whenToUse: 'To-do checklists, onboarding completion steps, and multi-select actions.',
    timingSpec: '2ms attack · 48ms decay',
    frequencySpec: 'Sine 640→980 Hz',
    hapticPairing: 'iOS: UINotificationFeedbackGenerator(.success) (light)',
    prompt: `Create a satisfying checkbox completion snap using Web Audio API:
- Sine oscillator sweeping 640 Hz -> 980 Hz over 28ms with ±4% pitch jitter.
- Envelope: 2ms attack to 0.2 gain, exponential decay to 0.0001 at 48ms.
- Pair with stroke-dashoffset checkmark animation and respect silent mode.`,
    dos: [
      'Reserve upward pitch strictly for checking items ON.',
      'Keep duration crisp (<60ms) so checking 5 tasks rapidly stays musical.',
    ],
    donts: [
      'Do not play long celebratory fanfares for ordinary task checkboxes.',
    ],
    codeSnippet: `osc.type = 'sine';
osc.frequency.setValueAtTime(640 * jitter, now);
osc.frequency.exponentialRampToValueAtTime(980 * jitter, now + 0.028);`,
    tags: ['checkbox', 'task', 'snap', 'completion', 'todo', 'micro'],
  },

  // --- State & Feedback (4) ---
  {
    id: 'confirm-chime',
    title: 'Confirmation fifth chime',
    category: 'state-feedback',
    preset: 'confirm-chime',
    summary: 'Warm ascending perfect fifth (C5 → G5) signaling trustworthy completion for high-stakes actions.',
    whenToUse: 'Payment confirmation, booking complete, document sent, or export finished.',
    timingSpec: '2 notes · 75ms stagger · 280ms tail',
    frequencySpec: 'Sine 523 Hz → 784 Hz',
    hapticPairing: 'iOS: UINotificationFeedbackGenerator(.success) · Android: CONFIRM',
    prompt: `Synthesize a warm two-note confirmation chime with Web Audio API:
- Note 1: sine 523.25 Hz (C5) at t=0, 8ms attack to 0.18 gain, exponential decay to 280ms.
- Note 2: sine 783.99 Hz (G5) at t=75ms, same envelope.
- Reserve strictly for meaningful user-initiated completions (payments, sends, saves).`,
    dos: [
      'Use clean musical intervals (perfect fifth or major third).',
      'Always pair with visible confirmation text and accessible status announcement.',
    ],
    donts: [
      'Do not play chimes on routine autosaves or tab clicks.',
    ],
    codeSnippet: `[523.25, 783.99].forEach((freq, i) => {
  const t = now + i * 0.075;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.linearRampToValueAtTime(0.18, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
});`,
    tags: ['chime', 'success', 'confirm', 'payment', 'fifth', 'feedback'],
  },
  {
    id: 'soft-error-thud',
    title: 'Damped error double-thud',
    category: 'state-feedback',
    preset: 'soft-error-thud',
    summary: 'Calm low-pass filtered double pulse that communicates failure politely instead of shaming the user with a harsh buzzer.',
    whenToUse: 'Invalid password, failed validation, blocked action, or offline submit error.',
    timingSpec: '2 pulses · 90ms gap · 85ms decay',
    frequencySpec: 'Lowpass 420 Hz · 190 / 152→92 Hz',
    hapticPairing: 'iOS: UINotificationFeedbackGenerator(.error) · Android: REJECT',
    prompt: `Replace harsh error buzzers with a damped double-thud in Web Audio API:
- Two triangle pulses at t=0 (190 -> 92 Hz) and t=90ms (152 -> 92 Hz).
- Filter through a 420 Hz lowpass BiquadFilter so edges feel soft and rounded.
- Envelope: 4ms attack to 0.28 gain, exponential decay to 0.0001 at 85ms.
- Pair with horizontal shake animation and clear inline error copy.`,
    dos: [
      'Lowpass-filter error tones below ~500 Hz so they feel firm, never jarring.',
      'Explain the exact fix visually alongside the sound.',
    ],
    donts: [
      'Do not play loud sawtooth buzzers in quiet offices or public spaces.',
    ],
    codeSnippet: `[190, 152].forEach((freq, i) => {
  const t = now + i * 0.09;
  const osc = ctx.createOscillator();
  const lp = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, t);
  osc.frequency.exponentialRampToValueAtTime(92, t + 0.07);
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(420, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.linearRampToValueAtTime(0.28, t + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
  osc.connect(lp).connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.095);
});`,
    tags: ['error', 'thud', 'warning', 'validation', 'password', 'damped'],
  },
  {
    id: 'glass-notification-ping',
    title: 'Glass notification ping',
    category: 'state-feedback',
    preset: 'glass-notification-ping',
    summary: 'Pure sine fundamental kissed with a quiet 2.76× bell overtone for serene ambient arrival cues.',
    whenToUse: 'Incoming chat message, live mention, background build complete, or timer chime.',
    timingSpec: '4ms attack · 420ms bell decay',
    frequencySpec: '1046 Hz + quiet 2888 Hz harmonic',
    hapticPairing: 'iOS: subtle single notification tap',
    prompt: `Synthesize a restrained glass notification ping using Web Audio API:
- Fundamental: sine 1046.5 Hz (C6), 4ms attack to 0.16 gain, decay 420ms.
- Overtone: sine 2888 Hz (2.76x bell ratio), 4ms attack to 0.045 gain, decay 180ms.
- Respect Do Not Disturb and rate-limit bursts to max 1 ping per 1.5s.`,
    dos: [
      'Rate-limit incoming notifications so rapid messages never machine-gun pings.',
      'Decay the higher harmonic faster than the fundamental for natural warmth.',
    ],
    donts: [
      'Do not play pings when the active message thread is already open in focus.',
    ],
    codeSnippet: `[1046.5, 2888].forEach((freq, i) => {
  osc.frequency.setValueAtTime(freq, now);
  g.gain.linearRampToValueAtTime(i === 0 ? 0.16 : 0.045, now + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 0.42 : 0.18));
});`,
    tags: ['ping', 'glass', 'notification', 'bell', 'chat', 'ambient'],
  },
  {
    id: 'upload-complete-bloom',
    title: 'Upload complete triad bloom',
    category: 'state-feedback',
    preset: 'upload-complete-bloom',
    summary: 'Soft staggered F-major triad with rounded 15ms attacks signaling multi-step background completion.',
    whenToUse: 'File uploads, AI generation done, deployment ready, or multi-step sync finished.',
    timingSpec: '3 notes · 55ms stagger · 360ms tail',
    frequencySpec: 'Sine F5 (698) · A5 (880) · C6 (1046)',
    hapticPairing: 'iOS: UINotificationFeedbackGenerator(.success)',
    prompt: `Synthesize a soft triad bloom in Web Audio API for background completions:
- Play F5 (698.46 Hz), A5 (880 Hz), C6 (1046.5 Hz) staggered by 55ms.
- Soften attack to 15ms (peak gain 0.12) and decay exponentially over 360ms.
- Respect silent mode and never interrupt active video/audio playback.`,
    dos: [
      'Keep peak gain lower (~0.12) since three overlapping notes sum together.',
      'Pair with a quiet toast offering quick View/Open action.',
    ],
    donts: [
      'Do not stack more than 3–4 voices or use piercing brassy waveforms.',
    ],
    codeSnippet: `[698.46, 880, 1046.5].forEach((f, i) => {
  const t = now + i * 0.055;
  g.gain.linearRampToValueAtTime(0.12, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
});`,
    tags: ['bloom', 'triad', 'upload', 'complete', 'success', 'deploy'],
  },

  // --- Gestures & Nav (3) ---
  {
    id: 'pull-refresh-pop',
    title: 'Pull-to-refresh release pop',
    category: 'gestures-navigation',
    preset: 'pull-refresh-pop',
    summary: 'Buoyant bubble-like upward pop firing the exact instant a pull gesture crosses its refresh threshold.',
    whenToUse: 'Mobile feed refresh, sync pull-down, and elastic snap threshold crossings.',
    timingSpec: '4ms attack · 85ms decay',
    frequencySpec: 'Sine 240→760 Hz exponential',
    hapticPairing: 'iOS: UIImpactFeedbackGenerator(.medium, intensity: 0.6)',
    prompt: `Create a threshold-crossing pull-to-refresh pop with Web Audio API:
- Sine oscillator sweeping 240 Hz -> 760 Hz over 60ms.
- Envelope: 4ms attack to 0.22 gain, exponential decay to 0.0001 at 85ms.
- Fire once per threshold crossing (reset latch only when pull drops below 70%).`,
    dos: [
      'Synchronize audio frame-accurately with the haptic tick and visual spinner morph.',
      'Latch trigger state so hovering at the threshold never double-fires.',
    ],
    donts: [
      'Do not repeat the pop on continuous overscroll bounce after release.',
    ],
    codeSnippet: `osc.type = 'sine';
osc.frequency.setValueAtTime(240, now);
osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);`,
    tags: ['pull', 'refresh', 'gesture', 'pop', 'mobile', 'threshold'],
  },
  {
    id: 'swipe-archive-whoosh',
    title: 'Swipe-to-archive soft whoosh',
    category: 'gestures-navigation',
    preset: 'swipe-archive-whoosh',
    summary: 'Airy descending filtered noise sweep mimicking a card sliding smoothly off-screen.',
    whenToUse: 'Swipe-to-archive rows, dismissing bottom sheets, clearing notifications, or card decks.',
    timingSpec: '25ms attack · 170ms sweep',
    frequencySpec: 'Bandpass noise 1600→340 Hz · Q 1.1',
    hapticPairing: 'iOS: UIImpactFeedbackGenerator(.light) at commit point',
    prompt: `Synthesize an airy swipe-dismiss whoosh using Web Audio API:
- White noise buffer through a bandpass BiquadFilter (Q: 1.1) sweeping 1600 Hz -> 340 Hz over 160ms.
- Envelope: 25ms smooth ramp to 0.24 gain, exponential decay to 0.0001 at 170ms.
- Pair with horizontal row collapse and an Undo toast.`,
    dos: [
      'Keep Q low (~1.1) so the sweep sounds like gentle air instead of a whistle.',
      'Always provide a visual Undo path alongside swipe removal.',
    ],
    donts: [
      'Do not use loud cinematic sci-fi swooshes inside productivity apps.',
    ],
    codeSnippet: `filter.type = 'bandpass';
filter.Q.setValueAtTime(1.1, now);
filter.frequency.setValueAtTime(1600, now);
filter.frequency.exponentialRampToValueAtTime(340, now + 0.16);`,
    tags: ['swipe', 'whoosh', 'archive', 'dismiss', 'sheet', 'gesture'],
  },
  {
    id: 'hold-confirm-tension',
    title: 'Hold-to-confirm tension + snap',
    category: 'gestures-navigation',
    preset: 'hold-confirm-tension',
    summary: 'Gradual ascending hum building anticipation while holding, capped by a crisp high commit snap.',
    whenToUse: 'Destructive delete confirms, emergency actions, publishing locks, and voice-note locks.',
    timingSpec: '280ms rise + 110ms commit snap',
    frequencySpec: '220→520 Hz rise · 784 Hz snap',
    hapticPairing: 'iOS: ramping Core Haptics transient -> rigid success click',
    prompt: `Build a hold-to-confirm audio cue using Web Audio API:
- Hold phase: gentle sine ramping 220 Hz -> 520 Hz with soft 0.11 gain (cancel cleanly on early pointerUp!).
- Commit phase: crisp 784 Hz sine snap (5ms attack to 0.2, 110ms decay) once progress hits 100%.
- Keep synchronized with a circular/fill progress indicator and keyboard hold support.`,
    dos: [
      'Fade out immediately over 20ms if the user releases before 100%.',
      'Make the commit snap brighter and slightly louder than the hold tone.',
    ],
    donts: [
      'Do not leave the rising oscillator playing if pointer leaves the button.',
    ],
    codeSnippet: `osc.frequency.setValueAtTime(220, now);
osc.frequency.exponentialRampToValueAtTime(520, now + 0.28);
snap.frequency.setValueAtTime(784, now + 0.28);`,
    tags: ['hold', 'confirm', 'tension', 'delete', 'destructive', 'progress'],
  },

  // --- Audio Anti-Patterns (2) ---
  {
    id: 'slop-harsh-buzzer',
    title: 'Harsh sawtooth error buzzer',
    category: 'sound-anti-patterns',
    preset: 'slop-harsh-buzzer',
    isAntiPattern: true,
    summary: 'Slop: piercing flat sawtooth buzzer that startles everyone nearby. Crafted: soft low-pass double thud.',
    whenToUse: 'Audit error feedback before shipping so mistakes feel calm and recoverable, never punitive.',
    timingSpec: 'Avoid: 260ms sawtooth · Use: 85ms lowpass',
    frequencySpec: 'Avoid: 295 Hz harsh · Use: <420 Hz warm',
    hapticPairing: 'Pair crafted error with gentle double-reject haptic tap.',
    prompt: `Avoid harsh raw sawtooth/square error buzzers in web and mobile apps. Replace them with a low-pass filtered (<450 Hz) damped triangle double-thud under 90ms per pulse, soft 4ms attacks, and helpful inline fix instructions.`,
    dos: [
      'Filter error waveforms generously and keep total duration brief.',
      'Convey urgency through clear text and restrained amber/red visuals, not volume.',
    ],
    donts: [
      'Never ship un-filtered sawtooth or square alert tones in consumer/SaaS apps.',
      'Never cut oscillator gain abruptly without a decay ramp.',
    ],
    codeSnippet: `// Avoid: osc.type = 'sawtooth'; g.gain.setValueAtTime(0.11, now);
// Crafted: triangle + lowpass(420Hz) + exponential decay`,
    tags: ['anti-pattern', 'slop', 'buzzer', 'error', 'sawtooth', 'audio'],
  },
  {
    id: 'slop-hover-spam-audio',
    title: 'Hover-spam UI beeps',
    category: 'sound-anti-patterns',
    preset: 'slop-hover-spam-audio',
    isAntiPattern: true,
    summary: 'Slop: firing high-pitched beeps across every mouse hover. Crafted: silence on hover, quiet jittered click on commit.',
    whenToUse: 'Prevent instant mute-tab reactions when building menus, cards, and interactive portfolios.',
    timingSpec: 'Avoid: repetitive 1400 Hz square bursts',
    frequencySpec: 'Avoid: flat un-jittered pitch spam',
    hapticPairing: 'Reserve haptics & audio strictly for deliberate commits, never hover.',
    prompt: `Never attach audio playback to pointerenter / hover events across repeating cards or menus. Trigger sound strictly on deliberate press/commit actions, add ±4% pitch jitter on repeatable clicks, rate-limit rapid fires, and expose a clear Mute toggle.`,
    dos: [
      'Default to silence on hover and passive scrolling.',
      'Always provide an accessible mute toggle for audio-enabled web apps.',
    ],
    donts: [
      'Never autoplay background audio or chime loops on initial page load.',
      'Never fire identical un-jittered square beeps during rapid navigation.',
    ],
    codeSnippet: `// Avoid: onPointerEnter={() => playBeep(1400)}
// Crafted: onClick={() => playMicroClick({ pitchJitter: true })}`,
    tags: ['anti-pattern', 'slop', 'hover', 'spam', 'beeps', 'mute'],
  },
];
