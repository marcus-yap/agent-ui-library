import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'swipe-row-actions',
  title: 'Swipe-to-reveal list actions',
  category: 'mobile-patterns',
  renderMode: 'css',
  origin: 'curated',
  summary: 'Dragging a list row left reveals quick Archive and Delete buttons without opening a submenu.',
  whenToUse: 'Mobile mail inboxes, task lists, message threads, and notification drawers.',
  prompt: 'Build a swipe-to-reveal row: drag horizontally left with pointer capture to snap open at -116px exposing Archive and Delete buttons, or release past -170px to archive immediately.',
  timingSpec: 'Drag: 0ms · Snap: 220ms cubic-bezier(0.22, 1, 0.36, 1)',
  interactionHint: 'Drag row left',
  touchHint: 'Swipe the row left',
  dos: [
    'Provide a clear Undo toast after any swipe-committed destructive action.',
    'Keep buttons large enough for thumb taps (at least 56px wide).',
  ],
  donts: [
    'Do not make swipe the only way to delete or archive (always offer menu/keyboard parity).',
    'Do not trigger swipe when the user is scrolling vertically.',
  ],
  codeSnippet: `.swipe-row {
  touch-action: pan-y;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
function onPointerUp(dx: number) {
  if (dx < -170) archiveItem();
  else setOffset(dx < -58 ? -116 : 0);
}
@media (prefers-reduced-motion: reduce) {
  .swipe-row { transition-duration: 0.01ms; }
}`,
  swiftUiSnippet: `List(messages) { msg in
  MessageRow(message: msg)
    .swipeActions(edge: .trailing, allowsFullSwipe: true) {
      Button(role: .destructive) { delete(msg) } label: {
        Label("Delete", systemImage: "trash")
      }
      Button { archive(msg) } label: {
        Label("Archive", systemImage: "archivebox")
      }
      .tint(.blue)
    }
}`,
  tags: ['ios', 'android', 'swipe', 'inbox', 'mobile'],
};
