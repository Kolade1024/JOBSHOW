import { useDeferredValue, useState } from 'react';
import { useClients } from '../context/ClientsContext';
import { useToast } from '../context/ToastContext';
import { SPECIALISTS } from '../data/specialists';
import { getPackage } from '../data/packages';
import { ROUTES, prefersReducedMotion, useGo } from '../lib/navigation';
import { Select } from '../components/Field';
import { ArrowUpRight, Calendar, Close, FilePlus, Search, UserPlus, Users } from '../components/icons';
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  QuotaMeter,
  Segmented,
  Stat,
  StatGroup,
  cx,
} from '../components/ui';

const SPECIALIST_LIST = Object.values(SPECIALISTS);

/** Briefly tints a client's row/card so the person sees which record changed. */
function flashRow(clientId) {
  if (prefersReducedMotion()) return;
  document.querySelectorAll(`[data-client="${clientId}"]`).forEach((el) => {
    el.animate([{ backgroundColor: 'rgb(253 238 230)' }, { backgroundColor: 'rgb(253 238 230 / 0)' }], {
      duration: 1100,
      easing: 'cubic-bezier(0.25, 1, 0.5, 1)',
    });
  });
}

/* ------------------------------------------------------------------ */
/* Specialist picker                                                   */
/* ------------------------------------------------------------------ */
function SpecialistSelect({ client, onChange, className = '' }) {
  const unassigned = client.specialistId === 'unassigned';
  return (
    <Select
      aria-label={`Specialist for ${client.name}`}
      value={client.specialistId}
      onChange={(e) => onChange(client, e.target.value)}
      className={className}
      selectClassName={cx(
        '!h-9 !pl-2 text-[13.5px] font-medium',
        unassigned && '!border-accent/40 !bg-accent-soft/50 !text-accent-ink hover:!border-accent/60',
      )}
    >
      {SPECIALIST_LIST.map((s) => (
        <option
          key={s.id}
          value={s.id}
          icon={s.id === 'unassigned' ? <Avatar pending size="xs" /> : <Avatar src={s.img} name={s.name} size="xs" />}
        >
          {s.id === 'unassigned' ? 'Unassigned' : s.name}
        </option>
      ))}
    </Select>
  );
}

function ClientIdentity({ client }) {
  const unassigned = client.specialistId === 'unassigned';
  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar name={client.name} size="md" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="truncate font-medium text-ink">{client.name}</span>
          {unassigned && (
            <Badge tone="accent">
              Needs specialist
            </Badge>
          )}
        </div>
        <p className="truncate text-[12.5px] text-ink-2">
          {client.role} · {client.location}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Row actions                                                         */
/* ------------------------------------------------------------------ */
function RowActions({ client, onAddApp, onInterview, onOpen, compact = false }) {
  return (
    <div className="flex items-center gap-1.5">
      <Button
        size={compact ? 'md' : 'sm'}
        onClick={() => onAddApp(client)}
        aria-label={`Log an application for ${client.name}`}
        title="Log an application"
        className={compact ? 'flex-1' : ''}
      >
        <FilePlus />
        {compact ? 'Log app' : <span className="hidden xl:inline">Log app</span>}
      </Button>
      <Button
        size={compact ? 'md' : 'sm'}
        onClick={() => onInterview(client)}
        aria-label={`Schedule an interview for ${client.name}`}
        title="Schedule an interview"
        className={compact ? 'flex-1' : ''}
      >
        <Calendar />
        {compact ? 'Interview' : <span className="hidden xl:inline">Interview</span>}
      </Button>
      <Button
        variant="ghost"
        size={compact ? 'md' : 'sm'}
        iconOnly
        onClick={() => onOpen(client)}
        aria-label={`Open ${client.name}'s client portal`}
        title="Open client portal"
      >
        <ArrowUpRight />
      </Button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function AdminCMS() {
  const go = useGo();
  const showToast = useToast();
  const { clients, setActiveClientId, reassignSpecialist, addApplication, scheduleInterview } = useClients();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const deferredQuery = useDeferredValue(query);

  // One pass for every roster figure.
  let unassigned = 0;
  let totalApps = 0;
  let totalInterviews = 0;
  for (const c of clients) {
    if (c.specialistId === 'unassigned') unassigned += 1;
    totalApps += c.appsSubmitted;
    totalInterviews += c.interviews.length;
  }

  const q = deferredQuery.trim().toLowerCase();
  const visible = clients.filter(
    (c) =>
      (filter === 'all' || c.specialistId === 'unassigned') &&
      (!q || `${c.name} ${c.role} ${c.location} ${c.email}`.toLowerCase().includes(q)),
  );

  const onReassign = (client, specId) => {
    const previous = client.specialistId;
    if (previous === specId) return;
    reassignSpecialist(client.id, specId);
    flashRow(client.id);
    const message =
      specId === 'unassigned'
        ? `Moved ${client.name} back to the queue.`
        : `Assigned ${SPECIALISTS[specId].name} to ${client.name}.`;
    showToast(message, {
      action: {
        label: 'Undo',
        onClick: () => {
          reassignSpecialist(client.id, previous);
          flashRow(client.id);
        },
      },
    });
  };
  const onAddApp = (client) => {
    const company = addApplication(client);
    flashRow(client.id);
    showToast(`Logged an application at ${company} for ${client.name}.`);
  };
  const onInterview = (client) => {
    const company = scheduleInterview(client);
    flashRow(client.id);
    showToast(`Scheduled an interview at ${company} for ${client.name}.`);
  };
  const openPortal = (client) => {
    setActiveClientId(client.id);
    go(ROUTES.portal);
  };

  const clearFilters = () => {
    setQuery('');
    setFilter('all');
  };

  return (
    <>
      <PageHeader
        eyebrow="Specialist CMS"
        title="Client roster"
        description="Pair paying Accelerator clients with a Job Specialist and log their progress. Every change shows up in the client's portal right away."
        actions={
          <Button variant="primary" to={ROUTES.accelerator} state={{ anchor: 'accelerator-funnel' }}>
            <UserPlus /> New enrollment
          </Button>
        }
      />

      <StatGroup className="mb-6">
        <Stat label="Active clients" value={clients.length} />
        <Stat
          label="Awaiting specialist"
          value={unassigned}
          tone={unassigned ? 'accent' : undefined}
          hint={unassigned ? 'Show these clients' : 'Everyone is paired'}
          onClick={unassigned ? () => setFilter((f) => (f === 'unassigned' ? 'all' : 'unassigned')) : undefined}
          active={filter === 'unassigned'}
        />
        <Stat label="Applications managed" value={totalApps} />
        <Stat label="Interviews scheduled" value={totalInterviews} tone="success" />
      </StatGroup>

      <Card className="overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-line p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
            <label htmlFor="roster-search" className="sr-only">
              Search clients
            </label>
            <input
              id="roster-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
              placeholder="Search name, role or location"
              autoComplete="off"
              className="h-9 w-full rounded-lg border border-transparent bg-subtle pl-9 pr-9 text-[16px] text-ink placeholder:text-ink-3 transition-[background-color,border-color,box-shadow] duration-150 hover:bg-[#EFEEEA] focus:border-accent focus:bg-surface focus:outline-none focus:ring-[3px] focus:ring-accent/15 sm:text-[13.5px] [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-1.5 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-2 hover:bg-ink/[0.06] hover:text-ink"
              >
                <Close className="size-3.5" strokeWidth={2} />
              </button>
            )}
          </div>
          <Segmented
            label="Filter clients"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All', count: clients.length },
              { value: 'unassigned', label: 'Needs specialist', count: unassigned },
            ]}
          />
        </div>

        {visible.length === 0 ? (
          <EmptyState
            icon={q ? Search : Users}
            title={q ? `No clients match “${deferredQuery.trim()}”` : 'Every client has a specialist'}
            action={
              <Button size="sm" onClick={clearFilters}>
                Show all clients
              </Button>
            }
          >
            {q ? 'Try a name, target role or city.' : 'New enrollments that need pairing will show up here.'}
          </EmptyState>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[720px] border-collapse text-left text-[13.5px]">
                <caption className="sr-only">Accelerator clients</caption>
                <thead>
                  <tr className="text-[12.5px] text-ink-2">
                    <th scope="col" className="py-2.5 pl-5 pr-3 font-medium">Client</th>
                    <th scope="col" className="px-3 py-2.5 font-medium">Package</th>
                    <th scope="col" className="px-3 py-2.5 font-medium">Specialist</th>
                    <th scope="col" className="px-3 py-2.5 font-medium">Pipeline</th>
                    <th scope="col" className="py-2.5 pl-3 pr-5 text-right font-medium">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((c) => (
                    <tr
                      key={c.id}
                      data-client={c.id}
                      className="border-t border-line align-middle transition-colors duration-150 hover:bg-subtle/50"
                    >
                      <td className="max-w-[260px] py-3.5 pl-5 pr-3">
                        <ClientIdentity client={c} />
                      </td>
                      <td className="whitespace-nowrap px-3 py-3.5 text-ink">
                        {getPackage(c.packageId).name}
                      </td>
                      <td className="px-3 py-3.5">
                        <SpecialistSelect client={c} onChange={onReassign} className="w-[180px]" />
                      </td>
                      <td className="px-3 py-3.5">
                        <div className="w-36">
                          <p className="tabular mb-1.5 text-[12px] text-ink-2">
                            <span className="font-medium text-ink">{c.appsSubmitted}</span> applications
                          </p>
                          <QuotaMeter done={c.interviews.length} quota={c.quota} />
                        </div>
                      </td>
                      <td className="py-3.5 pl-3 pr-5">
                        <div className="flex justify-end">
                          <RowActions client={c} onAddApp={onAddApp} onInterview={onInterview} onOpen={openPortal} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <ul className="divide-y divide-line md:hidden">
              {visible.map((c) => (
                <li key={c.id} data-client={c.id} className="space-y-4 p-4">
                  <ClientIdentity client={c} />
                  <dl className="grid grid-cols-2 gap-4 text-[12.5px]">
                    <div>
                      <dt className="text-ink-2">Package</dt>
                      <dd className="mt-0.5 font-medium text-ink">{getPackage(c.packageId).name}</dd>
                    </div>
                    <div>
                      <dt className="text-ink-2">Applications</dt>
                      <dd className="tabular mt-0.5 font-medium text-ink">{c.appsSubmitted}</dd>
                    </div>
                  </dl>
                  <QuotaMeter done={c.interviews.length} quota={c.quota} />
                  <SpecialistSelect client={c} onChange={onReassign} />
                  <RowActions client={c} onAddApp={onAddApp} onInterview={onInterview} onOpen={openPortal} compact />
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="flex items-center justify-between border-t border-line px-4 py-3 text-[12.5px] text-ink-2 sm:px-5">
          <span className="tabular">
            Showing {visible.length} of {clients.length} clients
          </span>
          <span className="hidden sm:inline">
            Synced with Client Portal
          </span>
        </div>
      </Card>
    </>
  );
}
