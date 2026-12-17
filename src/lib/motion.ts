export const INTRO_SEEN_KEY = 'zoryx:intro-seen';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

export function shouldPlayIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.location.pathname !== '/') return false;
  if (prefersReducedMotion()) return false;

  const ua = navigator.userAgent || '';
  if (/bot|crawler|spider|lighthouse|pagespeed/i.test(ua)) {
    return false;
  }

  const nav = navigator as Navigator & { connection?: NetworkInformationLike };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && ['slow-2g', '2g'].includes(nav.connection.effectiveType)) {
    return false;
  }

  try {
    if (window.sessionStorage.getItem(INTRO_SEEN_KEY)) return false;
  } catch {
    // Ignore storage access restrictions
  }

  return true;
}
