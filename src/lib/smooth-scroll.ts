import Lenis from "lenis";

let lenisInstance: Lenis | null = null;
let previousBodyOverflow: string | null = null;

function isReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Initialize global Lenis smooth scrolling while respecting reduced motion.
 */
export function initSmoothScroll(): () => void {
  if (typeof window === "undefined") return () => {};

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const setup = () => {
    if (motionQuery.matches) {
      lenisInstance?.destroy();
      lenisInstance = null;
      return;
    }
    if (lenisInstance) return;

    lenisInstance = new Lenis({
      autoRaf: true,
      lerp: 0.095,
      smoothWheel: true,
      anchors: true,
    });
  };

  setup();
  motionQuery.addEventListener("change", setup);

  return () => {
    motionQuery.removeEventListener("change", setup);
    if (previousBodyOverflow !== null) {
      document.body.style.overflow = previousBodyOverflow;
      previousBodyOverflow = null;
    }
    lenisInstance?.destroy();
    lenisInstance = null;
  };
}

/**
 * Recalculate document scroll limits after dynamic layout or route transitions.
 */
export function resizeSmoothScroll(): void {
  lenisInstance?.resize();
}

/**
 * Pause or resume page scrolling cleanly when overlays open or close.
 */
export function setScrollLocked(locked: boolean): void {
  if (typeof document === "undefined") return;

  if (locked) {
    if (lenisInstance) {
      lenisInstance.stop();
      return;
    }
    if (previousBodyOverflow === null) {
      previousBodyOverflow = document.body.style.overflow;
    }
    document.body.style.overflow = "hidden";
    return;
  }

  if (lenisInstance) {
    lenisInstance.start();
  }
  if (previousBodyOverflow !== null) {
    document.body.style.overflow = previousBodyOverflow;
    previousBodyOverflow = null;
  }
}

/**
 * Scroll smoothly (or immediately) to an exact vertical offset.
 */
export function scrollToPosition(top: number, options?: { immediate?: boolean }): void {
  if (typeof window === "undefined") return;

  const targetTop = Math.max(0, top);
  const immediate = Boolean(options?.immediate) || isReducedMotion();

  if (lenisInstance) {
    lenisInstance.scrollTo(targetTop, { immediate, force: true });
    return;
  }

  window.scrollTo({ top: targetTop, behavior: immediate ? "auto" : "smooth" });
}

/**
 * Scroll smoothly to a DOM element or element ID.
 */
export function scrollToElement(
  target: string | HTMLElement,
  options?: { immediate?: boolean; offset?: number },
): void {
  if (typeof document === "undefined") return;

  const element = typeof target === "string"
    ? document.getElementById(target.replace(/^#/, ""))
    : target;

  if (!element) return;

  const immediate = Boolean(options?.immediate) || isReducedMotion();

  if (lenisInstance) {
    lenisInstance.scrollTo(element, {
      immediate,
      offset: options?.offset ?? 0,
      force: true,
    });
    return;
  }

  element.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}
