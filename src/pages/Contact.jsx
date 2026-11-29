import { useState } from 'react';
import { CONTACT, SOCIALS } from '../data/site';
import { useToast } from '../context/ToastContext';
import { TextAreaField, TextField } from '../components/Field';
import { Section } from '../components/sections';
import { ArrowRight, Clock, Mail, MapPin, Phone, SOCIAL_ICONS } from '../components/icons';
import { Button, Card, PageIntro } from '../components/ui';

const EMPTY = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const showToast = useToast();
  const [form, setForm] = useState(EMPTY);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    setForm(EMPTY);
    showToast('Message sent. We’ll get back to you soon.');
  };

  const rows = [
    { icon: MapPin, label: 'Address', value: CONTACT.address },
    { icon: Phone, label: 'Phone', value: CONTACT.phone, href: CONTACT.phoneHref },
    { icon: Mail, label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Clock, label: 'Hours', value: CONTACT.hours },
  ];

  return (
    <>
      <PageIntro tag="Contact" title="We’re here to help you succeed">
        Questions about the Accelerator, a service or a partnership? Send us a message and we’ll get back to you.
      </PageIntro>

      <Section rule={false} className="!pt-0">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-[1.4fr_1fr]">
          <Card className="p-6 sm:p-8">
            <form onSubmit={submit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Full name" required autoComplete="name" value={form.name} onChange={set('name')} />
                <TextField label="Email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
              </div>
              <TextField label="Subject" required value={form.subject} onChange={set('subject')} />
              <TextAreaField label="Message" required rows={5} value={form.message} onChange={set('message')} />
              <div className="flex justify-end pt-1">
                <Button type="submit" variant="primary" size="lg">
                  Send message <ArrowRight />
                </Button>
              </div>
            </form>
          </Card>

          <Card className="p-6 sm:p-8">
            <h2 className="text-[16px] font-semibold text-ink">Contact info</h2>
            <dl className="mt-5 space-y-5">
              {rows.map(({ icon: IconC, label, value, href }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-subtle text-ink">
                    <IconC className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-[12.5px] font-medium text-ink-2">{label}</dt>
                    <dd className="mt-0.5 text-[14.5px] text-ink">
                      {href ? (
                        <a href={href} className="hover:text-accent-ink">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="mt-7 border-t border-line pt-5">
              <p className="text-[12.5px] font-medium text-ink-2">Follow us</p>
              <div className="mt-3 flex gap-2">
                {SOCIALS.map((s) => {
                  const IconC = SOCIAL_ICONS[s.id];
                  return (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="inline-flex size-9 items-center justify-center rounded-lg bg-subtle text-ink-2 transition-colors hover:bg-ink hover:text-white"
                    >
                      <IconC />
                    </a>
                  );
                })}
              </div>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
