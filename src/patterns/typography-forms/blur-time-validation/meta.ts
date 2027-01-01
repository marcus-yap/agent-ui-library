import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'blur-time-validation',
  title: 'Blur-time form validation',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Waits to validate until the user leaves the field, then clears the error immediately as they fix it.',
  whenToUse: 'Email, URL, password, and structured input fields.',
  prompt: 'Validate inputs on blur (reward early, punish late): do not show red error messages while the user is still typing the first character, and clear errors on change once valid.',
  timingSpec: 'Validate on blur · Clear immediately on fix',
  interactionHint: 'Type email & click outside',
  dos: [
    'Keep validation messages short and actionable ("Enter a valid email").',
    'Always clear the error state the moment the input becomes valid.',
  ],
  donts: [
    'Do not scream "Invalid email" the instant a user types the letter "m".',
    'Do not clear the user text on submit failure.',
  ],
  codeSnippet: `const onBlur = () => { setTouched(true); setError(validate(value)); };
const onChange = (v: string) => { setValue(v); if (touched && error) setError(validate(v)); };`,
  tags: ['forms', 'validation', 'ux', 'errors'],
};
