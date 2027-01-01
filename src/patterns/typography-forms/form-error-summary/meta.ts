import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'form-error-summary',
  title: 'Form error summary',
  category: 'typography-forms',
  renderMode: 'css',
  origin: 'curated',
  summary: 'After a failed submit, a summary at the top lists every problem. Each line jumps to the field and focuses it.',
  whenToUse: 'Forms with more than two or three fields, long forms, and any form where an invalid field can be off screen.',
  prompt: 'Add an error summary to this form. On submit, validate every field (use noValidate on the form). If any field is invalid, show a box above the first field with the heading "Fix 2 fields to continue" and one link for each problem, in field order. Use the same words in the link and beside the field, and say how to fix the problem: "Enter a number from 1 to 8", not "Invalid value". Move focus to the heading (tabindex="-1"). Each link focuses its input and brings the label into view with scroll-margin. Beside each invalid field show the message, set aria-invalid="true", and connect the two with aria-describedby. Clear the message beside a field as soon as the value is valid. Keep the line in the summary but mark it "Email: fixed", so the form does not jump while the person types. Keep everything the person entered. Do not disable the submit button.',
  timingSpec: '0ms on submit · focus moves in the next frame',
  interactionHint: 'Submit, then follow an error link',
  dos: [
    'Move focus to the summary, so keyboard and screen reader users know that the submit failed.',
    'Use the same text in the summary and beside the field.',
    'List the errors in the same order as the fields.',
  ],
  donts: [
    'Do not only turn borders red. The invalid field can be off screen.',
    'Do not disable the submit button. It does not say what is missing.',
    'Do not clear any field after an error.',
  ],
  codeSnippet: `import { useEffect, useRef, useState, type FormEvent } from 'react';

type Field = { name: string; label: string; type?: string; autoComplete?: string; validate: (value: string) => string };

export function ValidatedForm({ fields, onValid }: { fields: Field[]; onValid: (data: FormData) => void }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempt, setAttempt] = useState(0);
  const summary = useRef<HTMLHeadingElement>(null);
  const invalid = fields.filter((field) => errors[field.name]);

  // Runs after each failed submit, when the summary is on the page.
  useEffect(() => { if (attempt > 0) summary.current?.focus(); }, [attempt]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = Object.fromEntries(fields.map((f) => [f.name, f.validate(String(data.get(f.name) ?? ''))]));
    setErrors(found);
    if (Object.values(found).some(Boolean)) setAttempt((n) => n + 1);
    else onValid(data);
  };

  return (
    <form noValidate onSubmit={submit}>
      {invalid.length > 0 && (
        <section aria-labelledby="error-summary" className="error-summary">
          <h2 id="error-summary" ref={summary} tabIndex={-1}>
            Fix {invalid.length} {invalid.length === 1 ? 'field' : 'fields'} to continue
          </h2>
          <ul>
            {invalid.map((f) => (
              <li key={f.name}>
                <a href={\`#\${f.name}\`} onClick={(e) => { e.preventDefault(); document.getElementById(f.name)?.focus(); }}>
                  {errors[f.name]}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name}>{f.label}</label>
          <input id={f.name} name={f.name} type={f.type ?? 'text'} autoComplete={f.autoComplete}
            aria-invalid={Boolean(errors[f.name])} aria-describedby={errors[f.name] ? \`\${f.name}-error\` : undefined} />
          {errors[f.name] && <p id={\`\${f.name}-error\`}>{errors[f.name]}</p>}
        </div>
      ))}
      <button type="submit">Send</button>
    </form>
  );
}
/* Keep the label in view when a link moves focus: input { scroll-margin-block: 4rem; } */`,
  tags: ['forms', 'validation', 'errors', 'accessibility', 'focus', 'submit'],
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['forms-checkout', 'saas-dashboard'],
  whyItWorks:
    'A failed submit often looks like nothing happened, because the problem is somewhere else on the page. One list answers three questions at once: what went wrong, how many problems are left, and where they are.',
  implementationGuide:
    'Web: pair this with validation on blur for single fields. Return server errors in the same shape, so they use the same summary. Native apps: scroll to the first invalid field, focus it, and post an accessibility announcement with the count.',
  accessibilityNotes:
    'Moving focus to the heading reads it aloud, so do not add role="alert" as well or it is read twice. Use real links. This covers WCAG 3.3.1 Error Identification and 3.3.3 Error Suggestion. If the page title shows the form name, start it with "Error:" after a failed submit.',
  realWorldExamples: ['GOV.UK Design System'],
};
