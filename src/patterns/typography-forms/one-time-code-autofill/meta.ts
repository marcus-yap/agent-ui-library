import { MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'one-time-code-autofill',
  title: 'One-time code autofill',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'Six-digit OTP input supports full paste, auto-advance, backspace retreat, and SMS autofill attributes.',
  whenToUse: '2FA verification, magic-link codes, and phone number confirmation.',
  prompt: 'Build an accessible 6-digit OTP input with inputMode="numeric", autoComplete="one-time-code", full-code paste splitting, auto-advance, and clean backspace retreat.',
  timingSpec: '0ms key navigation',
  interactionHint: 'Type digits or click Paste 482910',
  dos: [
    'Allow pasting a full 6-digit code into ANY box.',
    'Use inputMode="numeric" so mobile opens the number pad.',
  ],
  donts: [
    'Do not block paste events on security verification fields.',
    'Do not use type="number" (it adds spinner arrows and strips leading zeros).',
  ],
  codeSnippet: `<input
  type="text"
  inputMode="numeric"
  autoComplete={i === 0 ? 'one-time-code' : 'off'}
  pattern="[0-9]*"
  maxLength={6}
  onPaste={(e) => {
    const pasted = e.clipboardData.getData('text').replace(/\\D/g, '').slice(0, 6);
    if (pasted.length > 1) { e.preventDefault(); setDigits(pasted.split('')); }
  }}
/>`,
  tags: ['forms', 'otp', 'autofill', 'mobile'],
  source: MURPHMAXXING_20_UI_TIPS_FOR_CLAUDE,
};
