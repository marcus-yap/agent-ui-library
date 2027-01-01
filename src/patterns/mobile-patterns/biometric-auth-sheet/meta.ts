import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'biometric-auth-sheet',
  title: 'Passkey / biometric sheet',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'An authentication prompt transitions smoothly from idle icon → pulse scan ring → green verified check.',
  whenToUse: 'Face ID / Touch ID / Passkey confirmations and high-trust checkout approvals.',
  prompt: 'Animate a biometric passkey confirmation sheet through 3 calm states: Ready, Scanning (concentric pulse ring), and Verified (solid emerald ring with drawn checkmark).',
  timingSpec: 'Pulse: 1s · Verified morph: 260ms ease-out',
  interactionHint: 'Click Verify',
  dos: [
    'Always display a visible fallback link (Use passcode / password).',
    'Finish immediately once WebAuthn resolves rather than adding fake wait time.',
  ],
  donts: [
    'Do not block auth with theatrical multi-second spinning animations.',
    'Do not shake aggressively on cancel; simply reset calmly.',
  ],
  codeSnippet: `type AuthState = 'idle' | 'scanning' | 'verified' | 'failed';
async function verifyPasskey() {
  setState('scanning');
  try {
    const cred = await navigator.credentials.get({ publicKey: options });
    setState(cred ? 'verified' : 'failed');
  } catch {
    setState('failed');
  }
}
<p role="status" aria-live="polite">
  {state === 'scanning' ? 'Waiting for passkey…' : state === 'verified' ? 'Verified' : ''}
</p>`,
  swiftUiSnippet: `import LocalAuthentication

func authenticate() async -> Bool {
  let ctx = LAContext()
  var error: NSError?
  guard ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &error) else { return false }
  return (try? await ctx.evaluatePolicy(
    .deviceOwnerAuthentication,
    localizedReason: "Confirm this action"
  )) ?? false
}`,
  tags: ['mobile', 'auth', 'passkey', 'biometric', 'ios'],
};
