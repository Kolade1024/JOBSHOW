import { EXAMOS } from '../data/services';
import { useToast } from '../context/ToastContext';
import { TextField } from '../components/Field';
import { FeatureGrid, Section } from '../components/sections';
import { ArrowRight, ClipboardCheck } from '../components/icons';
import { Button, Card, Eyebrow } from '../components/ui';

const FEATURES = [
  ['Realistic practice exams', 'Questions and timing modelled on the real test.'],
  ['Readiness score', 'See how prepared you are before you book test day.'],
  ['Knowledge gaps', 'Pinpoint the topics to study next.'],
  ['Confidence', 'Walk in having already done it.'],
];

export default function Exams() {
  const showToast = useToast();
  const submit = (e) => {
    e.preventDefault();
    showToast('ExamOS sign-in isn’t connected in this preview.', { tone: 'info' });
  };

  return (
    <Section rule={false}>
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
            <ClipboardCheck className="size-5" />
          </span>
          <Eyebrow className="mb-3 mt-6 block">ExamOS</Eyebrow>
          <h1 className="display text-[36px] font-semibold leading-[1.05] text-ink sm:text-[48px]">Be ready before test day</h1>
          <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-ink-2">{EXAMOS.pitch}</p>
          <div className="mt-10">
            <FeatureGrid items={FEATURES} />
          </div>
        </div>

        <Card className="p-6 sm:p-8">
          <h2 className="text-[18px] font-semibold text-ink">Log in to ExamOS</h2>
          <p className="mt-1 text-[14px] text-ink-2">Welcome back. Enter your details to continue.</p>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <TextField label="Email" type="email" required autoComplete="email" />
            <TextField label="Password" type="password" required autoComplete="current-password" />
            <Button type="submit" variant="primary" size="lg" className="w-full">
              Continue <ArrowRight />
            </Button>
          </form>
          <p className="mt-5 text-center text-[13.5px] text-ink-2">
            Don’t have an account?{' '}
            <button type="button" onClick={submit} className="font-medium text-accent-ink hover:text-ink">
              Sign up
            </button>
          </p>
        </Card>
      </div>
    </Section>
  );
}
