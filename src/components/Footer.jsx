import { Link } from 'react-router-dom';
import Logo from './Logo';
import { ROUTES } from '../lib/navigation';
import { ArrowRight, Mail, MapPin, Phone, Shield, SOCIAL_ICONS } from './icons';
import { COMPANY, CONTACT, SOCIALS } from '../data/site';
import { Button } from './ui';

const GROUPS = [
  {
    title: 'Accelerator',
    links: [
      ['How it works', ROUTES.accelerator, 'packages-anchor'],
      ['Enroll', ROUTES.accelerator, 'accelerator-funnel'],
      ['Client portal', ROUTES.portal],
    ],
  },
  {
    title: 'Services',
    links: [
      ['Career services', '/services'],
      ['Consultation', '/counselling'],
      ['Book a session', '/book'],
      ['Academy', '/academy'],
      ['InterviewAI', '/interview-ai'],
      ['ExamOS', '/exams'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About us', '/about'],
      ['Jobs', '/jobs'],
      ['For employers', '/be-an-employer'],
      ['Blog', '/articles'],
      ['Contact', '/contact'],
    ],
  },
];

// The horizon from the original JobShow hero, recolored in brand tones.
const HORIZON =
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=80';

/**
 * Duotone map: shadows -> deep ink, midtones -> brand orange, highlights -> warm cream.
 * Each channel interpolates through three stops on the image's luminance.
 */
function DuotoneFilter() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="absolute">
      <filter id="jobshow-duotone" colorInterpolationFilters="sRGB">
        <feColorMatrix type="saturate" values="0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues="0.20 0.58 0.90 0.98" />
          <feFuncG type="table" tableValues="0.15 0.31 0.64 0.97" />
          <feFuncB type="table" tableValues="0.16 0.24 0.53 0.95" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line">
      <DuotoneFilter />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-[1.4fr_repeat(3,auto)] md:gap-16">
          <div className="col-span-2 max-w-sm sm:col-span-3 md:col-span-1">
            <Logo />
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
              Human specialists who run your job search, from resume to confirmed interview.
            </p>
            <Button
              variant="primary"
              to={ROUTES.accelerator}
              state={{ anchor: 'accelerator-funnel' }}
              className="mt-6"
            >
              Apply for the Accelerator <ArrowRight />
            </Button>
            <ul className="mt-6 flex gap-2" aria-label="JobShow on social media">
              {SOCIALS.map((so) => {
                const IconC = SOCIAL_ICONS[so.id];
                return (
                  <li key={so.id}>
                    <a
                      href={so.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={so.label}
                      className="inline-flex size-9 items-center justify-center rounded-lg text-ink-2 transition-colors duration-150 hover:bg-ink/[0.05] hover:text-ink"
                    >
                      <IconC />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {GROUPS.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="text-[13.5px] font-semibold text-ink">{g.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {g.links.map(([label, to, anchor]) => (
                  <li key={label}>
                    <Link
                      to={to}
                      state={anchor ? { anchor } : null}
                      className="text-[14px] text-ink-2 transition-colors duration-150 hover:text-ink"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Licence trust strip: registered entity + state licence */}
        <div className="mt-14 grid gap-6 rounded-xl bg-surface p-5 shadow-card sm:p-6 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div className="flex items-start gap-4">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
              <Shield className="size-[22px]" />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-ink">{COMPANY.legalName}</p>
              <p className="mt-0.5 text-[14px] text-ink">{COMPANY.licenceType}</p>
              <p className="tabular mt-0.5 text-[13.5px] text-ink-2">NJ Agency Licence No. {COMPANY.licenceNo}</p>
            </div>
          </div>
          <address className="space-y-1.5 border-t border-line pt-5 text-[13.5px] not-italic text-ink-2 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" /> {CONTACT.address}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href={`mailto:${CONTACT.email}`} className="break-all transition-colors hover:text-ink">
                {CONTACT.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 shrink-0" />
              <a href={CONTACT.phoneHref} className="tabular transition-colors hover:text-ink">
                {CONTACT.phone}
              </a>
            </p>
          </address>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[13px] text-ink-2 sm:flex-row sm:items-center">
          <span>&copy; 2026 {COMPANY.legalName}</span>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-1">
            <Link to="/terms" className="hover:text-ink">Terms of service</Link>
            <Link to="/refund" className="hover:text-ink">Refund policy</Link>
            <Link to={ROUTES.cms} className="hover:text-ink">Specialist login</Link>
          </nav>
        </div>
      </div>

      {/* The horizon: fades up out of the page */}
      <div
        aria-hidden="true"
        className="relative h-[220px] sm:h-[300px] lg:h-[380px] [mask-image:linear-gradient(to_bottom,transparent,black_45%)]"
      >
        <img
          src={HORIZON}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-[center_40%] [filter:url(#jobshow-duotone)]"
        />
      </div>
    </footer>
  );
}
