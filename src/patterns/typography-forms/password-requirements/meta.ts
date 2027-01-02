import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'password-requirements',
  title: 'Password field with live requirements',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Shows each password rule before typing starts, ticks it off as it is met, and lets people see what they typed.',
  whenToUse: 'Sign-up, password reset, and change-password forms.',
  prompt: 'Build a new-password field. List every requirement under the field from the start, in concrete words: "At least 12 characters", "Does not contain your name", "Not a common password". While the person types, tick each rule as it is met (check icon, green text, hidden text "Met:"). Keep rules that are not met neutral during typing. Turn them red with an × only after the field loses focus. Add a Show/Hide text button inside the field that changes the input type between password and text, keeps the focus and the caret, and has the name "Show password" or "Hide password". Show a three-step strength bar with a word beside it: Weak until every rule passes, Good at 12 characters, Strong at 16 or more. Use autocomplete="new-password", allow paste and password managers, accept at least 64 characters, and accept spaces. Link the rules with aria-describedby. Announce "2 of 3 requirements met" in a role="status" element 700ms after typing stops. Do not ask for the password twice.',
  timingSpec: '0ms rule check · 200ms bar color · 700ms announcement delay',
  interactionHint: 'Type a password, then press Show',
  dos: [
    'Check the password against a list of common and leaked passwords on the server.',
    'Say what to do in each rule, with a number where there is one.',
    'Keep the rules visible after they are met, so the layout does not move.',
  ],
  donts: [
    'Do not reveal a rule only after the form is rejected.',
    'Do not block paste or password managers.',
    'Do not force symbols and capitals. Length does more, and forced symbols lead to "Password1!".',
  ],
  codeSnippet: `import { useEffect, useId, useState } from 'react';

type Rule = { label: string; test: (value: string) => boolean };

export const passwordRules = (name: string, common: Set<string>): Rule[] => [
  { label: 'At least 12 characters', test: (v) => v.length >= 12 },
  { label: 'Does not contain your name', test: (v) => !name || !v.toLowerCase().includes(name.toLowerCase()) },
  { label: 'Not a common password', test: (v) => !common.has(v.toLowerCase()) },
];

export function NewPassword({ rules }: { rules: Rule[] }) {
  const id = useId();
  const [value, setValue] = useState('');
  const [shown, setShown] = useState(false);
  const [left, setLeft] = useState(false);
  const [message, setMessage] = useState('');
  const met = rules.map((rule) => value !== '' && rule.test(value));
  const count = met.filter(Boolean).length;
  const invalid = left && value !== '' && count < rules.length;

  // Announce one summary after a pause, not one per key.
  useEffect(() => {
    const timer = setTimeout(() => setMessage(value ? \`\${count} of \${rules.length} requirements met\` : ''), 700);
    return () => clearTimeout(timer);
  }, [value, count, rules.length]);

  return (
    <div className="new-password">
      <label htmlFor={id}>New password</label>
      <input id={id} name="new-password" type={shown ? 'text' : 'password'} autoComplete="new-password"
        autoCapitalize="none" spellCheck={false} value={value} aria-invalid={invalid} aria-describedby={\`\${id}-rules\`}
        onChange={(e) => setValue(e.target.value)} onBlur={() => setLeft(true)} />
      <button type="button" aria-label={shown ? 'Hide password' : 'Show password'}
        onMouseDown={(e) => e.preventDefault()} onClick={() => setShown(!shown)}>
        {shown ? 'Hide' : 'Show'}
      </button>
      <ul id={\`\${id}-rules\`}>
        {rules.map((rule, i) => (
          <li key={rule.label} data-state={met[i] ? 'met' : invalid ? 'failed' : 'open'}>
            <span className="sr-only">{met[i] ? 'Met: ' : 'Not met: '}</span>
            {rule.label}
          </li>
        ))}
      </ul>
      <span role="status" className="sr-only">{message}</span>
    </div>
  );
}`,
  tags: ['forms', 'password', 'validation', 'security', 'sign-up', 'auth'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard', 'mobile-app'],
  whyItWorks:
    'People get a password right the first time when they can see the rules and their own typing. A list that ticks itself off turns a rejection after submit into feedback during typing.',
  implementationGuide:
    'Web: check length and personal words in the browser, and check leaked passwords on the server. For a better strength estimate use zxcvbn-ts, loaded only on this screen. iOS: set .textContentType(.newPassword) and passwordRules. Android: set ContentType.NewPassword for autofill.',
  accessibilityNotes:
    'Do not rely on color: use a different icon and hidden "Met" or "Not met" text for each rule. Change the name of the Show button, and do not add aria-pressed as well, because "Hide password, pressed" is confusing. Allowing paste and password managers is also a WCAG 2.2 requirement (3.3.8 Accessible Authentication).',
  realWorldExamples: [],
};
