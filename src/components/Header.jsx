import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { ROUTES } from '../lib/navigation';
import { usePresence, useScrollLock } from '../lib/usePresence';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardCheck,
  Compass,
  GraduationCap,
  Mail,
  Mic,
  Users,
} from './icons';
import { Button, cx } from './ui';

/* ------------------------------------------------------------------ */
/* Navigation map                                                      */
/* ------------------------------------------------------------------ */
const SERVICES_MENU = [
  { to: '/services', label: 'Career services', hint: 'Strategy, coaching, branding and more', icon: Compass },
  { to: '/counselling', label: 'Career consultation', hint: 'A one-on-one session with a clear plan', icon: Users },
  { to: '/book', label: 'Book a session', hint: 'Pick a time that works for you', icon: Calendar },
  { to: '/academy', label: 'JobShow Academy', hint: 'Courses and guided programs', icon: GraduationCap },
  { to: '/interview-ai', label: 'InterviewAI', hint: 'Practise with your real interview questions', icon: Mic },
  { to: '/exams', label: 'ExamOS', hint: 'Practice exams for test day', icon: ClipboardCheck },
];

const COMPANY_MENU = [
  { to: '/about', label: 'About us', hint: 'Who we are and what drives us', icon: Users },
  { to: '/articles', label: 'Blog', hint: 'Practical career guidance', icon: BookOpen },
  { to: '/contact', label: 'Contact', hint: 'Talk to our team', icon: Mail },
];

const PRIMARY = [
  { to: ROUTES.accelerator, label: 'Accelerator' },
  { menu: 'Services', items: SERVICES_MENU },
  { to: '/jobs', label: 'Jobs' },
  { to: '/be-an-employer', label: 'For employers' },
  { menu: 'Company', items: COMPANY_MENU },
];

const isActive = (pathname, to) => pathname === to || (to !== '/' && pathname.startsWith(`${to}/`));

const linkBase =
  'inline-flex h-9 items-center gap-1 rounded-lg px-3 text-[13.5px] font-medium transition-colors duration-150';

/* ------------------------------------------------------------------ */
/* Desktop dropdown: opens on hover (with a short close delay), click  */
/* or keyboard. Arrow keys move between items, Esc closes.             */
/* ------------------------------------------------------------------ */
function NavMenu({ label, items, pathname }) {
  const [open, setOpen] = useState(false);
  const { mounted, closing } = usePresence(open, 120);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const closeTimer = useRef(0);
  const viaKeyboard = useRef(false);
  const active = items.some((i) => isActive(pathname, i.to));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    if (viaKeyboard.current) rootRef.current?.querySelector('[role="menuitem"]')?.focus();
    const onDown = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const hoverOpen = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    viaKeyboard.current = false;
    setOpen(true);
  };
  const hoverClose = (e) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => setOpen(false), 140);
  };

  const onMenuKey = (e) => {
    const els = Array.from(rootRef.current.querySelectorAll('[role="menuitem"]'));
    const i = els.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      els[(i + 1) % els.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      els[(i - 1 + els.length) % els.length].focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => {
          viaKeyboard.current = false;
          setOpen((o) => !o);
        }}
        onKeyDown={(e) => {
          if (['ArrowDown', 'Enter', ' '].includes(e.key)) {
            e.preventDefault();
            viaKeyboard.current = true;
            setOpen(true);
          }
        }}
        className={cx(linkBase, active || open ? 'text-ink' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink', open && 'bg-ink/[0.05]')}
      >
        {label}
        <ChevronDown className={cx('size-3.5 transition-transform duration-200', open && 'rotate-180')} strokeWidth={2} />
      </button>

      {mounted && (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2">
          <div
            role="menu"
            aria-label={label}
            onKeyDown={onMenuKey}
            className={cx(
              'w-[320px] origin-top rounded-xl bg-surface p-1.5 shadow-pop',
              items.length > 4 && 'grid w-[560px] grid-cols-2 gap-x-1',
              closing ? 'animate-pop-out' : 'animate-pop-in',
            )}
          >
            {items.map(({ to, label: l, hint, icon: IconC }) => (
              <Link
                key={to}
                role="menuitem"
                to={to}
                aria-current={isActive(pathname, to) ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-subtle focus-visible:bg-subtle focus-visible:outline-none aria-[current=page]:bg-subtle"
              >
                <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-subtle text-ink">
                  <IconC />
                </span>
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-medium text-ink">{l}</span>
                  <span className="block text-[12.5px] leading-snug text-ink-2">{hint}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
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
function MobileNav({ open, onClose, pathname }) {
  const { mounted, closing } = usePresence(open, 140);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!mounted) return null;
  const link = (to) =>
    cx(
      'flex h-11 items-center rounded-lg px-3 text-[15px] font-medium transition-colors hover:bg-ink/[0.04]',
      isActive(pathname, to) ? 'bg-ink/[0.05] text-ink' : 'text-ink',
    );
  const group = (title, items) => (
    <div className="mt-5">
      <p className="mb-1 px-3 text-[12.5px] font-medium text-ink-2">{title}</p>
      {items.map((i) => (
        <Link key={i.to} to={i.to} onClick={onClose} className={link(i.to)}>
          {i.label}
        </Link>
      ))}
    </div>
  );

  return (
    <div
      id="mobile-nav"
      className={cx(
        'absolute inset-x-0 top-full h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-line bg-canvas px-4 pb-10 pt-3 lg:hidden',
        closing ? 'animate-fade-out' : 'animate-fade-in',
      )}
    >
      <nav aria-label="Mobile" className={cx('mx-auto max-w-lg', !closing && 'animate-item-in')}>
        {[
          { to: ROUTES.home, label: 'Overview' },
          { to: ROUTES.accelerator, label: 'Accelerator' },
          { to: '/jobs', label: 'Jobs' },
          { to: '/be-an-employer', label: 'For employers' },
        ].map((i) => (
          <Link key={i.to} to={i.to} onClick={onClose} className={link(i.to)}>
            {i.label}
          </Link>
        ))}
        {group('Services', SERVICES_MENU)}
        {group('Company', COMPANY_MENU)}
        <div className="mt-5 border-t border-line pt-3">
          <Link to={ROUTES.portal} onClick={onClose} className={cx(link(ROUTES.portal), 'text-ink-2')}>
            Client portal
          </Link>
        </div>
        <Button variant="primary" size="lg" to={ROUTES.accelerator} state={{ anchor: 'accelerator-funnel' }} onClick={onClose} className="mt-5 w-full">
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
  const { pathname, key } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer whenever the route changes.
  useEffect(() => setMobileOpen(false), [key]);

  const solid = scrolled || mobileOpen;

  return (
    <header
      className={cx(
        'sticky top-0 z-40 w-full border-b transition-[background-color,border-color] duration-200',
        solid ? 'border-line bg-canvas/85 backdrop-blur-md backdrop-saturate-150' : 'border-transparent bg-canvas/0',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {PRIMARY.map((n) =>
            n.menu ? (
              <NavMenu key={n.menu} label={n.menu} items={n.items} pathname={pathname} />
            ) : (
              <Link
                key={n.to}
                to={n.to}
                aria-current={isActive(pathname, n.to) ? 'page' : undefined}
                className={cx(linkBase, isActive(pathname, n.to) ? 'text-ink' : 'text-ink-2 hover:bg-ink/[0.05] hover:text-ink')}
              >
                {n.label}
              </Link>
            ),
          )}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <Link
            to={ROUTES.portal}
            className="hidden h-9 items-center rounded-lg px-3 text-[13.5px] font-medium text-ink-2 transition-colors duration-150 hover:bg-ink/[0.05] hover:text-ink xl:inline-flex"
          >
            Client portal
          </Link>
          <Button variant="primary" size="md" to={ROUTES.accelerator} state={{ anchor: 'accelerator-funnel' }} className="hidden sm:inline-flex">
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

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </header>
  );
}

