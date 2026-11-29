/**
 * Everything JobShow offers beyond the Accelerator, migrated from jobshowint.com
 * and rewritten in the company voice ("we").
 */

/** Career services (jobshowint.com/services). */
export const CAREER_SERVICES = [
  {
    id: 'strategy',
    title: 'Career Strategy & Job Matching',
    description:
      'Clear, honest career direction based on your experience, age, skills and goals. We help you stop guessing and target roles that move your career forward, not just jobs that pay today.',
  },
  {
    id: 'outreach',
    title: 'Targeted Job Search & Employer Outreach',
    description:
      'We don’t just tell you where to apply. We show you how to position yourself, who to target and how to reach decision-makers. For serious job seekers ready to stop mass-applying.',
  },
  {
    id: 'executive',
    title: 'Executive & Mid-Career Opportunities',
    description:
      'Carefully selected roles for professionals seeking stability, leadership and long-term growth, including executive, nonprofit and government-adjacent positions. No noise. No fake jobs.',
  },
  {
    id: 'coaching',
    title: 'Career Coaching & Interview Preparation',
    description:
      'From career pivots to interview confidence, we coach you through real-world hiring expectations, especially if you’re over 35, an immigrant professional or re-entering the workforce.',
  },
  {
    id: 'branding',
    title: 'Resume, LinkedIn & Career Branding',
    description:
      'Your resume shouldn’t just list jobs. It should tell a career story employers trust. We fix gaps, age bias, career switches and positioning so your profile works for you.',
  },
];

/**
 * The one-on-one consultation (jobshowint.com/counselling).
 * Set `price` to 0 to make it free everywhere it appears.
 */
export const CONSULTATION = {
  title: 'Executive Career Coaching & Strategy',
  price: 149.99,
  minutes: 60,
  summary:
    'A 60-minute deep dive into your career. We analyse your strengths, find growth opportunities and build a roadmap for your next role.',
  promise: 'You won’t leave this session confused. You’ll leave with a clear plan of action.',
  outcomes: [
    'A clear career direction based on your current situation',
    'A personalised, step-by-step job search or career plan',
    'Resume and positioning advice tailored to your goals',
    'Honest feedback on what is holding you back',
    'The specific industries and roles you should target',
    'Access to 2 targeted interview opportunities in your field',
  ],
  agenda: [
    ['Assessment', 15, 'We review your current situation, experience and specific challenges.'],
    ['Strategy', 25, 'We identify the best path forward, market gaps and high-impact opportunities.'],
    ['Action plan', 20, 'You leave with a clear, step-by-step plan to act on immediately.'],
  ],
  audience: ['Job seekers', 'Immigrants', 'Career switchers', 'Professionals seeking growth', 'Entrepreneurs'],
  expectations: [
    ['One-on-one', 'Focused attention, not generic advice.'],
    ['Career roadmap', 'A clear plan with immediate next steps.'],
    ['Honest feedback', 'No sugarcoating, just what works.'],
    ['Action outcomes', 'Know exactly what to do next.'],
  ],
};

/** JobShow Academy courses (jobshowint.com/academy). */
export const COURSES = [
  {
    id: 'post-to-purpose',
    name: 'From Post to Purpose',
    tagline: 'Turn social media visibility into jobs and income',
    description: 'Learn how to post with intention and turn online activity into real-world opportunities.',
  },
  {
    id: 'job-ready',
    name: 'Job-Ready Blueprint',
    tagline: 'Win in today’s job market',
    description: 'A practical course covering resumes, interviews and employer expectations in one clear system.',
  },
  {
    id: 'career-reset',
    name: 'Career Reset',
    tagline: 'Design your next move with confidence',
    description: 'For job seekers and career switchers who need a clear, realistic direction forward.',
  },
];

/** Career & Business Accelerator programs (jobshowint.com/courses application form). */
export const ACADEMY_PROGRAMS = [
  'Job Interview Accelerator',
  'Career Intelligence Accelerator',
  'Entrepreneur Accelerator',
  'Leadership Accelerator',
  'Financial Intelligence Accelerator',
  'Companion Care Career Accelerator',
];
export const ACADEMY_FEE = 149.99;

/** Recent episodes from the JobShow YouTube channel, listed on the academy page. */
export const VIDEOS = [
  ['Building Multiple Businesses, Failure & Success | Cruising with CEO James Jefferson, Part 1', 'Aug 10, 2026'],
  ['Why Small Businesses Don’t Grow | Episode 5', 'Jun 22, 2026'],
  ['Accountability Without Excuses (File #004)', 'Jun 15, 2026'],
];

/** InterviewAI (jobshowint.com/interview-ai). */
export const INTERVIEW_AI = {
  steps: [
    ['Upload your CV', 'Every answer is grounded in your real experience, not a generic script.'],
    ['Start a live session', 'Share the meeting tab or your microphone. Questions are transcribed as they are asked.'],
    ['Get answers in your own voice', 'Record a short voice profile and suggestions come back sounding like you.'],
    ['Review your report', 'After the interview, see what was asked, how you covered it and what to sharpen.'],
  ],
  features: [
    ['Question predictor', 'Paste a job description and get the questions to expect, with STAR answers.'],
    ['Live assistant', 'Real-time, CV-grounded prompts while the conversation is happening.'],
    ['Voice persona', 'A short recording teaches it your phrasing, so nothing sounds borrowed.'],
    ['Scheduling & reminders', 'Log your interviews and get nudged 24 hours, 1 hour and at the start.'],
    ['Post-interview reports', 'Coverage, answer quality and response speed, with concrete improvements.'],
  ],
  plans: [
    { id: 'starter', name: 'Starter', price: 0, period: '', cta: 'Start free', features: ['2 live interview sessions', '1 question prediction'] },
    {
      id: 'pro',
      name: 'Pro',
      price: 29,
      period: '/month',
      cta: 'Choose Pro',
      featured: true,
      features: ['30 live interview sessions', '10 question predictions', 'Desktop app for Windows', 'Interview scheduling & reminders', 'Post-interview reports', 'In-app support chat'],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 49,
      period: '/month',
      cta: 'Choose Premium',
      features: ['30 live interview sessions', '20 question predictions', 'Desktop app for Windows', 'Interview scheduling & reminders', 'Post-interview reports', 'Delete your reports', 'In-app support chat'],
    },
  ],
  faq: [
    ['Which audio sources work?', 'Tab audio captures the meeting itself and needs Chrome or Edge on a desktop. Microphone captures your own voice on any browser, and Room Mic handles in-person interviews after a short calibration.'],
    ['Is my interview audio stored?', 'No. Audio goes from your browser to the speech-to-text provider and is gone. Only the transcribed questions and suggested answers are saved, so a report can be generated afterwards. You can delete those on Premium.'],
    ['Will the interviewer know?', 'Recording and assistance rules differ by company and by country, so you confirm a one-time notice before your first live session. Use InterviewAI within whatever the interviewer has asked of you.'],
    ['What happens when I run out of sessions?', 'Limits reset each billing period. Upgrading raises them immediately, and nothing you have already recorded is affected.'],
  ],
};

/** Employer job posts (jobshowint.com/be-an-employer). */
export const EMPLOYER = {
  price: 24.99,
  steps: [
    ['Create an employer account', 'Sign up in seconds to get your hiring console. Manage your company profile and every listing in one place.'],
    ['Post your job in minutes', 'Fill out a streamlined form and we put your role in front of the right candidates.'],
    ['Receive applications and connect', 'Review applications, then filter, edit and schedule posts with built-in tools.'],
  ],
  benefits: [
    ['Instant publication', 'No waiting period. Your job goes live as soon as payment is confirmed.'],
    ['Active seeker exposure', 'Reach thousands of qualified professionals actively looking for their next move.'],
    ['Featured visibility', 'Your listing stays at the top of the latest jobs feed for maximum clicks.'],
    ['Employer dashboard', 'Manage applications, edit listings and track performance.'],
  ],
  note: 'Jobs stay active for 30 days. No hidden renewal fees.',
};

/** ExamOS (jobshowint.com/exams). */
export const EXAMOS = {
  pitch:
    'Practise realistic exams, assess your readiness, find your knowledge gaps and build the confidence to pass your certification, licensing, academic or professional exam.',
};
