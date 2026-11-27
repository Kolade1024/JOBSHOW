export const PACKAGES = [
  {
    id: 'starter',
    name: 'Starter Sprint',
    price: 199,
    quota: 3,
    badge: '3 Interviews',
    description: 'Focused execution for professionals targeting 3+ confirmed interviews.',
    features: [
      '3 guaranteed targeted interviews',
      'ATS resume audit & revamp',
      '60 curated specialist applications',
      'Live Client Portal tracking',
    ],
  },
  {
    id: 'career',
    name: 'Career Accelerator',
    price: 349,
    quota: 5,
    badge: 'Most Popular',
    featured: true,
    description: 'End-to-end job search execution with tailored cover letters and LinkedIn positioning.',
    features: [
      <><strong>5 guaranteed</strong> targeted interviews</>,
      'Resume revamp + custom cover letters',
      'LinkedIn executive profile overhaul',
      '120 curated specialist applications',
      'Interview prep briefs & debrief loop',
    ],
  },
  {
    id: 'executive',
    name: 'Executive Placement',
    price: 599,
    quota: 8,
    badge: '8 Interviews',
    description: 'White-glove campaign for Senior, Lead, and Director roles.',
    features: [
      '8 guaranteed targeted interviews',
      'Unlimited tailored applications',
      'Two 1-on-1 mock interview sessions',
      'Direct recruiter outreach & offer review',
    ],
  },
];

/** Order used by the package picker in the enrollment funnel. */
export const PACKAGE_SELECT_ORDER = ['career', 'starter', 'executive'];

export const packageLabel = (pkg) => `${pkg.name} ($${pkg.price})`;
export const getPackage = (id) => PACKAGES.find((p) => p.id === id);
