import { Link, Navigate, useParams } from 'react-router-dom';
import { getJob } from '../data/jobs';
import { LEGAL_DISCLAIMER } from '../data/site';
import { useToast } from '../context/ToastContext';
import { AcceleratorCTA } from '../components/sections';
import { ArrowLeft, ArrowUpRight, Briefcase, Check, Clock, MapPin } from '../components/icons';
import { Avatar, Badge, Button, Card } from '../components/ui';

export default function JobDetail() {
  const { id } = useParams();
  const job = getJob(id);
  const showToast = useToast();
  if (!job) return <Navigate to="/jobs" replace />;

  const apply = () => showToast(`You’ll be taken to ${job.company} to finish your application.`, { tone: 'info' });

  return (
    <>
      <section className="px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <div className="mx-auto max-w-4xl">
          <Link to="/jobs" className="mb-6 inline-flex items-center gap-1.5 rounded-md text-[13.5px] font-medium text-ink-2 transition-colors hover:text-ink">
            <ArrowLeft className="size-4" /> All jobs
          </Link>

          <div className="grid gap-6 md:grid-cols-[1fr_280px]">
            <div className="min-w-0">
              <div className="flex items-start gap-4">
                <Avatar name={job.company} size="lg" />
                <div className="min-w-0">
                  <h1 className="display text-[26px] font-semibold leading-tight text-ink sm:text-[32px]">{job.title}</h1>
                  <p className="mt-1 text-[15px] text-ink-2">{job.company}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge>
                  <MapPin className="mr-1 size-3.5" /> {job.location}
                </Badge>
                <Badge>
                  <Briefcase className="mr-1 size-3.5" /> {job.type}
                </Badge>
                <Badge>
                  <Clock className="mr-1 size-3.5" /> Posted {job.posted}
                </Badge>
              </div>

              <div className="mt-10 space-y-10">
                {job.about && (
                  <div>
                    <h2 className="text-[17px] font-semibold text-ink">About the role</h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{job.about}</p>
                  </div>
                )}
                {job.requirements?.length ? (
                  <div>
                    <h2 className="text-[17px] font-semibold text-ink">Key requirements</h2>
                    <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink-2">
                      {job.requirements.map((r) => (
                        <li key={r} className="flex items-start gap-3">
                          <Check className="mt-1 size-4 text-accent-ink" strokeWidth={2} />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-[15px] leading-relaxed text-ink-2">
                    The full description is on {job.company}’s application page.
                  </p>
                )}
                <p className="border-t border-line pt-6 text-[12.5px] leading-relaxed text-ink-2">{LEGAL_DISCLAIMER}</p>
              </div>
            </div>

            {/* Sticky apply card */}
            <aside className="md:sticky md:top-24 md:self-start">
              <Card className="p-6">
                <p className="text-[12.5px] font-medium text-ink-2">Salary range</p>
                <p className="tabular mt-1 text-[18px] font-semibold text-ink">{job.salary}</p>
                <Button variant="primary" size="lg" className="mt-5 w-full" onClick={apply}>
                  Apply now <ArrowUpRight />
                </Button>
                <p className="mt-3 text-center text-[12.5px] text-ink-2">Free to apply. You apply on the employer’s site.</p>
              </Card>
              <p className="tabular mt-3 text-center text-[12px] text-ink-3">Job ref {job.id.toUpperCase()}</p>
            </aside>
          </div>
        </div>
      </section>

      <AcceleratorCTA title="Tired of applying one job at a time?" />
    </>
  );
}
