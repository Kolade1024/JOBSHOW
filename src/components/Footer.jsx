import { Link } from 'react-router-dom';
import Logo from './Logo';
import { ROUTES } from '../lib/navigation';
import { ArrowRight } from './icons';
import { Button } from './ui';

const GROUPS = [
  {
    title: 'Accelerator',
    links: [
      ['How it works', ROUTES.home, 'framework-section'],
      ['Packages', ROUTES.accelerator, 'packages-anchor'],
      ['Enroll', ROUTES.accelerator, 'accelerator-funnel'],
    ],
  },
  {
    title: 'Clients',
    links: [
      ['Client portal', ROUTES.portal],
      ['More services', ROUTES.services],
    ],
  },
  {
    title: 'Team',
    links: [['Specialist CMS', ROUTES.cms]],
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

        <div className="mt-14 flex flex-col justify-between gap-1 border-t border-line pt-6 text-[13px] text-ink-2 sm:flex-row">
          <span>&copy; 2026 jobshowint.com</span>
          <span>Confirmed interviews, not more applications.</span>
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
