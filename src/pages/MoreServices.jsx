import { useRef, useState } from 'react';
import { SERVICES } from '../data/services';
import { useToast } from '../context/ToastContext';
import { ROUTES } from '../lib/navigation';
import Dialog from '../components/Dialog';
import { TextAreaField, TextField } from '../components/Field';
import { ArrowRight, Check } from '../components/icons';
import { Button, Card, PageIntro } from '../components/ui';

function ServiceRequestForm({ onDone }) {
  const showToast = useToast();
  const submit = (e) => {
    e.preventDefault();
    onDone();
    showToast('Request sent. Check your email for next steps.');
  };
  return (
    <form onSubmit={submit} className="space-y-4">
      <TextField label="Full name" required autoComplete="name" data-autofocus placeholder="Jordan Taylor" />
      <TextField label="Email" type="email" required autoComplete="email" placeholder="jordan@example.com" />
      <TextAreaField label="Details" optional rows={3} placeholder="The role, team or project you have in mind" />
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

export default function MoreServices() {
  const [active, setActive] = useState(null);
  // Keep the last service on screen while the dialog plays its exit animation.
  const lastRef = useRef(null);
  if (active) lastRef.current = active;
  const shown = active || lastRef.current;

  return (
    <>
      <PageIntro tag="Beyond the Accelerator" title="More services">
        Hiring, training and advisory services you can book on their own, alongside the Interview Accelerator.
      </PageIntro>

      <section aria-label="Services" className="px-5 pb-24 sm:px-8">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Card key={s.title} as="article" className="flex flex-col p-6 transition-shadow duration-200 hover:shadow-raised sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[13px] font-medium text-ink-2">{s.eyebrow}</span>
                <span className="tabular text-[14px] font-semibold text-ink">{s.price}</span>
              </div>
              <h2 className="display mt-3 text-[21px] font-semibold leading-snug text-ink">{s.title}</h2>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-ink-2">{s.description}</p>
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <Button variant="primary" onClick={() => setActive(s)}>
                  {s.cta} <ArrowRight />
                </Button>
                {s.includedInAccelerator && (
                  <Button variant="link" size="sm" to={ROUTES.accelerator} className="gap-1.5 text-[13px]">
                    <Check className="size-3.5 text-success" strokeWidth={2} /> Included in the Accelerator
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Dialog
        open={Boolean(active)}
        onClose={() => setActive(null)}
        eyebrow={shown?.eyebrow}
        title={shown?.modalTitle}
        description="Share your contact details and we will email you onboarding instructions."
      >
        {shown && <ServiceRequestForm key={shown.title} onDone={() => setActive(null)} />}
      </Dialog>
    </>
  );
}
