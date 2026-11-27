import { useId, useState } from 'react';
import { CASE_STUDIES } from '../data/caseStudies';
import { PACKAGES } from '../data/packages';
import { ROUTES } from '../lib/navigation';
import Tabs from '../components/Tabs';
import { ArrowRight, Calendar, Check, Plus } from '../components/icons';
import { Avatar, Badge, Button, Card, Eyebrow, QuotaMeter, cx } from '../components/ui';

const FUNNEL = { anchor: 'accelerator-funnel' };

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
// Companies named in the client case studies.
const LANDED_AT = ['Stripe', 'Meta', 'Airbnb', 'Figma', 'Instacart', 'Monzo', 'Wise'];

/** Hand-drawn underline that draws itself in once on load. */
function Scribble() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 16"
      preserveAspectRatio="none"
      className="absolute -bottom-1.5 left-0 h-[0.28em] w-full text-accent sm:-bottom-2"
    >
      <path
        d="M3 11.5C58 5.5 128 3 203 4.6c32 .7 62 2.4 94 5.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        pathLength="1"
        className="animate-draw [stroke-dasharray:1] [stroke-dashoffset:1]"
        style={{ animationDelay: '450ms' }}
      />
    </svg>
  );
}

const portrait = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${w}&q=80`;

/** Client wins orbiting the specialist. Positions are % of the orbit box. */
const ORBIT_PEOPLE = [
  { id: 'photo-1534528741775-53994a69daeb', label: 'Landed 4 interviews', x: 17, y: 17, delay: 300, labelSide: 'right' },
  { id: 'photo-1580489944761-15a19d654956', label: 'Became a Staff Designer', x: 93, y: 47, delay: 450, labelSide: 'below' },
  { id: 'photo-1507003211169-0a1dd7228f2d', label: 'Hired at Instacart', x: 70, y: 90, delay: 600, labelSide: 'below' },
];

function OrbitPerson({ id, label, x, y, delay, labelSide }) {
  return (
    <div
      className="absolute z-20 w-max -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div className="relative animate-float-in" style={{ animationDelay: `${delay}ms` }}>
        <img
          src={portrait(id, 160)}
          alt=""
          width="80"
          height="80"
          loading="lazy"
          decoding="async"
          className="size-11 max-w-none rounded-full object-cover shadow-raised ring-[3px] ring-surface outline outline-1 outline-offset-[3px] outline-line-strong sm:size-14"
        />
        <span
          className={cx(
            'absolute hidden whitespace-nowrap rounded-md bg-surface px-2 py-1 sm:block text-[11px] font-medium text-ink shadow-raised sm:text-[12px]',
            labelSide === 'right'
              ? 'left-[70%] top-[78%]'
              : 'left-1/2 top-[calc(100%+8px)] -translate-x-1/2',
          )}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

function OrbitCard({ className = '', delay = 0, children }) {
  return (
    <div
      className={cx(
        'absolute z-20 flex animate-float-in items-center gap-2.5 rounded-xl bg-surface p-2.5 pr-3.5 shadow-pop sm:gap-3 sm:p-3 sm:pr-4',
        className,
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function CompanyTile({ letter, tone = 'ink' }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-[14px] font-bold shadow-card sm:size-9',
        tone === 'ink' ? 'bg-ink text-white' : 'bg-surface text-accent-ink',
      )}
    >
      {letter}
    </span>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[500px] lg:mr-0">
      {/* Concentric orbits */}
      <div aria-hidden="true" className="absolute inset-0 rounded-full border border-line-strong" />
      <div
        aria-hidden="true"
        className="absolute inset-[13%] rounded-full border border-dashed border-line-strong"
      />
      <div aria-hidden="true" className="absolute inset-[22%] rounded-full bg-accent/[0.09]" />
      <div aria-hidden="true" className="absolute inset-[28%] rounded-full bg-surface/80" />

      {/* The specialist at the center */}
      <div className="absolute inset-[31%] z-10 animate-float-in rounded-full bg-surface p-1.5 shadow-raised ring-[3px] ring-accent">
        <img
          src={portrait('photo-1573497019940-1c28c88b4f3e', 480)}
          alt="Sarah Jenkins, a JobShow Job Specialist"
          width="480"
          height="480"
          fetchPriority="high"
          decoding="async"
          className="size-full rounded-full object-cover"
        />
        <span className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[11px] font-medium text-white shadow-raised sm:text-[12px]">
          Your specialist
        </span>
      </div>

      {ORBIT_PEOPLE.map((p) => (
        <OrbitPerson key={p.id} {...p} />
      ))}

      {/* Employer response */}
      <OrbitCard delay={750} className="right-[-2%] top-[2%] sm:right-[-6%] sm:top-[14%]">
        <CompanyTile letter="S" />
        <p className="max-w-[128px] text-[12px] font-medium leading-snug text-ink sm:max-w-[150px] sm:text-[13.5px]">
          Stripe responded to your application
        </p>
      </OrbitCard>

      {/* Interview invite */}
      <OrbitCard delay={900} className="left-[-4%] top-[76%] sm:left-[-8%] sm:top-[58%]">
        <CompanyTile letter="M" tone="accent" />
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold text-ink sm:text-[14px]">Product Ops Lead</p>
          <p className="text-[11px] text-ink-2 sm:text-[12px]">Meta</p>
          <p className="mt-0.5 text-[11.5px] font-medium text-accent-ink sm:text-[12.5px]">You were invited</p>
        </div>
      </OrbitCard>

    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-6 pt-10 sm:pt-16 lg:pt-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        <div className="text-center lg:text-left">
          <Eyebrow className="mb-5">The Interview Accelerator</Eyebrow>
          <h1 className="display text-[42px] font-semibold leading-[1.04] text-ink sm:text-[58px] lg:text-[54px] xl:text-[60px]">
            Confirmed{' '}
            <span className="relative inline-block whitespace-nowrap">
              interviews,
              <Scribble />
            </span>{' '}
            <span className="text-ink-2">not more applications.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-[16px] leading-relaxed text-ink-2 sm:text-[17px] lg:mx-0">
            A dedicated human specialist rebuilds your resume, applies to tailored roles every day, and preps you for
            each interview they land. You follow every step in one portal.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button variant="primary" size="lg" to={ROUTES.accelerator} state={FUNNEL} className="w-full sm:w-auto">
              Apply for the Accelerator <ArrowRight />
            </Button>
            <Button size="lg" to={ROUTES.home} state={{ anchor: 'framework-section' }} className="w-full sm:w-auto">
              See how it works
            </Button>
          </div>
        </div>

        <HeroVisual />
      </div>

      {/* Where clients landed interviews */}
      <div className="mx-auto mt-16 max-w-6xl px-5 sm:mt-20 sm:px-8">
        <div className="border-t border-line pt-8">
        <p className="text-center text-[13px] text-ink-2 lg:text-left">Clients have landed interviews at</p>
        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 lg:justify-between">
          {LANDED_AT.map((name) => (
            <li key={name} className="display text-[20px] font-semibold tracking-[-0.02em] text-ink/35">
              {name}
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Framework                                                           */
/* ------------------------------------------------------------------ */
function Step({ n, title, children, preview }) {
  return (
    <Card as="article" className="flex flex-col overflow-hidden">
      <div className="flex h-48 items-center justify-center border-b border-line bg-subtle/60 p-6">
        <div className="w-full max-w-[280px] rounded-xl bg-surface p-4 shadow-raised">{preview}</div>
      </div>
      <div className="p-6 sm:p-7">
        <p className="tabular text-[12.5px] font-medium text-accent-ink">Step {n}</p>
        <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em] text-ink">{title}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{children}</p>
      </div>
    </Card>
  );
}

function Framework() {
  return (
    <section id="framework-section" className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-14 max-w-xl text-center">
          <Eyebrow className="mb-4">How it works</Eyebrow>
          <h2 className="display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[44px]">
            Built around what actually gets interviews
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            A dedicated person runs every step for you. No automated mass-applying.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <Step
            n={1}
            title="Resume and profile calibration"
            preview={
              <>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-ink">Resume</span>
                  <Badge tone="success">ATS ready</Badge>
                </div>
                <div className="space-y-2" aria-hidden="true">
                  <div className="h-1.5 w-3/4 rounded-full bg-ink/[0.09]" />
                  <div className="h-1.5 w-full rounded-full bg-ink/[0.06]" />
                  <div className="h-1.5 w-5/6 rounded-full bg-accent/30" />
                </div>
                <p className="mt-4 border-t border-line pt-3 text-[12px] text-ink-2">2 tailored versions created</p>
              </>
            }
          >
            We audit your experience, agree your target roles, and rebuild your resume into ATS-tuned versions recruiters
            can scan in seconds.
          </Step>

          <Step
            n={2}
            title="Your specialist applies daily"
            preview={
              <>
                <div className="flex items-center gap-3">
                  <Avatar
                    src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=96&q=80"
                    name="Sarah Jenkins"
                    size="sm"
                  />
                  <div>
                    <p className="text-[13px] font-semibold text-ink">Sarah Jenkins</p>
                    <p className="text-[12px] text-ink-2">Job Specialist</p>
                  </div>
                </div>
                <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
                  {[
                    ['12', 'Today'],
                    ['48', 'Total'],
                    ['100%', 'Tailored'],
                  ].map(([n, l]) => (
                    <div key={l} className="flex flex-col-reverse rounded-lg bg-subtle py-2">
                      <dt className="text-[11px] text-ink-2">{l}</dt>
                      <dd className="tabular text-[13.5px] font-semibold text-ink">{n}</dd>
                    </div>
                  ))}
                </dl>
              </>
            }
          >
            Once you are onboarded, your specialist finds high-fit roles, writes custom cover letters and submits
            applications every day.
          </Step>

          <Step
            n={3}
            title="Track everything in real time"
            preview={
              <ul className="space-y-2.5 text-[12.5px]">
                {[
                  ['Stripe · Senior Ops', 'Interview', 'success'],
                  ['Meta · Product Ops', 'Response', 'accent'],
                  ['Linear · Operations', 'Submitted', 'neutral'],
                ].map(([label, status, tone]) => (
                  <li key={label} className="flex items-center justify-between gap-2">
                    <span className="truncate font-medium text-ink">{label}</span>
                    <Badge tone={tone}>{status}</Badge>
                  </li>
                ))}
              </ul>
            }
          >
            Every application, employer reply and confirmed interview shows up in your Client Portal as it happens.
          </Step>

          <Step
            n={4}
            title="Prep, debrief, improve"
            preview={
              <>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[12.5px] font-semibold text-ink">Debrief</span>
                  <span className="inline-flex items-center gap-1 text-[12px] text-ink-2">
                    <Calendar className="size-3.5" /> Round 2
                  </span>
                </div>
                <p className="text-[12.5px] leading-relaxed text-ink-2">
                  “Strong alignment on cross-functional metrics. Follow-up sent to the hiring lead.”
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[12px]">
                  <span className="text-ink-2">Confidence 5/5</span>
                  <span className="font-medium text-success">Advancing</span>
                </div>
              </>
            }
          >
            Get a prep brief before every call, then log how it went so your specialist can sharpen the follow-up.
          </Step>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */
function Testimonials() {
  const [index, setIndex] = useState(0);
  const cs = CASE_STUDIES[index];
  const items = CASE_STUDIES.map((c, i) => ({ id: String(i), label: c.tab }));

  return (
    <section className="border-t border-line bg-surface px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="display mb-10 text-center text-[32px] font-semibold leading-[1.08] text-ink sm:text-[44px]">
          What clients say
        </h2>

        <Tabs
          items={items}
          value={String(index)}
          onChange={(id) => setIndex(Number(id))}
          idBase="story"
          label="Client stories"
          size="sm"
          className="mb-12 [&_[role=tablist]]:justify-start sm:[&_[role=tablist]]:justify-center"
        />

        <div
          key={index}
          id={`story-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`story-tab-${index}`}
          className="grid animate-fade-in grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14"
        >
          <figure className="md:col-span-7">
            <blockquote className="display text-[22px] font-medium leading-[1.35] tracking-[-0.02em] text-ink sm:text-[28px]">
              “{cs.quote}”
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3.5">
              <Avatar src={cs.avatar} name={cs.author} size="md" />
              <div>
                <p className="text-[14px] font-semibold text-ink">{cs.author}</p>
                <p className="text-[13px] text-ink-2">{cs.role}</p>
              </div>
            </figcaption>
          </figure>

          <div className="md:col-span-5">
            <div className="flex aspect-[5/4] flex-col justify-between rounded-2xl bg-ink p-7 text-white sm:p-8">
              <div>
                <p className="font-logo text-[22px] font-bold uppercase tracking-wide sm:text-[26px]">{cs.cardLabel}</p>
                <p className="mt-1 text-[13px] text-white/60">{cs.cardSub}</p>
              </div>
              <div>
                <p className="display tabular text-[44px] font-semibold leading-none text-[#FF9C6B] sm:text-[52px]">
                  {cs.metric}
                </p>
                <p className="mt-2 text-[14px] text-white/75">{cs.metricDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */
function Packages() {
  return (
    <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto mb-12 max-w-xl text-center">
          <Eyebrow className="mb-4">Packages</Eyebrow>
          <h2 className="display text-[32px] font-semibold leading-[1.08] text-ink sm:text-[44px]">
            One payment. Guaranteed interviews.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Pick how many interviews you want. We keep applying until you get them.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <Card
              key={pkg.id}
              className={cx('flex flex-col p-6 sm:p-7', pkg.featured && '!shadow-[0_0_0_2px_#111110,0_8px_24px_-8px_rgb(17_17_16/0.18)]')}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[15px] font-semibold text-ink">{pkg.name}</h3>
                {pkg.featured && <Badge tone="accent">{pkg.badge}</Badge>}
              </div>
              <p className="mt-5 flex items-baseline gap-1.5">
                <span className="display tabular text-[40px] font-semibold leading-none text-ink">${pkg.price}</span>
                <span className="text-[13.5px] text-ink-2">one-time</span>
              </p>
              <p className="mt-4 flex items-center gap-2 text-[14px] font-medium text-ink">
                <Check className="size-4 text-accent-ink" strokeWidth={2} />
                {pkg.quota} guaranteed interviews
              </p>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{pkg.description}</p>
              <Button
                variant={pkg.featured ? 'primary' : 'secondary'}
                size="lg"
                to={ROUTES.accelerator}
                state={{ anchor: 'accelerator-funnel', packageId: pkg.id }}
                className="mt-7 w-full"
              >
                Choose {pkg.name}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ + closing CTA                                                   */
/* ------------------------------------------------------------------ */
function FaqItem({ question, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center justify-between gap-6 rounded-md py-5 text-left text-[15px] font-medium text-ink"
        >
          <span>{question}</span>
          <span
            className={cx(
              'inline-flex size-7 shrink-0 items-center justify-center rounded-full text-ink-2 transition-[transform,background-color,color] duration-200 ease-out group-hover:bg-ink/[0.05] group-hover:text-ink',
              open && 'rotate-45',
            )}
          >
            <Plus />
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className={cx(
          'grid transition-[grid-template-rows,opacity] duration-300 ease-out',
          open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
        inert={open ? undefined : true}
      >
        <div className="overflow-hidden">
          <div className="max-w-2xl pb-5 pr-10 text-[14.5px] leading-relaxed text-ink-2">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Faq() {
  return (
    <section className="border-t border-line px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 className="display mb-10 text-center text-[30px] font-semibold text-ink sm:text-[40px]">Common questions</h2>

        <div className="divide-y divide-line border-y border-line">
          <FaqItem question="What happens right after I apply?">
            Your profile goes straight into our Client Management System. Within 24 hours a dedicated Job Specialist is
            assigned to finish your ATS resume revamp and start daily targeted applications.
          </FaqItem>
          <FaqItem question="How do I track applications and interview invites?">
            Every client gets live access to the JobShow Client Portal. It logs each application, employer response,
            confirmed interview, prep brief and post-interview debrief.
          </FaqItem>
          <FaqItem question="What if I don’t reach my guaranteed interviews?">
            Your specialist keeps applying, free of charge, until your package’s interview quota is met.
          </FaqItem>
        </div>

        <div className="mt-20 rounded-2xl bg-surface px-6 py-12 text-center shadow-card sm:px-12">
          <h2 className="display text-[26px] font-semibold text-ink sm:text-[34px]">Ready to hand off your job search?</h2>
          <p className="mx-auto mt-2 max-w-md text-[15px] text-ink-2">
            Applying takes about three minutes. Your specialist starts within a day.
          </p>
          <Button variant="primary" size="lg" to={ROUTES.accelerator} state={FUNNEL} className="mt-7">
            Apply for the Accelerator <ArrowRight />
          </Button>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Framework />
      <Testimonials />
      <Packages />
      <Faq />
    </>
  );
}
