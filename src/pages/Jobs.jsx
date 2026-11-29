import { useDeferredValue } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { JOBS, JOBS_TOTAL } from '../data/jobs';
import { Section } from '../components/sections';
import { ArrowRight, Briefcase, Clock, Close, MapPin, Search } from '../components/icons';
import { Avatar, Badge, Button, Card, EmptyState, PageIntro, Segmented } from '../components/ui';

const LOCATIONS = ['All', 'Remote', 'Hybrid', 'Onsite'];

export default function Jobs() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const loc = LOCATIONS.includes(params.get('location')) ? params.get('location') : 'All';
  const deferred = useDeferredValue(q).trim().toLowerCase();

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const counts = Object.fromEntries(LOCATIONS.map((l) => [l, l === 'All' ? JOBS.length : JOBS.filter((j) => j.location === l).length]));
  const visible = JOBS.filter(
    (j) =>
      (loc === 'All' || j.location === loc) &&
      (!deferred || `${j.title} ${j.company} ${j.location} ${j.type}`.toLowerCase().includes(deferred)),
  );

  return (
    <>
      <PageIntro tag="Find work" title="Your next job starts here">
        Hand-picked openings from employers in our network. Applying is free and you don’t need an account.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto max-w-4xl">
          {/* Toolbar */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-3" />
              <label htmlFor="job-search" className="sr-only">
                Search jobs
              </label>
              <input
                id="job-search"
                type="search"
                value={q}
                onChange={(e) => update('q', e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && update('q', '')}
                placeholder="Search by title, company or keyword"
                autoComplete="off"
                className="h-10 w-full rounded-lg border border-line-input bg-surface pl-9 pr-9 text-[16px] text-ink shadow-[0_1px_2px_rgb(17_17_16/0.04)] placeholder:text-ink-3 transition-[border-color,box-shadow] duration-150 hover:border-[#B9B7B1] focus:border-accent focus:outline-none focus:ring-[3px] focus:ring-accent/15 sm:text-[14px] [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => update('q', '')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-ink-2 hover:bg-ink/[0.06] hover:text-ink"
                >
                  <Close className="size-3.5" strokeWidth={2} />
                </button>
              )}
            </div>
            <Segmented
              label="Filter by location"
              value={loc}
              onChange={(v) => update('location', v)}
              options={LOCATIONS.map((l) => ({ value: l, label: l, count: counts[l] }))}
            />
          </div>

          <p className="tabular mb-3 text-[13px] text-ink-2">
            Showing {visible.length} of {JOBS_TOTAL} active positions
          </p>

          {visible.length === 0 ? (
            <Card>
              <EmptyState
                icon={Search}
                title="No jobs match your search"
                action={
                  <Button size="sm" onClick={() => setParams({}, { replace: true })}>
                    Clear filters
                  </Button>
                }
              >
                Try a broader keyword or another location.
              </EmptyState>
            </Card>
          ) : (
            <ul className="space-y-3">
              {visible.map((j) => (
                <li key={j.id}>
                  <Link
                    to={`/jobs/${j.id}`}
                    className="group flex items-start gap-4 rounded-xl border border-transparent bg-surface p-5 shadow-card transition-shadow duration-200 hover:shadow-raised sm:items-center"
                  >
                    <Avatar name={j.company} size="md" />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-[15.5px] font-semibold leading-snug text-ink group-hover:underline group-hover:decoration-line-strong group-hover:underline-offset-4">
                        {j.title}
                      </h2>
                      <p className="mt-0.5 text-[13.5px] text-ink-2">{j.company}</p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-ink-2">
                        <span className="tabular font-medium text-ink">{j.salary}</span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5" /> {j.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="size-3.5" /> {j.type}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="size-3.5" /> {j.posted}
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="mt-1 hidden size-4 shrink-0 text-ink-3 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:text-ink sm:block" />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <Card className="mt-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div>
              <Badge tone="accent">For employers</Badge>
              <p className="mt-2 text-[15px] font-semibold text-ink">Hiring? Post a role to our network.</p>
              <p className="text-[14px] text-ink-2">One post, one price, live as soon as you pay.</p>
            </div>
            <Button to="/be-an-employer">
              Post a job <ArrowRight />
            </Button>
          </Card>
        </div>
      </Section>
    </>
  );
}
