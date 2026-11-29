/**
 * The Job Application Accelerator is sold as one package (matches jobshowint.com/accelerator).
 * The list shape is kept so more tiers can be added later without touching the pages.
 */
export const PACKAGES = [
  {
    id: 'accelerator',
    name: 'Job Application Accelerator',
    price: 149.99,
    quota: 3,
    badge: 'One-time',
    featured: true,
    description: 'We optimise your resume, then a dedicated specialist applies to jobs for you every weekday until you land three interviews.',
    features: [
      'Resume review and ATS optimisation by a specialist',
      'A dedicated Job Application Specialist',
      'Applications submitted every weekday',
      'Live application and interview tracking',
      'Runs until you reach 3 interviews',
      'One payment, no subscription, no auto-renewal',
    ],
  },
];

/** The five steps from signup to interviews, as described on the live site. */
export const ACCELERATOR_STEPS = [
  ['Create your account', 'Tell us who you are and where you want to work. Takes two minutes.'],
  ['Career assessment', 'Answer nine questions and we build your Job Seeker Profile. Still free.'],
  ['Resume optimisation', 'A Resume Specialist revamps and ATS-optimises your resume within 2 business days.'],
  ['We apply for you', 'A dedicated specialist submits applications on your behalf every weekday.'],
  ['Track your interviews', 'Watch applications and interviews land in your portal. We run until you hit three.'],
];

/** Order used by the package picker in the enrollment funnel. */
export const PACKAGE_SELECT_ORDER = PACKAGES.map((p) => p.id);

export const formatPrice = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
export const packageLabel = (pkg) => `${pkg.name} (${formatPrice(pkg.price)})`;
export const getPackage = (id) => PACKAGES.find((p) => p.id === id) || PACKAGES[0];
