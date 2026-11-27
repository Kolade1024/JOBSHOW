import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { SkipLink } from './Layout';
import { ROUTES } from '../lib/navigation';
import { useClients } from '../context/ClientsContext';
import { ArrowLeft, LayoutPanel, UserPlus, Users } from './icons';
import { cx } from './ui';

function useNavItems() {
  const { clients } = useClients();
  const unassigned = clients.filter((c) => c.specialistId === 'unassigned').length;
  return [
    { to: ROUTES.cms, label: 'Specialist CMS', short: 'CMS', icon: Users, badge: unassigned || null },
    { to: ROUTES.portal, label: 'Client Portal', short: 'Portal', icon: LayoutPanel },
  ];
}

function SidebarLink({ to, icon: IconC, label, badge }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cx(
          'group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13.5px] font-medium transition-colors duration-150',
          isActive ? 'bg-surface text-ink shadow-card' : 'text-ink-2 hover:bg-ink/[0.04] hover:text-ink',
        )
      }
    >
      {({ isActive }) => (
        <>
          <IconC className={cx('size-[18px] transition-colors', isActive ? 'text-ink' : 'text-ink-3 group-hover:text-ink-2')} />
          <span className="flex-1">{label}</span>
          {badge && (
            <span
              className="tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-soft px-1.5 text-[11.5px] font-semibold text-accent-ink"
              title={`${badge} awaiting a specialist`}
            >
              {badge}
            </span>
          )}
        </>
      )}
    </NavLink>
  );
}

/** Internal workspace shell for the CMS and Client Portal: sidebar on desktop, tab bar on mobile. */
export default function WorkspaceLayout() {
  const { pathname } = useLocation();
  const items = useNavItems();

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <SkipLink />

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-line px-3 pb-4 pt-5 lg:flex">
        <div className="px-2.5">
          <Logo size="sm" />
        </div>

        <nav aria-label="Workspace" className="mt-8">
          <p className="mb-1.5 px-2.5 text-[12px] font-medium text-ink-2">Workspace</p>
          <div className="space-y-0.5">
            {items.map((i) => (
              <SidebarLink key={i.to} {...i} />
            ))}
          </div>

          <p className="mb-1.5 mt-7 px-2.5 text-[12px] font-medium text-ink-2">Shortcuts</p>
          <Link
            to={ROUTES.accelerator}
            state={{ anchor: 'accelerator-funnel' }}
            className="group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13.5px] font-medium text-ink-2 transition-colors hover:bg-ink/[0.04] hover:text-ink"
          >
            <UserPlus className="size-[18px] text-ink-3 group-hover:text-ink-2" />
            New enrollment
          </Link>
        </nav>

        <Link
          to={ROUTES.home}
          className="group mt-auto flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-ink-2 transition-colors hover:bg-ink/[0.04] hover:text-ink"
        >
          <ArrowLeft className="size-4 text-ink-3 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-ink-2" />
          Back to site
        </Link>
      </aside>

      <div className="flex min-w-0 flex-col">
        {/* Mobile / tablet top bar */}
        <div className="sticky top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur-md lg:hidden">
          <div className="flex h-14 items-center justify-between gap-3 px-4 sm:px-6">
            <Logo size="sm" />
            <Link
              to={ROUTES.home}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium text-ink-2 hover:bg-ink/[0.05] hover:text-ink"
            >
              <ArrowLeft className="size-4" /> Site
            </Link>
          </div>
          <nav aria-label="Workspace" className="flex gap-1 px-3 sm:px-5">
            {items.map(({ to, short, label, icon: IconC, badge }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  cx(
                    'relative inline-flex h-10 items-center gap-2 px-2.5 text-[13.5px] font-medium transition-colors',
                    'after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors',
                    isActive ? 'text-ink after:bg-ink' : 'text-ink-2 after:bg-transparent hover:text-ink',
                  )
                }
              >
                <IconC className="size-4" />
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{label}</span>
                {badge && (
                  <span className="tabular rounded-full bg-accent-soft px-1.5 text-[11.5px] font-semibold text-accent-ink">
                    {badge}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <main id="main" key={pathname} className="flex-1 animate-page-in px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
