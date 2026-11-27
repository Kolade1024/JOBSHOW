import { useEffect, useState } from 'react';
import { prefersReducedMotion } from './navigation';

/**
 * Keeps an element mounted long enough to play its exit animation.
 * Returns `mounted` (render it) and `closing` (apply the exit animation).
 */
export function usePresence(open, exitMs = 140) {
  const [mounted, setMounted] = useState(open);

  useEffect(() => {
    if (open) {
      setMounted(true);
      return undefined;
    }
    if (!mounted) return undefined;
    const t = setTimeout(() => setMounted(false), prefersReducedMotion() ? 0 : exitMs);
    return () => clearTimeout(t);
  }, [open, mounted, exitMs]);

  return { mounted: open || mounted, closing: !open && mounted };
}

/** Locks page scroll while `active` is true. */
export function useScrollLock(active) {
  useEffect(() => {
    if (!active) return undefined;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [active]);
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const getFocusable = (root) => (root ? Array.from(root.querySelectorAll(FOCUSABLE)) : []);
