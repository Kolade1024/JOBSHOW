import { CONSULTATION } from './services';

/**
 * Bookable sessions (jobshowint.com/book). Front-end mockup: availability is
 * generated locally and confirmed bookings are kept in memory only.
 */
export const SESSIONS = [
  {
    slug: 'career-coaching-and-strategy',
    title: CONSULTATION.title,
    minutes: CONSULTATION.minutes,
    price: CONSULTATION.price,
    channel: 'Google Meet',
    description: CONSULTATION.summary,
    featured: true,
  },
  {
    slug: 'one-on-one-session-with-the-jobshow',
    title: 'One-on-One Session with the JobShow Team',
    minutes: 60,
    price: 0,
    channel: 'Google Meet',
    description: 'A general conversation with our team about your goals, your job search or how JobShow can help.',
  },
  {
    slug: 'partnership-opportunity-jobshow-with-abimbola-vs-96cityfm',
    title: 'Partnership Opportunity: JobShow & 96.1 City FM',
    minutes: 60,
    price: 0,
    channel: 'Google Meet',
    description: 'For organisations and media partners exploring a collaboration with JobShow.',
  },
  {
    slug: 'second-interview-data-and-research-specialist',
    title: 'Second Interview: Data & Research Specialist',
    minutes: 60,
    price: 0,
    channel: 'Google Meet',
    description: 'Reserved for shortlisted candidates invited to the second round for this role.',
  },
];

export const getSession = (slug) => SESSIONS.find((s) => s.slug === slug);

/** Daily start times in UTC: 15:00 to 20:00 UTC is 4 PM to 9 PM in Lagos, as on the live site. */
const SLOT_HOURS_UTC = [15, 16, 17, 18, 19, 20];

export const TIMEZONES = [
  'Africa/Lagos',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Berlin',
  'Asia/Dubai',
];

export const localTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Africa/Lagos';
  } catch {
    return 'Africa/Lagos';
  }
};

/** Small deterministic hash so the same slots always look booked. */
const taken = (key) => {
  let h = 0;
  for (let i = 0; i < key.length; i += 1) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h % 5 === 0;
};

/**
 * Open slots for a calendar day (a local Date at midnight). Sundays are closed,
 * as are past days and anything more than 45 days out.
 */
export function slotsFor(day, slug) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diff = Math.round((day - start) / 86400000);
  if (diff < 0 || diff > 45 || day.getDay() === 0) return [];
  return SLOT_HOURS_UTC.map((h) => new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), h)))
    .filter((d) => d > now)
    .filter((d) => !taken(`${slug}-${d.toISOString()}`));
}
