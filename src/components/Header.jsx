import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { ROUTES } from '../lib/navigation';
import { usePresence, useScrollLock } from '../lib/usePresence';
import { ArrowRight } from './icons';
import { Button, cx } from './ui';

const NAV = [
  { id: 'accelerator', label: 'Accelerator', to: ROUTES.accelerator },
  { id: 'process', label: 'Process', to: ROUTES.home, anchor: 'framework-section' },
  { id: 'packages', label: 'Packages', to: ROUTES.accelerator, anchor: 'packages-anchor' },
];

function useActiveNav() {
  const { pathname, state } = useLocation();
  const anchor = state?.anchor;
  if (anchor === 'packages-anchor') return 'packages';
  if (anchor === 'framework-section') return 'process';
  if (pathname === ROUTES.accelerator) return 'accelerator';
  return null;
}

/* ------------------------------------------------------------------ */
/* Hamburger that morphs into an X                                     */
/* ------------------------------------------------------------------ */
function MenuToggleIcon({ open }) {
  const line =
    'absolute left-0 h-[1.75px] w-full rounded-full bg-current transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.65,0,0.35,1)]';
  return (
    <span aria-hidden="true" className="relative block h-3.5 w-[18px]">
      <span className={cx(line, 'top-0', open && 'translate-y-[6px] rotate-45')} />
      <span className={cx(line, 'top-[6px]', open && 'scale-x-0 opacity-0')} />
      <span className={cx(line, 'top-3', open && '-translate-y-[6px] -rotate-45')} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                       */
/* ------------------------------------------------------------------ */
function MobileNav({ open, onClose }) {
  const { mounted, closing } = usePresence(open, 140);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted) return null;
  const link =
    'flex h-12 items-center justify-between rounded-lg px-3 text-[15px] font-medium text-ink transition-colors hover:bg-ink/[0.04]';

  return (
    <div
      id="mobile-nav"
      className={cx(
        'absolute inset-x-0 top-full h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-line bg-canvas px-4 pb-8 pt-3 lg:hidden',
        closing ? 'animate-fade-out' : 'animate-fade-in',
      )}
    >
      <nav aria-label="Mobile" className={cx('mx-auto max-w-lg', closing ? '' : 'animate-item-in')}>
        <Link to={ROUTES.home} onClick={onClose} className={link}>
          Overview
        </Link>
        {NAV.map((n) => (
          <Link key={n.id} to={n.to} state={n.anchor ? { anchor: n.anchor } : null} onClick={onClose} className={link}>
            {n.label}
          </Link>
        ))}

        <Link to={ROUTES.portal} onClick={onClose} className={cx(link, 'mt-2 border-t border-line pt-2 text-ink-2')}>
          Client portal
        </Link>

        <Button
          variant="primary"
          size="lg"
          to={ROUTES.accelerator}
          state={{ anchor: 'accelerator-funnel' }}
          onClick={onClose}
          className="mt-6 w-full"
        >
          Apply for the Accelerator <ArrowRight />
        </Button>
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */
export default function Header() {
  const activeNav = useActiveNav();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => setMobileOpen(false), [location.key]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cx(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-200',
        solid ? 'border-line bg-canvas/85 backdrop-blur-md backdrop-saturate-150' : 'border-transparent bg-canvas/0',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {NAV.map((n) => {
            const active = activeNav === n.id;
            return (
              <Link
                key={n.id}
                to={n.to}
                state={n.anchor ? { anchor: n.anchor } : null}
                aria-current={active ? 'page' : undefined}
                className={cx(
                  'inline-flex h-9 items-center rounded-lg px-3 text-[13.5px] font-medium transition-colors duration-150',
                  active ? 'text-ink' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink',
                )}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Link
            to={ROUTES.portal}
            className="hidden h-9 items-center rounded-lg px-3 text-[13.5px] font-medium text-ink-2 transition-colors duration-150 hover:bg-ink/[0.05] hover:text-ink lg:inline-flex"
          >
            Client portal
          </Link>
          <Button
            variant="primary"
            size="md"
            to={ROUTES.accelerator}
            state={{ anchor: 'accelerator-funnel' }}
            className="hidden sm:inline-flex"
          >
            Apply now
          </Button>
          <Button
            variant="ghost"
            size="md"
            iconOnly
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden"
          >
            <MenuToggleIcon open={mobileOpen} />
          </Button>
        </div>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
