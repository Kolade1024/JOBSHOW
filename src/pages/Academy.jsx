import { ACADEMY_FEE, ACADEMY_PROGRAMS, COURSES, VIDEOS } from '../data/services';
import { formatPrice } from '../data/packages';
import { useToast } from '../context/ToastContext';
import { IconTile, Section, SectionHeader } from '../components/sections';
import { ArrowRight, BookOpen, Check, Compass, Play, Target } from '../components/icons';
import { Button, Card, PageIntro } from '../components/ui';

const COURSE_ICONS = { 'post-to-purpose': Target, 'job-ready': BookOpen, 'career-reset': Compass };

export default function Academy() {
  const showToast = useToast();
  return (
    <>
      <PageIntro tag="JobShow Academy" title="Courses to help you succeed">
        Practical courses aligned with your goals, so your next career move is one step closer.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-3">
          {COURSES.map((c) => (
            <Card as="article" key={c.id} className="flex flex-col p-6 sm:p-7">
              <IconTile icon={COURSE_ICONS[c.id]} tone="accent" />
              <h2 className="mt-5 text-[17px] font-semibold text-ink">{c.name}</h2>
              <p className="mt-1 text-[13.5px] font-medium text-accent-ink">{c.tagline}</p>
              <p className="mt-3 flex-1 text-[14px] leading-relaxed text-ink-2">{c.description}</p>
              <Button
                className="mt-6 self-start"
                onClick={() => showToast(`We’ll email you when ${c.name} opens for enrollment.`, { tone: 'info' })}
              >
                Get notified
              </Button>
            </Card>
          ))}
        </div>
      </Section>

      {/* Guided program */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <div className="grid overflow-hidden rounded-2xl bg-ink text-white md:grid-cols-[1.2fr_1fr]">
            <div className="p-7 sm:p-10">
              <p className="text-[13px] font-medium text-[#FF9C6B]">Career & Business Accelerator</p>
              <h2 className="display mt-3 text-[28px] font-semibold leading-tight sm:text-[34px]">Ready to go further?</h2>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-white/70">
                A guided program with coaching, live sessions and assignments. Apply, complete your enrollment and get
                your full welcome package.
              </p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="display tabular text-[34px] font-semibold">{formatPrice(ACADEMY_FEE)}</span>
                <span className="text-[14px] text-white/60">one-time program fee</span>
              </p>
              <Button to="/courses" size="lg" className="mt-7 !bg-white !text-ink hover:!bg-white/90">
                Apply now <ArrowRight />
              </Button>
            </div>
            <div className="border-t border-white/10 p-7 sm:p-10 md:border-l md:border-t-0">
              <p className="text-[13px] font-medium text-white/60">Choose one program</p>
              <ul className="mt-4 space-y-2.5">
                {ACADEMY_PROGRAMS.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-[14.5px]">
                    <Check className="size-4 text-[#FF9C6B]" strokeWidth={2} />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Video mentorship */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader align="left" eyebrow="Video mentorship" title="Latest from JobShow" />
          <ul className="divide-y divide-line border-y border-line">
            {VIDEOS.map(([title, date]) => (
              <li key={title} className="flex items-center gap-4 py-4">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-subtle text-ink">
                  <Play className="size-4" />
                </span>
                <p className="min-w-0 flex-1 text-[14.5px] font-medium text-ink">{title}</p>
                <span className="tabular shrink-0 text-[13px] text-ink-2">{date}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
