import { useState } from 'react';
import { ACADEMY_FEE, ACADEMY_PROGRAMS } from '../data/services';
import { formatPrice } from '../data/packages';
import { useToast } from '../context/ToastContext';
import { CheckboxField, SelectField, TextAreaField, TextField } from '../components/Field';
import { ArrowRight, Check, CheckCircle } from '../components/icons';
import { Button, Card, PageIntro, cx } from '../components/ui';

const DESCRIBES = ['Student', 'Job Seeker', 'Employee', 'Entrepreneur', 'Startup Founder', 'Business Owner', 'Career Changer', 'Other'];
const EXPERIENCE = ['0-1', '2-5', '6-10', '10+'];
const GOALS = ['Get a job', 'Get more interviews', 'Career growth', 'Start a business', 'Grow my business', 'Leadership development', 'Financial literacy', 'Other'];
const COMMITMENTS = ['Attend every session', 'Complete assignments', 'Participate in discussions', 'Apply what I learn'];
const SCHEDULES = ['Weekday evenings', 'Weekend mornings', 'Saturday afternoons'];
const PAYMENT = ['Credit card', 'Debit card', 'Zelle', 'Cash App', 'PayPal'];
const HEARD = ['YouTube', 'TikTok', 'LinkedIn', 'Facebook', 'Instagram', 'Friend', 'Employer', 'Radio', 'Other'];

/** Single-choice pill group (radio semantics). */
function ChoiceGroup({ label, options, value, onChange, className = '' }) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 text-[13px] font-medium text-ink">{label}</legend>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => onChange(o)}
              className={cx(
                'tabular inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13.5px] font-medium transition-[background-color,border-color,color] duration-150',
                on ? 'border-ink bg-ink text-white' : 'border-line-input bg-surface text-ink hover:border-ink/40',
              )}
            >
              {on && <Check className="size-3.5" strokeWidth={2.5} />}
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Multi-choice pill group (checkbox semantics). */
function MultiGroup({ label, options, values, onToggle }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-medium text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = values.includes(o);
          return (
            <button
              key={o}
              type="button"
              role="checkbox"
              aria-checked={on}
              onClick={() => onToggle(o)}
              className={cx(
                'inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-[13.5px] font-medium transition-[background-color,border-color,color] duration-150',
                on ? 'border-accent bg-accent-soft text-accent-ink' : 'border-line-input bg-surface text-ink hover:border-ink/40',
              )}
            >
              {on && <Check className="size-3.5" strokeWidth={2.5} />}
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function Block({ title, children }) {
  return (
    <Card className="p-6 sm:p-8">
      <h2 className="mb-5 text-[16px] font-semibold text-ink">{title}</h2>
      <div className="space-y-5">{children}</div>
    </Card>
  );
}

export default function AcademyApply() {
  const showToast = useToast();
  const [done, setDone] = useState(false);
  const [f, setF] = useState({
    program: ACADEMY_PROGRAMS[0],
    describes: 'Job Seeker',
    experience: '2-5',
    goals: [],
    schedule: SCHEDULES[0],
    payment: PAYMENT[0],
    serious: '8',
    heard: HEARD[0],
  });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v?.target ? v.target.value : v }));
  const toggleGoal = (g) => setF((s) => ({ ...s, goals: s.goals.includes(g) ? s.goals.filter((x) => x !== g) : [...s.goals, g] }));

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    window.scrollTo({ top: 0 });
    showToast('Application received. Check your email for payment and your welcome package.');
  };

  if (done) {
    return (
      <section className="px-5 py-24 sm:px-8">
        <Card className="mx-auto flex max-w-lg animate-step-in flex-col items-center px-6 py-14 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-success-soft text-success">
            <CheckCircle className="size-6" />
          </span>
          <h1 className="display mt-5 text-[26px] font-semibold text-ink">Application received</h1>
          <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink-2">
            Thanks for applying to the {f.program}. We’ll email you how to pay the {formatPrice(ACADEMY_FEE)} program fee by{' '}
            {f.payment.toLowerCase()} and send your welcome package.
          </p>
          <Button variant="primary" to="/academy" className="mt-8">
            Back to the Academy
          </Button>
        </Card>
      </section>
    );
  }

  return (
    <>
      <PageIntro tag="JobShow Academy" title="Apply to the Career & Business Accelerator">
        Complete the application, confirm your payment and get your full welcome package to start the program.
      </PageIntro>

      <section className="px-5 pb-20 sm:px-8">
        <form onSubmit={submit} className="mx-auto max-w-3xl space-y-5">
          <Block title="Personal information">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="First name" required autoComplete="given-name" />
              <TextField label="Last name" required autoComplete="family-name" />
              <TextField label="Email" type="email" required autoComplete="email" />
              <TextField label="Phone number" type="tel" required autoComplete="tel" />
              <TextField label="City" required autoComplete="address-level2" />
              <TextField label="State or country" required autoComplete="country-name" />
            </div>
          </Block>

          <Block title="Program">
            <SelectField label="Which program are you applying for?" value={f.program} onChange={set('program')}>
              {ACADEMY_PROGRAMS.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </SelectField>
          </Block>

          <Block title="About you">
            <SelectField label="What best describes you?" value={f.describes} onChange={set('describes')}>
              {DESCRIBES.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </SelectField>
            <TextField label="Current occupation" optional />
            <ChoiceGroup label="Years of experience" options={EXPERIENCE} value={f.experience} onChange={set('experience')} />
          </Block>

          <Block title="Your goals">
            <MultiGroup label="Why are you joining JobShow Academy?" options={GOALS} values={f.goals} onToggle={toggleGoal} />
            <TextAreaField label="What is your biggest challenge right now?" required rows={3} />
            <TextAreaField label="What outcome do you hope to achieve in the next 90 days?" required rows={3} />
          </Block>

          <Block title="Commitment">
            <p className="-mt-2 text-[14px] text-ink-2">This program requires commitment. I agree to:</p>
            <div className="space-y-3">
              {COMMITMENTS.map((c) => (
                <CheckboxField key={c} label={c} required messages={{ valueMissing: 'Please confirm this commitment.' }}>
                  {c}
                </CheckboxField>
              ))}
            </div>
            <ChoiceGroup label="Preferred schedule" options={SCHEDULES} value={f.schedule} onChange={set('schedule')} />
          </Block>

          <Block title="Payment">
            <div className="flex items-baseline justify-between rounded-lg bg-subtle/70 px-4 py-3">
              <span className="text-[14px] text-ink-2">One-time program fee</span>
              <span className="display tabular text-[22px] font-semibold text-ink">{formatPrice(ACADEMY_FEE)}</span>
            </div>
            <SelectField
              label="Preferred payment method"
              hint="We’ll send payment instructions by email. No card details are collected here."
              value={f.payment}
              onChange={set('payment')}
            >
              {PAYMENT.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </SelectField>
          </Block>

          <Block title="A few more questions">
            <ChoiceGroup
              label="On a scale of 1 to 10, how serious are you about changing your future?"
              options={Array.from({ length: 10 }, (_, i) => String(i + 1))}
              value={f.serious}
              onChange={set('serious')}
            />
            <SelectField label="How did you hear about JobShow Academy?" value={f.heard} onChange={set('heard')}>
              {HEARD.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </SelectField>
          </Block>

          <Card className="space-y-5 p-6 sm:p-8">
            <CheckboxField label="Agreement" required messages={{ valueMissing: 'Please accept the agreement to apply.' }}>
              I understand that JobShow Academy provides education, coaching and career or business development
              strategies, and that results depend on my effort and implementation.
            </CheckboxField>
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              Apply to JobShow Academy <ArrowRight />
            </Button>
          </Card>
        </form>
      </section>
    </>
  );
}
