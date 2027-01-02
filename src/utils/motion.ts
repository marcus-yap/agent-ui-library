/** True when the system asks for less motion. Read it when the motion starts, because people can change it. */
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** `behavior` for a scroll that the page starts. */
export const scrollBehavior = (): ScrollBehavior => (prefersReducedMotion() ? 'auto' : 'smooth');
