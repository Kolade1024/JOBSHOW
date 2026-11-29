import { EMPLOYER } from '../data/services';
import { formatPrice } from '../data/packages';
import { useToast } from '../context/ToastContext';
import { FeatureGrid, Section, SectionHeader } from '../components/sections';
import { ArrowRight, Check, Lock, Shield } from '../components/icons';
import { Badge, Button, Card, PageIntro } from '../components/ui';

const TRUST = [
  ['Global reach', 'Your role reaches candidates across our network.'],
  ['Secure', 'Encrypted Stripe payments.'],
  ['Verified', 'Real talent, no bots.'],
];

export default function Employers() {
  const showToast = useToast();
  const start = () => showToast('Employer sign-up isn’t connected in this preview.', { tone: 'info' });

  return (
    <>
      <PageIntro tag="For employers" title="Hire qualified talent on JobShow">
        Stop waiting for candidates to find you. Post your job to our network and get it in front of the right
        people instantly.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto max-w-5xl">
          <ol className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {EMPLOYER.steps.map(([title, body], i) => (
              <Card as="li" key={title} className="p-6 sm:p-7">
                <span className="tabular text-[13px] font-medium text-accent-ink">Step {i + 1}</span>
                <h2 className="mt-2 text-[17px] font-semibold text-ink">{title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{body}</p>
              </Card>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[1fr_1fr]">
          <div>
            <SectionHeader align="left" eyebrow="Pricing" title="Premium hiring, simple pricing" className="!mb-6">
              No enterprise contracts. One transparent fee puts your job in front of the right talent immediately.
            </SectionHeader>
            <ul className="space-y-2 text-[14px] text-ink-2">
              <li className="flex items-center gap-2">
                <Lock className="size-4 text-ink" /> Secure Stripe payments
              </li>
              <li className="flex items-center gap-2">
                <Shield className="size-4 text-ink" /> Verified employer badge
              </li>
            </ul>
          </div>

          <Card className="p-7 !shadow-[0_0_0_2px_#111110,0_8px_24px_-8px_rgb(17_17_16/0.18)] sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-[15px] font-semibold text-ink">Standard post</h3>
              <Badge tone="accent">Best value</Badge>
            </div>
            <p className="mt-5 flex items-baseline gap-1.5">
              <span className="display tabular text-[44px] font-semibold leading-none text-ink">{formatPrice(EMPLOYER.price)}</span>
              <span className="text-[14px] text-ink-2">per post</span>
            </p>
            <ul className="mt-6 space-y-3 border-t border-line pt-6 text-[14.5px] text-ink">
              {EMPLOYER.benefits.map(([title]) => (
                <li key={title} className="flex items-start gap-3">
                  <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
                  <span>{title}</span>
                </li>
              ))}
            </ul>
            <Button variant="primary" size="lg" className="mt-7 w-full" onClick={start}>
              Create employer account <ArrowRight />
            </Button>
            <p className="mt-3 text-center text-[12.5px] text-ink-2">{EMPLOYER.note}</p>
          </Card>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader title="What every post includes" />
          <FeatureGrid items={EMPLOYER.benefits} />
          <div className="mt-14 grid grid-cols-1 gap-5 border-t border-line pt-10 sm:grid-cols-3">
            {TRUST.map(([t, b]) => (
              <div key={t}>
                <p className="text-[18px] font-semibold text-ink">{t}</p>
                <p className="mt-1 text-[14px] text-ink-2">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
