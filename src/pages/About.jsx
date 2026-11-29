import { FOUNDER, PARTNERS } from '../data/site';
import { AcceleratorCTA, FeatureGrid, Section, SectionHeader } from '../components/sections';
import { ArrowUpRight, Check } from '../components/icons';
import { Avatar, Button, Card, Eyebrow, PageIntro } from '../components/ui';

const MISSION = [
  'Build job readiness through practical training',
  'Equip job seekers with in-demand workplace skills',
  'Train entrepreneurs to launch and grow viable ideas',
  'Expand access to verified career and business opportunities',
];

const VISION = [
  'A workforce prepared for today’s and tomorrow’s careers',
  'Confident career switchers navigating new opportunities',
  'Entrepreneurs equipped to build sustainable ventures',
  'Communities strengthened through skills, work and enterprise',
];

const VALUES = [
  ['Cost-effective', 'High-impact solutions without heavy upfront costs.'],
  ['Remote-ready', 'Resources designed for learning and hiring anywhere.'],
  ['Real-world insight', 'Informed by actual industry expectations.'],
  ['Scalable', 'Adapts to meet the needs of growing organisations.'],
];

const PARTNER_TYPES = [
  ['Global reach, local impact', 'Access diverse audiences across regions while creating solutions that work on the ground.'],
  ['Collaborative projects', 'Partnerships built around shared goals, measurable outcomes and long-term value.'],
  ['Co-creation', 'Workforce programs and platforms that improve access to education and employment.'],
];

function List({ title, items }) {
  return (
    <Card className="p-6 sm:p-7">
      <h2 className="text-[16px] font-semibold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3 text-[14.5px] text-ink">
        {items.map((i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="mt-0.5 size-4 text-accent-ink" strokeWidth={2} />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function About() {
  return (
    <>
      <PageIntro tag="About JobShow" title="A smarter way to connect jobs, people and purpose">
        Meaningful work starts with preparation, clarity and access. Finding a job or building a business should be
        practical and achievable, whatever your background, location or starting point.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto max-w-5xl">
          <p className="mx-auto max-w-3xl text-center text-[16px] leading-relaxed text-ink-2">
            We support job seekers, career switchers and aspiring entrepreneurs with job readiness training, career
            coaching and real-world exposure, all in one connected ecosystem. We focus on skills, confidence and
            direction, helping people move from uncertainty to opportunity.
          </p>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            <List title="Our mission" items={MISSION} />
            <List title="Our vision" items={VISION} />
          </div>
          <p className="mt-6 text-center text-[13px] text-ink-2">
            JobShow provides training, coaching and career information and does not act as a recruitment agency or
            guarantee employment or business outcomes.
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="How we work" title="Practical by design" />
          <FeatureGrid items={VALUES} columns={2} />
        </div>
      </Section>

      {/* Founder */}
      <Section>
        <div className="mx-auto max-w-4xl">
          <Card className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:gap-10 sm:p-10">
            <Avatar name="Abimbola Adewole" size="lg" className="!size-20 !text-[22px]" />
            <div>
              <Eyebrow>The visionary</Eyebrow>
              <blockquote className="display mt-3 text-[20px] font-medium leading-snug text-ink sm:text-[24px]">
                “{FOUNDER.quote}”
              </blockquote>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-[14.5px]">
                  <span className="font-semibold text-ink">{FOUNDER.name}</span>
                  <span className="text-ink-2"> · {FOUNDER.role}</span>
                </p>
                <a
                  href={FOUNDER.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[13.5px] font-medium text-accent-ink hover:text-ink"
                >
                  Connect on LinkedIn <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </Card>
        </div>
      </Section>

      {/* Partners */}
      <Section>
        <div className="mx-auto max-w-5xl">
          <SectionHeader eyebrow="Partners" title="Partnering to create jobs and skills">
            We work with organisations, educators and innovators to connect people to income opportunities, locally
            and globally.
          </SectionHeader>
          <ul className="mb-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
            {PARTNERS.map((p) => (
              <li key={p} className="display text-[20px] font-semibold tracking-[-0.02em] text-ink/35">
                {p}
              </li>
            ))}
          </ul>
          <FeatureGrid items={PARTNER_TYPES} columns={3} />
          <div className="mt-12 flex flex-col items-center gap-3 text-center">
            <p className="text-[14px] text-ink-2">
              Employers, workforce agencies, educational institutions, nonprofits and technology partners.
            </p>
            <Button variant="primary" to="/book/partnership-opportunity-jobshow-with-abimbola-vs-96cityfm">
              Become a partner
            </Button>
          </div>
        </div>
      </Section>

      <AcceleratorCTA />
    </>
  );
}
