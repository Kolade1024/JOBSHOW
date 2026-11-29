import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ACCELERATOR_STEPS, PACKAGES, PACKAGE_SELECT_ORDER, formatPrice, getPackage, packageLabel } from '../data/packages';
import { useClients } from '../context/ClientsContext';
import { useToast } from '../context/ToastContext';
import { ROUTES, scrollBehavior, useGo } from '../lib/navigation';
import { CheckboxField, SelectField, TextField } from '../components/Field';
import { ArrowLeft, ArrowRight, Check, CheckCircle, Clock, FileText, Lock, Shield, Target } from '../components/icons';
import { Badge, Button, Card, Eyebrow, PageIntro, cx } from '../components/ui';

/* ------------------------------------------------------------------ */
/* Packages                                                            */
/* ------------------------------------------------------------------ */
function PackageCard({ pkg, selected, onSelect }) {
  return (
    <Card
      className={cx(
        'relative flex flex-col p-6 transition-shadow duration-200 sm:p-7',
        selected ? '!shadow-[0_0_0_2px_#111110,0_8px_24px_-8px_rgb(17_17_16/0.18)]' : 'hover:shadow-raised',
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[15px] font-semibold text-ink">{pkg.name}</h3>
        {pkg.featured ? <Badge tone="accent">{pkg.badge}</Badge> : <Badge>{pkg.badge}</Badge>}
      </div>
      <p className="mt-5 flex items-baseline gap-1.5">
        <span className="display tabular text-[40px] font-semibold leading-none text-ink">{formatPrice(pkg.price)}</span>
        <span className="text-[13.5px] text-ink-2">one-time</span>
      </p>
      <p className="mt-3 text-[14px] leading-relaxed text-ink-2">{pkg.description}</p>

      <ul className="mt-6 space-y-2.5 border-t border-line pt-6 text-[14px] text-ink">
        {pkg.features.map((f, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <Button
        variant={selected || pkg.featured ? 'primary' : 'secondary'}
        size="lg"
        aria-pressed={PACKAGES.length > 1 ? selected : undefined}
        onClick={() => onSelect(pkg.id)}
        className="mt-8 w-full"
      >
        {selected ? (
          <>
            Start my job search <ArrowRight />
          </>
        ) : (
          `Choose ${pkg.name}`
        )}
      </Button>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Stepper                                                             */
/* ------------------------------------------------------------------ */
const STEPS = ['Profile', 'Agreement', 'Payment'];

function Stepper({ step, onStep }) {
  return (
    <ol className="mb-8 flex items-center gap-2" aria-label="Enrollment progress">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const current = n === step;
        const done = n < step;
        const content = (
          <>
            <span
              className={cx(
                'tabular inline-flex size-6 items-center justify-center rounded-full text-[12px] font-semibold transition-colors duration-200',
                done && 'bg-ink text-white',
                current && 'bg-accent text-white',
                !done && !current && 'bg-subtle text-ink-2',
              )}
            >
              {done ? <Check className="size-3.5" strokeWidth={2.5} /> : n}
            </span>
            <span
              className={cx(
                'text-[13.5px] font-medium',
                current || done ? 'text-ink' : 'text-ink-2',
                !current && 'sr-only sm:not-sr-only',
              )}
            >
              {label}
            </span>
          </>
        );
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none" aria-current={current ? 'step' : undefined}>
            {done ? (
              <button
                type="button"
                onClick={() => onStep(n)}
                className="-m-1 flex items-center gap-2 rounded-lg p-1 transition-colors hover:bg-ink/[0.04]"
                aria-label={`Back to ${label}`}
              >
                {content}
              </button>
            ) : (
              <span className="flex items-center gap-2">{content}</span>
            )}
            {n < STEPS.length && (
              <span aria-hidden="true" className="relative h-px flex-1 overflow-hidden bg-line-strong">
                <span
                  className={cx(
                    'absolute inset-0 origin-left bg-ink transition-transform duration-300 ease-out',
                    done ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Funnel                                                              */
/* ------------------------------------------------------------------ */
const EMPTY_PROFILE = { name: '', email: '', role: '', location: '' };

function SummaryRow({ label, children, onEdit }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p className="text-[12.5px] text-ink-2">{label}</p>
        <div className="mt-0.5 text-[14px] text-ink">{children}</div>
      </div>
      {onEdit && (
        <Button variant="link" size="sm" onClick={onEdit} className="shrink-0 text-[13px]">
          Edit
        </Button>
      )}
    </div>
  );
}

function EnrollmentFunnel({ step, setStep, packageId, setPackageId }) {
  const go = useGo();
  const showToast = useToast();
  const { enrollClient } = useClients();
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [assessed, setAssessed] = useState(false);
  const [consents, setConsents] = useState({ authorize: true, guarantee: true });
  const [signature, setSignature] = useState('');

  const pkg = getPackage(packageId);
  const setField = (key) => (e) => setProfile((p) => ({ ...p, [key]: e.target.value }));

  const runAssessment = () => {
    setAssessed(true);
    showToast('Resume assessment complete.');
  };

  const complete = (e) => {
    e.preventDefault();
    const name = profile.name.trim();
    enrollClient({
      name,
      email: profile.email.trim(),
      role: profile.role.trim(),
      location: profile.location.trim(),
      packageId,
    });
    showToast(`${name} is enrolled. Assign them a specialist to get started.`);
    setProfile(EMPTY_PROFILE);
    setAssessed(false);
    setSignature('');
    setStep(1);
    go(ROUTES.cms);
  };

  const fileName = `${(profile.name.trim() || 'Candidate').replace(/\s+/g, '_')}_Resume.pdf`;

  return (
    <Card className="p-5 sm:p-8">
      <div className="mb-6 flex items-center justify-between gap-3 rounded-lg bg-subtle/70 px-3.5 py-2.5 text-[13.5px]">
        <p className="min-w-0 truncate text-ink-2">
          <span className="font-medium text-ink">{pkg.name}</span> · {formatPrice(pkg.price)} · until {pkg.quota} interviews
        </p>
        {PACKAGES.length > 1 && <Button
          variant="link"
          size="sm"
          className="shrink-0 text-[13px]"
          onClick={() =>
            document.getElementById('packages-anchor')?.scrollIntoView({ behavior: scrollBehavior() })
          }
        >
          Change
        </Button>}
      </div>
      <Stepper step={step} onStep={setStep} />

      {step === 1 && (
        <form key="s1" onSubmit={(e) => (e.preventDefault(), setStep(2))} className="animate-step-in space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <TextField label="Full name" required autoComplete="name" value={profile.name} onChange={setField('name')} placeholder="Jordan Taylor" />
            <TextField label="Email" type="email" required autoComplete="email" value={profile.email} onChange={setField('email')} placeholder="jordan@example.com" />
            <TextField label="Target roles" required value={profile.role} onChange={setField('role')} placeholder="Product Manager, Program Lead" />
            <TextField label="Preferred location" required value={profile.location} onChange={setField('location')} placeholder="Remote, London or Lagos" />
          </div>

          <div
            className={cx(
              'flex flex-col gap-3 rounded-xl border p-4 transition-colors duration-200 sm:flex-row sm:items-center sm:justify-between',
              assessed ? 'border-success/25 bg-success-soft/60' : 'border-dashed border-line-input',
            )}
          >
            <div className="flex items-start gap-3">
              <span
                className={cx(
                  'inline-flex size-9 shrink-0 items-center justify-center rounded-lg',
                  assessed ? 'bg-success text-white' : 'bg-subtle text-ink-2',
                )}
              >
                {assessed ? <CheckCircle className="size-[18px]" /> : <FileText className="size-[18px]" />}
              </span>
              <div className="min-w-0" aria-live="polite">
                <p className="truncate text-[13.5px] font-medium text-ink">
                  {assessed ? fileName : 'Resume assessment'}
                </p>
                <p className="text-[12.5px] leading-relaxed text-ink-2">
                  {assessed
                    ? 'Strong match with your target roles. We will create two ATS-tuned versions once you enroll.'
                    : 'Optional. Attach a PDF or DOCX for an instant ATS readiness check.'}
                </p>
              </div>
            </div>
            <Button size="sm" onClick={runAssessment} className="shrink-0 self-start sm:self-center">
              {assessed ? 'Run again' : 'Attach and assess'}
            </Button>
          </div>

          <div className="flex justify-end border-t border-line pt-5">
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              Continue to agreement <ArrowRight />
            </Button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form key="s2" onSubmit={(e) => (e.preventDefault(), setStep(3))} className="animate-step-in space-y-5">
          {PACKAGES.length > 1 && <SelectField label="Package" value={packageId} onChange={(e) => setPackageId(e.target.value)}>
            {PACKAGE_SELECT_ORDER.map((id) => {
              const p = getPackage(id);
              return (
                <option key={id} value={id}>
                  {packageLabel(p)} · {p.quota} guaranteed interviews
                </option>
              );
            })}
          </SelectField>}

          <fieldset className="space-y-3.5 rounded-xl bg-subtle/70 p-4 sm:p-5">
            <legend className="sr-only">Service agreement</legend>
            <p className="text-[13.5px] font-semibold text-ink">Service agreement</p>
            <CheckboxField
              label="Authorization"
              required
              checked={consents.authorize}
              onChange={(e) => setConsents((c) => ({ ...c, authorize: e.target.checked }))}
              messages={{ valueMissing: 'We need your authorization to apply on your behalf.' }}
            >
              I authorize my JobShow specialist to tailor my resume and cover letters and to submit applications on my
              behalf for approved roles.
            </CheckboxField>
            <CheckboxField
              label="Guarantee terms"
              required
              checked={consents.guarantee}
              onChange={(e) => setConsents((c) => ({ ...c, guarantee: e.target.checked }))}
              messages={{ valueMissing: 'Accept the guarantee terms to continue.' }}
            >
              I agree to the Interview Guarantee Terms, including replying promptly to interview invitations logged in my
              Client Portal.
            </CheckboxField>
          </fieldset>

          <TextField
            label="Signature"
            hint="Type your full name to sign."
            required
            autoComplete="name"
            value={signature}
            onChange={(e) => setSignature(e.target.value)}
            placeholder={profile.name.trim() || 'Your full name'}
            messages={{ valueMissing: 'Type your full name to sign the agreement.' }}
            inputClassName="font-medium italic"
          />

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>
              <ArrowLeft /> Back
            </Button>
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              Continue to payment <ArrowRight />
            </Button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form key="s3" onSubmit={complete} className="animate-step-in space-y-5">
          <div className="divide-y divide-line rounded-xl border border-line px-4 sm:px-5">
            <SummaryRow label="Package" onEdit={() => setStep(2)}>
              <span className="font-medium">{pkg.name}</span>
              <span className="text-ink-2"> · {pkg.quota} guaranteed interviews</span>
            </SummaryRow>
            <SummaryRow label="Applicant" onEdit={() => setStep(1)}>
              <span className="font-medium">{profile.name || 'Applicant'}</span>
              <span className="text-ink-2"> · {profile.role || 'Target role'}</span>
            </SummaryRow>
            <div className="flex items-baseline justify-between py-3.5">
              <span className="text-[13.5px] font-medium text-ink">Total due today</span>
              <span className="display tabular text-[24px] font-semibold text-ink">{formatPrice(pkg.price)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-subtle/70 px-4 py-3.5 text-[13.5px]">
            <span className="flex items-center gap-3">
              <span className="rounded-md bg-surface px-1.5 py-0.5 text-[11px] font-semibold tracking-wide text-ink shadow-card">
                CARD
              </span>
              <span className="tabular font-medium text-ink">•••• 4242</span>
            </span>
            <span className="flex items-center gap-1.5 text-[12.5px] text-ink-2">
              <Lock className="size-3.5" /> Encrypted
            </span>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <Button variant="ghost" onClick={() => setStep(2)}>
              <ArrowLeft /> Back
            </Button>
            <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
              <Lock /> Pay {formatPrice(pkg.price)} and enroll
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
const ASSURANCES = [
  { icon: Clock, title: 'Resume in 2 business days', body: 'A Resume Specialist revamps and ATS-optimises your resume first.' },
  { icon: Target, title: 'Runs until 3 interviews', body: 'We keep applying every weekday until you reach three interviews.' },
  { icon: Shield, title: 'Strictly confidential', body: 'Your files are encrypted and only used for roles you approve.' },
];

export default function Accelerator() {
  const showToast = useToast();
  const [step, setStep] = useState(1);
  const { state } = useLocation();
  // A package chosen elsewhere (e.g. the home page) arrives preselected.
  const [packageId, setPackageId] = useState(() =>
    PACKAGES.some((p) => p.id === state?.packageId) ? state.packageId : PACKAGES[0].id,
  );

  const selectPackage = (id) => {
    setPackageId(id);
    setStep(1);
    document.getElementById('accelerator-funnel')?.scrollIntoView({ behavior: scrollBehavior() });
    if (PACKAGES.length > 1) showToast(`Selected ${packageLabel(getPackage(id))}.`);
  };

  return (
    <>
      <PageIntro tag="Job Application Accelerator" title="Stop applying. Start interviewing.">
        We optimise your resume, then a dedicated specialist applies to jobs on your behalf every weekday until
        you’ve landed three interviews. Account and career assessment are free.
      </PageIntro>

      <section id="packages-anchor" aria-label="How it works and pricing" className="scroll-mt-20 px-5 pb-20 sm:px-8 sm:pb-24">
        <div className="mx-auto grid max-w-5xl items-start gap-10 md:grid-cols-[1.15fr_1fr]">
          <div>
            <h2 className="text-[17px] font-semibold text-ink">How it works</h2>
            <p className="mt-1 text-[14px] text-ink-2">Five steps from signup to interviews.</p>
            <ol className="mt-6 space-y-5">
              {ACCELERATOR_STEPS.map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="tabular inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-[12.5px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold text-ink">{title}</p>
                    <p className="mt-0.5 text-[14px] leading-relaxed text-ink-2">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:sticky md:top-24">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} selected={pkg.id === packageId} onSelect={selectPackage} />
            ))}
          </div>
        </div>
      </section>

      <section id="accelerator-funnel" className="scroll-mt-16 border-t border-line bg-surface px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <Eyebrow className="mb-3">Enrollment</Eyebrow>
            <h2 className="display text-[30px] font-semibold leading-tight text-ink sm:text-[36px]">
              Apply for the Accelerator
            </h2>
            <p className="mt-2 text-[15px] text-ink-2">
              Takes about three minutes. Your Client Portal is created the moment you finish.
            </p>
          </div>

          <EnrollmentFunnel step={step} setStep={setStep} packageId={packageId} setPackageId={setPackageId} />

          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {ASSURANCES.map(({ icon: IconC, title, body }) => (
              <li key={title}>
                <IconC className="size-[18px] text-accent-ink" />
                <p className="mt-2.5 text-[13.5px] font-semibold text-ink">{title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
