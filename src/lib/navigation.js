import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

export const ROUTES = {
  home: '/',
  accelerator: '/accelerator',
  services: '/services',
  portal: '/portal',
  cms: '/cms',
};

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 'smooth' unless the user asked for reduced motion. */
export const scrollBehavior = () => (prefersReducedMotion() ? 'auto' : 'smooth');

/**
 * Navigate to a route, optionally scrolling to an element id once it renders.
 * Scrolling itself is handled by <ScrollManager />.
 */
export function useGo() {
  const navigate = useNavigate();
  return useCallback(
    (path, anchor = null) => navigate(path, { state: anchor ? { anchor } : null }),
    [navigate],
  );
}
