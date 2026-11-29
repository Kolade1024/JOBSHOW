/**
 * First page of listings from jobshowint.com/jobs (10 of 205 active positions).
 * In production these come from the jobs API; this is the static preview set.
 */
export const JOBS_TOTAL = 205;

export const JOBS = [
  {
    id: '6b040a2d',
    title: 'Literacy Specialist (PT, Temporary)',
    company: 'Masa-MexEd, Inc',
    type: 'Full-time',
    location: 'Hybrid',
    salary: '$45 to $60 per hour',
    posted: '5 days ago',
    requirements: [
      'A bachelor’s or master’s degree in education, literacy, Special Education or a related field; NYS teacher certification strongly preferred.',
      'Knowledge of state and national literacy efforts, including the Science of Reading, and proven experience implementing structured literacy programs.',
    ],
  },
  {
    id: '6afac2d5',
    title: 'Program Manager, Training Solutions',
    company: 'The Knowledge House Fellowship, Inc.',
    type: 'Full-time',
    location: 'Hybrid',
    salary: '$70,000 to $75,000 a year',
    posted: '1 week ago',
    about:
      'The ideal Training Solutions Program Manager thrives at the intersection of operational excellence, strategic relationship building and mission-driven social impact. You are a strong project manager and proactive problem solver who can move from cross-functional collaboration to end-to-end execution of training events and regional programs, with an entrepreneurial mindset for vetting fee-for-service opportunities and turning partnership goals into structured operational plans.',
    requirements: [
      'Bachelor’s degree (BA/BS) required.',
      '3 to 5 years of experience in project management, program operations, account management or business development, ideally in workforce development, EdTech or the nonprofit sector.',
      'Proven event leadership: managing professional events, workshops or training programs from concept and logistics through execution.',
      'Internal stakeholder management across multiple initiatives at different stages, with a record of implementing new strategies or programs that increase revenue.',
    ],
  },
  {
    id: '6acde3c0',
    title: 'Operations Manager',
    company: 'United Neighborhood Houses',
    type: 'Full-time',
    location: 'Hybrid',
    salary: '$75,000 to $80,000 a year',
    posted: '1 month ago',
    requirements: [
      'Bachelor’s degree or an equivalent combination of education and relevant professional experience.',
      'Several years of experience in operations and office management.',
    ],
  },
  {
    id: '6ac8b8f4',
    title: 'Product & Portfolio Director',
    company: 'Cause Strategy Partners',
    type: 'Full-time',
    location: 'Hybrid',
    salary: '$95,000 to $105,000 a year',
    posted: '1 month ago',
    requirements: [
      'Proven product and portfolio leadership: typically five or more years in product, program or portfolio management, owning prioritisation across competing initiatives and accountable for outcomes.',
      'Strong business analysis skills: leading discovery, writing clear requirements and acceptance criteria, refining backlogs and working directly with engineers in an agile process.',
    ],
  },
  { id: '6ac76c94', title: 'Program Manager, Partnerships', company: 'PENCIL', type: 'Full-time', location: 'Hybrid', salary: '$63,000 to $66,000 a year', posted: '1 month ago' },
  { id: '6ac5f1a0', title: 'Staff Accountant', company: 'exalt', type: 'Full-time', location: 'Onsite', salary: '$80,000 to $90,000', posted: '1 month ago' },
  { id: '6ab9e2c1', title: 'Retail Sales Associate', company: 'PHOENIX Retail, LLC', type: 'Full-time', location: 'Hybrid', salary: '$17 to $25 per hour', posted: '2 months ago' },
  { id: '6ab4d7e3', title: 'CDL Class A Driver, Home Daily (Full-Time Peak / Part-Time)', company: 'Strange Trip. Inc', type: 'Full-time', location: 'Onsite', salary: '$200 to $400 per day', posted: '2 months ago' },
  { id: '6ab1c9f5', title: 'Case Manager, Alternatives to Incarceration', company: 'The Housing Works Inc.', type: 'Full-time', location: 'Hybrid', salary: '$25 to $28 per hour', posted: '2 months ago' },
  { id: '6aae8b07', title: 'Hot Station Line Cook (Long Island City)', company: 'Nuhma Inflight Dining', type: 'Full-time', location: 'Onsite', salary: '$25 to $27 per hour', posted: '2 months ago' },
];

export const getJob = (id) => JOBS.find((j) => j.id === id);
