import { CONTACT, LEGAL_DISCLAIMER } from '../data/site';
import { Mail } from '../components/icons';
import { Button, Card, Eyebrow } from '../components/ui';

function LegalPage({ eyebrow, title, effective, children }) {
  return (
    <section className="px-5 pb-20 pt-12 sm:px-8 sm:pt-16">
      <div className="mx-auto max-w-2xl">
        <Eyebrow className="mb-3">{eyebrow}</Eyebrow>
        <h1 className="display text-[34px] font-semibold leading-tight text-ink sm:text-[44px]">{title}</h1>
        {effective && <p className="mt-2 text-[14px] text-ink-2">Effective {effective}</p>}
        <div className="mt-10 space-y-8 text-[15.5px] leading-relaxed text-ink-2 [&_h2]:mb-2 [&_h2]:text-[17px] [&_h2]:font-semibold [&_h2]:text-ink">
          {children}
        </div>
        <Card className="mt-12 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[15px] font-semibold text-ink">Questions about billing or these terms?</p>
            <p className="text-[14px] text-ink-2">Our team is happy to help.</p>
          </div>
          <Button href={`mailto:${CONTACT.email}`}>
            <Mail /> Email support
          </Button>
        </Card>
      </div>
    </section>
  );
}

export function Refund() {
  return (
    <LegalPage eyebrow="Billing transparency" title="Refund Policy" effective="March 1, 2026">
      <p>
        At JobShow, we provide immediate visibility and value for your recruitment needs. Because our service begins
        the moment a job is published to our network, we maintain a strict refund policy.
      </p>
      <div>
        <h2>1. Job post purchases</h2>
        <p>All job post purchases are non-refundable once the job has been published.</p>
      </div>
      <div>
        <h2>2. Exceptions</h2>
        <p>Refunds may be considered only if the job post was not published due to a system error, or a duplicate payment was made.</p>
      </div>
      <div>
        <h2>3. Content violations</h2>
        <p>If a job post is removed for violating our Terms, no refund will be issued.</p>
      </div>
      <div>
        <h2>4. Contact and disputes</h2>
        <p>
          For payment issues, contact{' '}
          <a href={`mailto:${CONTACT.email}`} className="font-medium text-accent-ink hover:text-ink">
            {CONTACT.email}
          </a>
          .
        </p>
      </div>
      <p className="rounded-lg bg-subtle/70 px-4 py-3 text-[14px]">
        Publishing a job triggers immediate costs for hosting and distribution. Please review your post carefully before
        paying.
      </p>
    </LegalPage>
  );
}

export function Terms() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service">
      <div>
        <h2>Legal disclaimer</h2>
        <p>{LEGAL_DISCLAIMER}</p>
      </div>
      <div>
        <h2>Training and coaching</h2>
        <p>
          JobShow provides training, coaching and career information and does not act as a recruitment agency or
          guarantee employment or business outcomes. Results depend on your effort and implementation.
        </p>
      </div>
      <p className="rounded-lg bg-subtle/70 px-4 py-3 text-[14px]">
        Our full terms are being updated. For any clarification, email {CONTACT.email}.
      </p>
    </LegalPage>
  );
}
