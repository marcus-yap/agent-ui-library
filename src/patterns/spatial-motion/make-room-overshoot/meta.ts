import { CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS } from '../../sources';
import type { CatalogItem } from '../../../types/catalog';

export const meta: CatalogItem = {
  id: 'make-room-overshoot',
  title: 'Make room with overshoot',
  category: 'spatial-motion',
  renderMode: 'css',
  origin: 'tiktok',
  summary: 'When someone joins, everyone moves over, goes a little too far, and settles back. The new person grows into the gap.',
  whenToUse: 'Call participants, avatar groups, players in a lobby, and other small groups that change while people watch.',
  prompt: 'Animate a centered row of avatars when a person joins or leaves. Everyone already there moves to the new position with transform: translateX() over 460ms and cubic-bezier(0.34, 1.56, 0.64, 1), so they go slightly past the position and settle back. The new person appears in the open place, growing from scale 0.6 and opacity 0 over 420ms with the same curve. Put the move and the entrance on two nested elements, so each has its own timing. Use transitions and not keyframes, so a second person can join during the move. Key the list by person and not by index. When someone leaves, close the gap with the same motion. Use this for groups of about eight or fewer. For larger groups, show a count ("+12"). Announce it in a role="status" element: "Ines joined. 3 in the call". With reduced motion, place everyone at once and only fade the new person in.',
  timingSpec: '460ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  interactionHint: 'Add two people quickly',
  dos: [
    'Key each item by person, so the same element moves.',
    'Use transitions, so a new arrival changes the target in the middle of a move.',
    'Group arrivals that come within about 300ms.',
  ],
  donts: [
    'Do not overshoot in dense tables or long lists.',
    'Do not bounce more than once.',
    'Do not move a button that someone may be about to press.',
  ],
  codeSnippet: `/* Each person is an <li key={person.id}> placed from the center of the row. */
.person {
  position: absolute;
  left: 50%;
  transform: translateX(var(--x)); /* (index - (count - 1) / 2) * slot width, minus half an avatar */
  transition: transform 460ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
/* The entrance is on a child, so it does not fight with the move. */
.person > .avatar {
  transition:
    scale 420ms cubic-bezier(0.34, 1.56, 0.64, 1),
    opacity 200ms ease-out;
  @starting-style {
    scale: 0.6;
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .person { transition: none; }
  .person > .avatar { transition: opacity 200ms ease-out; }
}`,
  tags: ['overshoot', 'spring', 'avatars', 'presence', 'layout'],
  source: CHARLES_UNEMPLOYED_10_SATISFYING_TRANSITIONS,
  platforms: ['web', 'mobile', 'desktop'],
  useCases: ['mobile-app', 'saas-dashboard'],
  whyItWorks:
    'The group reacts to the arrival, so people see who joined and that the others are still there. The small overshoot gives the row weight and makes a list update feel like people moving over on a bench.',
  implementationGuide:
    'Web: compute each position and set translateX; @starting-style gives the entrance. iOS: an HStack with withAnimation(.spring(response: 0.4, dampingFraction: 0.65)) and a .scale.combined(with: .opacity) transition. Android: Modifier.animateItem() with a spring.',
  accessibilityNotes:
    'Announce joins and leaves politely, one message for each change. Show names and not only colors or initials. Reduced motion removes the move and the scale.',
  realWorldExamples: ['bencho.dev'],
};
