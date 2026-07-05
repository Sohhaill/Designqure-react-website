const SCROLL_RESET_DELAYS = [0, 80, 240, 520];

/**
 * Force the window to the top across several frames. Route changes race
 * against image loads and entry animations that shift layout; a single
 * scrollTo can land mid-page, so the reset is retried on a short schedule.
 */
export function forceScrollTop() {
  const previousScrollBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';

  SCROLL_RESET_DELAYS.forEach((delay) => {
    window.setTimeout(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }, delay);
  });

  window.setTimeout(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.style.scrollBehavior = previousScrollBehavior;
  }, 700);
}

/** Smooth-scroll to a homepage section by element id (e.g. "work", "contact"). */
export function scrollToSection(targetId: string) {
  const element = document.getElementById(targetId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  } else if (targetId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
