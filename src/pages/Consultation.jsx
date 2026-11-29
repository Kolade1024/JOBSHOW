import { CONSULTATION } from '../data/services';
import { formatPrice } from '../data/packages';
import { TESTIMONIALS } from '../data/site';
import { AcceleratorCTA, FeatureGrid, Section, SectionHeader, TestimonialCard } from '../components/sections';
import { ArrowRight, Check, Clock, Video } from '../components/icons';
import { Badge, Button, Card, PageIntro } from '../components/ui';

const BOOK = '/book/career-coaching-and-strategy';

export default function Consultation() {
  const price = CONSULTATION.price ? formatPrice(CONSULTATION.price) : 'Free';
  return (
    <>
      <PageIntro tag="Career consultation" title="Leave with a clear plan of action">
        Feeling stuck or unsure about your next move? A one-on-one session helps you gain clarity, make confident
        decisions and take practical steps toward meaningful work and income.
      </PageIntro>

      {/* Booking card + outcomes */}
      <Section rule={false} className="!pt-0">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-[1fr_1.1fr]">
          <Card className="flex flex-col p-7 sm:p-8">
            <Badge tone="accent" className="self-start">
              {CONSULTATION.minutes}-minute session
            </Badge>
            <h2 className="mt-4 text-[20px] font-semibold leading-snug tracking-[-0.01em] text-ink">{CONSULTATION.title}</h2>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{CONSULTATION.summary}</p>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-ink-2">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-4" /> {CONSULTATION.minutes} minutes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Video className="size-4" /> Google Meet
              </span>
            </div>
            <p className="display tabular mt-6 text-[36px] font-semibold leading-none text-ink">{price}</p>
            <Button variant="primary" size="lg" to={BOOK} className="mt-auto w-full !mt-8">
              Book a session <ArrowRight />
            </Button>
          </Card>

          <Card className="p-7 sm:p-8">
            <h2 className="text-[15px] font-semibold text-ink">What you get</h2>
            <ul className="mt-4 space-y-3.5 text-[14.5px] text-ink">
              {CONSULTATION.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* Agenda: a real sequence, so the numbers carry meaning */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="How the session works" title="Focused on employers, not motivation">
            This is not therapy or a pep talk. We focus strictly on employer expectations and real-world results.
          </SectionHeader>
          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CONSULTATION.agenda.map(([title, mins, body], i) => (
              <Card as="li" key={title} className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="tabular text-[13px] font-medium text-accent-ink">Step {i + 1}</span>
                  <span className="tabular rounded-full bg-subtle px-2 py-0.5 text-[12px] font-medium text-ink-2">{mins} min</span>
                </div>
                <h3 className="mt-3 text-[17px] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{body}</p>
              </Card>
            ))}
          </ol>
        </div>
      </Section>

      {/* Audience + expectations */}
      <Section>
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="display text-[28px] font-semibold leading-tight text-ink sm:text-[34px]">Who this is for</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">If you don’t know what your next move should be, this is for you.</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {CONSULTATION.audience.map((a) => (
                <li key={a} className="rounded-full bg-surface px-3.5 py-1.5 text-[13.5px] font-medium text-ink shadow-card">
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <FeatureGrid items={CONSULTATION.expectations} />
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="Impact stories" title="Real results from our sessions" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {TESTIMONIALS.slice(0, 2).map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <p className="display mx-auto max-w-2xl text-[22px] font-medium leading-snug text-ink sm:text-[26px]">
              “Your career should not be a guessing game. Let’s build it together.”
            </p>
            <Button variant="primary" size="lg" to={BOOK} className="mt-7">
              Start your journey <ArrowRight />
            </Button>
          </div>
        </div>
      </Section>

      <AcceleratorCTA title="Want us to do the applying too?" />
    </>
  );
}
