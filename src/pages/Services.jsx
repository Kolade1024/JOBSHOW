import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_SERVICES, CONSULTATION, EMPLOYER, INTERVIEW_AI } from '../data/services';
import { formatPrice } from '../data/packages';
import { TESTIMONIALS, CONTACT } from '../data/site';
import { useToast } from '../context/ToastContext';
import Dialog from '../components/Dialog';
import { TextAreaField, TextField } from '../components/Field';
import { FaqList } from '../components/Faq';
import { AcceleratorCTA, IconTile, Section, SectionHeader, TestimonialCard } from '../components/sections';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ClipboardCheck,
  Compass,
  FileText,
  GraduationCap,
  Mic,
  Target,
  Users,
} from '../components/icons';
import { Badge, Button, Card, PageIntro } from '../components/ui';

const SERVICE_ICONS = { strategy: Compass, outreach: Target, executive: Briefcase, coaching: Users, branding: FileText };

const MORE = [
  {
    to: '/academy',
    icon: GraduationCap,
    title: 'JobShow Academy',
    body: 'Courses and a guided Career & Business Accelerator with coaching, live sessions and assignments.',
    meta: 'Programs from $149.99',
  },
  {
    to: '/interview-ai',
    icon: Mic,
    title: 'InterviewAI',
    body: 'Practise with the questions you are likely to be asked, grounded in your own CV.',
    meta: `Free to start · Pro ${formatPrice(INTERVIEW_AI.plans[1].price)}/mo`,
  },
  {
    to: '/exams',
    icon: ClipboardCheck,
    title: 'ExamOS',
    body: 'Realistic practice exams for certification, licensing, academic and professional tests.',
    meta: 'Practice exams',
  },
  {
    to: '/be-an-employer',
    icon: Briefcase,
    title: 'Hire talent',
    body: 'Post a role to our network and get it in front of qualified candidates instantly.',
    meta: `${formatPrice(EMPLOYER.price)} per post`,
  },
];

const FAQ = [
  [
    'How do I book a one-on-one with you?',
    'Book a session and we will review your job readiness and entrepreneurial skills to map out a clear career path.',
  ],
  [
    'Which service should I start with?',
    'If you are unsure, start with a consultation. If you already know you want interviews, the Job Application Accelerator does the applying for you.',
  ],
  [
    'Do you guarantee a job?',
    'No. JobShow provides training, coaching and career information. We do not act as a recruitment agency or guarantee employment or business outcomes.',
  ],
  ['How do I reach you?', `Email ${CONTACT.email} or call ${CONTACT.phone}, ${CONTACT.hours}.`],
];

function RequestForm({ service, onDone }) {
  const showToast = useToast();
  const submit = (e) => {
    e.preventDefault();
    onDone();
    showToast(`Request sent for ${service}. We will email you next steps.`);
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <TextField label="Full name" required autoComplete="name" data-autofocus placeholder="Jordan Taylor" />
      <TextField label="Email" type="email" required autoComplete="email" placeholder="jordan@example.com" />
      <TextAreaField label="What would you like help with?" optional rows={3} placeholder="Your goals, target roles or current situation" />
      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Send request <ArrowRight />
        </Button>
      </div>
    </form>
  );
}

export default function Services() {
  const [active, setActive] = useState(null);
  const lastRef = useRef(null);
  if (active) lastRef.current = active;
  const shown = active || lastRef.current;
  const priceLabel = CONSULTATION.price ? formatPrice(CONSULTATION.price) : 'Free';

  return (
    <>
      <PageIntro tag="Services" title="Services built for careers and entrepreneurship">
        Practical training, career guidance and real-world exposure to help you prepare for work or build your
        venture.
      </PageIntro>

      {/* Career services */}
      <Section rule={false} className="!pt-0">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {CAREER_SERVICES.map((s) => (
              <Card key={s.id} as="article" className="flex flex-col p-6 transition-shadow duration-200 hover:shadow-raised sm:p-7">
                <IconTile icon={SERVICE_ICONS[s.id]} />
                <h2 className="mt-5 text-[17px] font-semibold tracking-[-0.01em] text-ink">{s.title}</h2>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{s.description}</p>
                <Button size="md" onClick={() => setActive(s.title)} className="mt-6 self-start">
                  Request this service
                </Button>
              </Card>
            ))}

            {/* Consultation shortcut fills the sixth cell */}
            <Card as="article" className="flex flex-col !bg-ink p-6 text-white sm:p-7">
              <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-white">
                <Users className="size-5" />
              </span>
              <h2 className="mt-5 text-[17px] font-semibold tracking-[-0.01em]">Not sure where to start?</h2>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-white/70">
                Book a one-on-one consultation for honest guidance, clarity and a clear action plan.
              </p>
              <Link
                to="/book/career-coaching-and-strategy"
                className="mt-6 inline-flex h-9 items-center gap-2 self-start rounded-lg bg-white px-3.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-white/90"
              >
                Book a consultation <ArrowRight />
              </Link>
            </Card>
          </div>
        </div>
      </Section>

      {/* Featured consultation */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <Card className="grid overflow-hidden md:grid-cols-[1.1fr_1fr]">
            <div className="flex flex-col p-7 sm:p-9">
              <Badge tone="accent" className="self-start">
                One-on-one consultation
              </Badge>
              <h2 className="display mt-4 text-[26px] font-semibold leading-tight text-ink sm:text-[32px]">{CONSULTATION.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{CONSULTATION.promise}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="display tabular text-[36px] font-semibold leading-none text-ink">{priceLabel}</span>
                <span className="text-[14px] text-ink-2">{CONSULTATION.minutes} minutes · Google Meet</span>
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <Button variant="primary" size="lg" to="/book/career-coaching-and-strategy">
                  Book a session <ArrowRight />
                </Button>
                <Button size="lg" to="/counselling">
                  How it works
                </Button>
              </div>
            </div>
            <div className="border-t border-line bg-subtle/60 p-7 sm:p-9 md:border-l md:border-t-0">
              <p className="text-[13.5px] font-semibold text-ink">What you leave with</p>
              <ul className="mt-4 space-y-3 text-[14.5px] text-ink">
                {CONSULTATION.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </div>
      </Section>

      {/* Other products */}
      <Section>
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="More from JobShow" title="Learn, practise and hire" />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MORE.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className="group flex flex-col rounded-xl border border-transparent bg-surface p-6 shadow-card transition-shadow duration-200 hover:shadow-raised"
              >
                <div className="flex items-start justify-between">
                  <IconTile icon={m.icon} tone="accent" />
                  <ArrowUpRight className="size-4 text-ink-3 transition-[transform,color] duration-200 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-ink" />
                </div>
                <h3 className="mt-5 text-[16px] font-semibold text-ink">{m.title}</h3>
                <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{m.body}</p>
                <p className="mt-5 text-[13px] font-medium text-ink">{m.meta}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Proof */}
      <Section>
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Client stories" title="Real results from our sessions" />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <TestimonialCard key={t.name} {...t} />
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <SectionHeader title="Questions about our services" />
          <FaqList items={FAQ} />
        </div>
      </Section>

      <AcceleratorCTA />

      <Dialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        eyebrow="Request a service"
        title={shown}
        description="Share your details and we will email you next steps."
      >
        {shown && <RequestForm key={shown} service={shown} onDone={() => setActive(null)} />}
      </Dialog>
    </>
  );
}
