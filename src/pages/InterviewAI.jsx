import { INTERVIEW_AI } from '../data/services';
import { formatPrice } from '../data/packages';
import { useToast } from '../context/ToastContext';
import { scrollBehavior } from '../lib/navigation';
import { FaqList } from '../components/Faq';
import { FeatureGrid, Section, SectionHeader } from '../components/sections';
import { ArrowRight, Check } from '../components/icons';
import { Badge, Button, Card, PageIntro, cx } from '../components/ui';

export default function InterviewAI() {
  const showToast = useToast();
  const choose = (plan) =>
    showToast(plan.price ? `${plan.name} checkout isn’t connected in this preview.` : 'Free accounts open soon. We’ll email you.', { tone: 'info' });

  return (
    <>
      <PageIntro tag="JobShow InterviewAI" title="Walk into every interview prepared">
        Practise with the questions you are likely to be asked, with prompts grounded in your own CV. Free to start,
        no card needed.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 flex justify-center gap-2">
            <Button variant="primary" size="lg" onClick={() => choose(INTERVIEW_AI.plans[0])}>
              Get started free <ArrowRight />
            </Button>
            <Button
              size="lg"
              href="#pricing"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('pricing')?.scrollIntoView({ behavior: scrollBehavior() });
              }}
            >
              See pricing
            </Button>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INTERVIEW_AI.steps.map(([title, body], i) => (
              <Card as="li" key={title} className="p-6">
                <span className="tabular text-[13px] font-medium text-accent-ink">Step {i + 1}</span>
                <h2 className="mt-2 text-[16px] font-semibold text-ink">{title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{body}</p>
              </Card>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="What you get" title="Preparation that sounds like you" />
          <FeatureGrid items={INTERVIEW_AI.features} columns={3} />
        </div>
      </Section>

      <Section id="pricing">
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="Pricing" title="Start free. Upgrade when interviews are booked." />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {INTERVIEW_AI.plans.map((p) => (
              <Card
                key={p.id}
                className={cx('flex flex-col p-6 sm:p-7', p.featured && '!shadow-[0_0_0_2px_#111110,0_8px_24px_-8px_rgb(17_17_16/0.18)]')}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[15px] font-semibold text-ink">{p.name}</h3>
                  {p.featured && <Badge tone="accent">Most popular</Badge>}
                </div>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="display tabular text-[40px] font-semibold leading-none text-ink">{p.price ? formatPrice(p.price) : 'Free'}</span>
                  <span className="text-[14px] text-ink-2">{p.period}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6 text-[14px] text-ink">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={p.featured ? 'primary' : 'secondary'} size="lg" className="mt-7 w-full" onClick={() => choose(p)}>
                  {p.cta}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeader title="Questions, answered" />
          <FaqList items={INTERVIEW_AI.faq} />
        </div>
      </Section>
    </>
  );
}
