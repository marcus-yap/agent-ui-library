/**
 * The edge between the homepage hero and the patterns below it. A light push bends the hero and
 * springs back; a firm one glides to the next part. Going up from the top of the patterns works the same way.
 *
 * This is the only place on the site that holds a scroll, so it has limits:
 * - It holds only a wheel or a finger at the edge. Keys, buttons, and the scrollbar always pass.
 * - It never holds twice. The second wheel step or one flick always gets through.
 * - It is off with reduced motion, while zoomed in, and when the hero is taller than the screen.
 * - It writes to the elements and not to React state, and stops listening away from the edge.
 */

/** How far to push, in pixels of wheel or finger movement. */
const PUSH_PX = { wheel: 135, touch: 110 };
/** One wheel event counts for at most this much, so a single step of a mouse wheel bends the hero but does not pass. */
const MAX_WHEEL_STEP = 75;
const SPRING_BACK_MS = 200;
/** A push counts for this long after the hero springs back. Without this, a slow wheel would never get through. */
const REMEMBER_MS = 4000;
/** Wheel events closer together than this are one movement, also when they come from momentum. */
const SAME_MOVE_MS = 120;
const GLIDE_MS = 900;
/** Momentum of a trackpad runs on after a glide. It comes in small steps that do not grow. */
const MOMENTUM = { maxMs: 2500, maxStep: 50 };
const FLICK = { speed: 0.4, px: 24, stillMs: 80 };

type Direction = 1 | -1;
type Input = keyof typeof PUSH_PX;

interface HeroBoundaryOptions {
  hero: HTMLElement;
  content: HTMLElement;
  /** The line at the top of the page that fills on the way back up. */
  upBar: HTMLElement | null;
  onPastHero: (past: boolean) => void;
  onPass: () => void;
}

export interface HeroBoundary {
  glideTo: (part: 'hero' | 'content') => void;
  setPaused: (paused: boolean) => void;
  destroy: () => void;
}

const wheelPx = (e: WheelEvent) => e.deltaY * (e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1);

/** Whether something between the target and the page uses this movement itself: a list that can scroll, or a drag. */
function usedInside(target: EventTarget | null, dir: Direction, input: Input) {
  for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
    const { overflowY, touchAction } = getComputedStyle(el);
    if (input === 'touch' && /^(none|pan-x)/.test(touchAction)) return true;
    const room = dir > 0 ? el.scrollHeight - el.clientHeight - el.scrollTop : el.scrollTop;
    if (/auto|scroll/.test(overflowY) && room > 1) return true;
  }
  return false;
}

export function createHeroBoundary({ hero, content, upBar, onPastHero, onPass }: HeroBoundaryOptions): HeroBoundary {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let contentTop = 0;
  let paused = false;

  // --- The push so far, and how it looks ---
  let pushed = 0;
  let pushDir: Direction = 1;
  let springTimer = 0;
  let forgetTimer = 0;

  const springBack = () => {
    window.clearTimeout(springTimer);
    delete hero.dataset.pull;
    if (upBar) delete upBar.dataset.pull;
  };
  const forget = () => {
    window.clearTimeout(forgetTimer);
    pushed = 0;
    delete hero.dataset.nudged;
    springBack();
  };
  const show = (dir: Direction, share: number, input: Input) => {
    // The cue says "Keep scrolling" for as long as the next step gets through.
    if (dir > 0) hero.dataset.nudged = '';
    const el = dir > 0 ? hero : upBar;
    if (!el) return;
    el.style.setProperty('--pull', share.toFixed(3));
    el.dataset.pull = input;
  };

  // --- Gliding to a part ---
  let glideTimer = 0;
  let gliding = false;
  /** When the last glide started, while the rest of the wheel movement behind it does nothing. 0 when off. */
  let mutedAt = 0;
  let lastWheel = { at: 0, step: 0 };

  const endGlide = () => {
    window.clearTimeout(glideTimer);
    gliding = false;
  };
  const glide = (top: number) => {
    forget();
    if (Math.abs(window.scrollY - top) < 1) return;
    if (reduced.matches) {
      window.scrollTo({ top, behavior: 'instant' });
      return;
    }
    gliding = true;
    mutedAt = performance.now();
    window.clearTimeout(glideTimer);
    glideTimer = window.setTimeout(endGlide, GLIDE_MS);
    window.scrollTo({ top, behavior: 'smooth' });
  };
  const pass = (dir: Direction) => {
    glide(dir > 0 ? contentTop : 0);
    onPass();
  };

  // --- Where the edge is ---
  /** The direction that the edge holds at this scroll position, or 0. */
  const heldDirection = (): Direction | 0 => {
    const y = window.scrollY;
    if (paused || reduced.matches || contentTop > window.innerHeight + 8) return 0;
    if ((window.visualViewport?.scale ?? 1) > 1.01) return 0;
    if (y <= 6) return 1;
    return y <= contentTop + 10 ? -1 : 0;
  };

  const onWheel = (e: WheelEvent) => {
    const px = wheelPx(e);
    if (!px || e.defaultPrevented || e.ctrlKey || e.metaKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    const now = performance.now();
    const step = Math.abs(px);
    if (mutedAt) {
      const ms = now - mutedAt;
      const sameMove = now - lastWheel.at < SAME_MOVE_MS;
      const momentum = sameMove && ms < MOMENTUM.maxMs && step < MOMENTUM.maxStep && step <= lastWheel.step;
      if (!paused && (gliding || momentum || (sameMove && ms < GLIDE_MS))) {
        lastWheel = { at: now, step };
        e.preventDefault();
        return;
      }
      mutedAt = 0;
    }
    lastWheel = { at: now, step };

    const dir: Direction = px > 0 ? 1 : -1;
    const y = window.scrollY;
    const held = heldDirection();
    if (!held) {
      // A fast scroll up through the patterns stops at their top and does not run on into the hero.
      const above = !paused && !reduced.matches && contentTop <= window.innerHeight + 8;
      if (above && dir < 0 && y > contentTop && y + px < contentTop && !usedInside(e.target, dir, 'wheel')) {
        e.preventDefault();
        glide(contentTop);
      }
      return;
    }
    if (dir !== held || usedInside(e.target, dir, 'wheel')) return;

    e.preventDefault();
    if (dir !== pushDir) forget();
    pushDir = dir;
    pushed += Math.min(MAX_WHEEL_STEP, step);
    if (pushed >= PUSH_PX.wheel) {
      pass(dir);
      return;
    }
    show(dir, pushed / PUSH_PX.wheel, 'wheel');
    window.clearTimeout(springTimer);
    springTimer = window.setTimeout(springBack, SPRING_BACK_MS);
    window.clearTimeout(forgetTimer);
    forgetTimer = window.setTimeout(forget, REMEMBER_MS);
  };

  // --- Touch: the hero follows the finger, and distance or speed decides on release ---
  let touch: { dir: Direction; x: number; y: number; state: 'new' | 'held' | 'done'; px: number; speed: number; at: number } | null = null;

  const onTouchStart = (e: TouchEvent) => {
    if (touch?.state === 'held') forget();
    touch = null;
    const dir = heldDirection();
    // Between the two parts, a finger scrolls as usual.
    const between = dir < 0 && window.scrollY < contentTop - 10;
    if (!dir || between || gliding || e.touches.length !== 1 || usedInside(e.target, dir, 'touch')) return;
    const { clientX: x, clientY: y } = e.touches[0];
    touch = { dir, x, y, state: 'new', px: 0, speed: 0, at: e.timeStamp };
  };
  const onTouchMove = (e: TouchEvent) => {
    if (!touch) return;
    const point = e.touches[0];
    const px = (touch.y - point.clientY) * touch.dir;
    if (touch.state === 'new') {
      const sideways = Math.abs(point.clientX - touch.x) > Math.abs(px);
      if (px <= 0 || sideways || !e.cancelable || e.defaultPrevented) {
        if (px || sideways) touch = null;
        return;
      }
      touch.state = 'held';
    }
    if (e.cancelable) e.preventDefault();
    if (touch.state === 'done') return;
    if (e.touches.length !== 1) {
      forget();
      touch = null;
      return;
    }
    const ms = Math.max(1, e.timeStamp - touch.at);
    touch.speed = touch.speed * 0.4 + ((px - touch.px) / ms) * 0.6;
    touch.px = px;
    touch.at = e.timeStamp;
    if (px >= PUSH_PX.touch) {
      touch.state = 'done';
      pass(touch.dir);
    } else {
      show(touch.dir, Math.max(0, px) / PUSH_PX.touch, 'touch');
    }
  };
  const onTouchEnd = (e: TouchEvent) => {
    if (touch?.state === 'held') {
      const flicked =
        e.type === 'touchend' &&
        touch.px > FLICK.px &&
        touch.speed > FLICK.speed &&
        e.timeStamp - touch.at < FLICK.stillMs;
      if (flicked) pass(touch.dir);
      else forget();
    }
    touch = null;
  };

  // --- Listeners that can hold a scroll exist only near the edge, so the rest of the page scrolls off the main thread ---
  let wheelOn = false;
  let touchOn = false;
  const listen = (wheel: boolean, touches: boolean) => {
    if (wheel !== wheelOn) {
      wheelOn = wheel;
      if (wheel) window.addEventListener('wheel', onWheel, { passive: false });
      else window.removeEventListener('wheel', onWheel);
    }
    if (touches !== touchOn) {
      touchOn = touches;
      if (touches) window.addEventListener('touchmove', onTouchMove, { passive: false });
      else window.removeEventListener('touchmove', onTouchMove);
    }
  };
  const update = () => {
    const y = window.scrollY;
    onPastHero(y >= Math.max(120, contentTop - 140));
    listen(y <= contentTop + window.innerHeight, y <= contentTop + 10 || touch !== null);
    // The page moved some other way, such as with a key.
    if (pushed && (pushDir > 0 ? y > 14 : y > contentTop + 14)) forget();
  };
  const measure = () => {
    contentTop = Math.round(content.getBoundingClientRect().top + window.scrollY);
    update();
  };

  const size = new ResizeObserver(measure);
  size.observe(hero);
  measure();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('scrollend', endGlide);
  window.addEventListener('resize', measure);
  window.addEventListener('touchstart', onTouchStart, { passive: true });
  window.addEventListener('touchend', onTouchEnd, { passive: true });
  window.addEventListener('touchcancel', onTouchEnd, { passive: true });

  return {
    glideTo: (part) => glide(part === 'hero' ? 0 : contentTop),
    setPaused: (next) => {
      paused = next;
      if (next) forget();
    },
    destroy: () => {
      size.disconnect();
      forget();
      endGlide();
      listen(false, false);
      window.removeEventListener('scroll', update);
      window.removeEventListener('scrollend', endGlide);
      window.removeEventListener('resize', measure);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    },
  };
}
