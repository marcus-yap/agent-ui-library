import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'smart-chat-auto-scroll',
  title: 'Smart auto-scroll pin (ChatGPT / iMessage)',
  category: 'loading-feedback',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Pins a streaming feed to the bottom only while the user is at the bottom — scrolling up disengages pin and reveals a Jump to latest pill.',
  whenToUse: 'AI token streams, live logs, chat threads, and build output viewers.',
  prompt: 'Implement smart auto-scroll pinning: track nearBottom = scrollHeight - scrollTop - clientHeight < 28 on scroll. Only scroll to bottom on new chunks when pinned is true; when false, show a floating "Jump to latest ↓" capsule button that smoothly scrolls down and re-enables pinning.',
  timingSpec: '28px bottom threshold · smooth snap on click',
  interactionHint: 'Scroll up while streaming',
  dos: [
    'Never yank users back to the bottom while they are reading earlier messages.',
    'Re-engage automatic pinning automatically when users scroll back down to bottom.',
  ],
  donts: [
    'Do not run unconditional scrollIntoView on every streamed token.',
    'Do not hide the Jump to latest button when new lines arrive off-screen.',
  ],
  codeSnippet: `const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 28;
setPinned(nearBottom);
if (pinned) el.scrollTop = el.scrollHeight;`,
  tags: ['ai', 'chat', 'stream', 'scroll', 'chatgpt', 'imessage', 'logs'],
};
