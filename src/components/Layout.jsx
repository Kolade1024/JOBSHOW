import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { scrollBehavior } from '../lib/navigation';

/**
 * Scrolls to `location.state.anchor` after navigation, or to the top on a new page.
 * Changing only the query string (e.g. a portal tab) keeps the scroll position.
 */
export function ScrollManager() {
  const location = useLocation();
  const prev = useRef({ pathname: location.pathname, search: location.search });

  useEffect(() => {
    const anchor = location.state?.anchor;
    const onlySearchChanged =
      prev.current.pathname === location.pathname && prev.current.search !== location.search;
    prev.current = { pathname: location.pathname, search: location.search };
    if (onlySearchChanged && !anchor) return undefined;

    const t = setTimeout(() => {
      const el = anchor && document.getElementById(anchor);
      if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'auto' });
    }, 40);
    return () => clearTimeout(t);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Skip link for keyboard users. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="fixed left-3 top-3 z-[70] -translate-y-16 rounded-lg bg-ink px-3 py-2 text-[13px] font-medium text-white transition-transform focus:translate-y-0"
    >
      Skip to content
    </a>
  );
}

/** Public marketing shell. */
export default function Layout() {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-dvh flex-col">
      <SkipLink />
      <Header />
      <main id="main" key={pathname} className="animate-page-in">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
