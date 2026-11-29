export const INITIAL_CLIENTS = [
  {
    id: 'cl-101',
    name: 'Amara Nwosu',
    email: 'amara.nwosu@example.com',
    role: 'Product Operations Lead',
    location: 'Remote / London',
    packageId: 'accelerator',
    quota: 3,
    offerStage: 1,
    specialistId: 'sarah',
    appsSubmitted: 48,
    applications: [
      { company: 'Stripe', role: 'Senior Product Ops Manager', resume: 'Amara_PM_v2.pdf', date: 'Nov 16, 2026', status: 'Interview Scheduled' },
      { company: 'Meta', role: 'Product Operations Lead', resume: 'Amara_PM_v2.pdf', date: 'Nov 15, 2026', status: 'Interview Scheduled' },
      { company: 'Monzo Bank', role: 'Operations Strategy Lead', resume: 'Amara_FinTech.pdf', date: 'Nov 14, 2026', status: 'Recruiter Reviewing' },
      { company: 'Shopify', role: 'Merchant Ops Program Lead', resume: 'Amara_PM_v2.pdf', date: 'Nov 12, 2026', status: 'Submitted' },
    ],
    responses: [
      { company: 'Stripe', sender: 'Hannah Abbott (Tech Recruiter)', time: '2h ago', message: 'Your product operations background stood out. We would love to schedule a 30-minute screening call this Thursday.' },
      { company: 'Meta', sender: 'Liam Vance (Talent Partner)', time: '1d ago', message: 'Your profile has been shortlisted by the hiring manager for our London/Remote team.' },
    ],
    interviews: [
      { company: 'Stripe', role: 'Senior Product Ops Manager', date: 'Thu, Nov 20 • 2:00 PM', interviewer: 'Hannah Abbott', brief: 'Focus on cross-functional launch metrics, SQL reporting, and incident triage workflows.' },
      { company: 'Meta', role: 'Product Operations Lead', date: 'Mon, Nov 24 • 4:30 PM', interviewer: 'Daniel Cho', brief: 'Prepare two structured examples around scaling internal tooling and stakeholder alignment.' },
    ],
    feedback: [
      { company: 'Wise · Recruiter Screen', outcome: 'Advancing to Next Round', score: '5/5', notes: 'Discussed KPI dashboards and international expansion. Follow-up thank-you note dispatched by specialist.' },
    ],
  },
  {
    id: 'cl-102',
    name: 'Marcus Vance',
    email: 'marcus.v@example.com',
    role: 'Senior Data Analyst',
    location: 'Remote (US)',
    packageId: 'accelerator',
    quota: 3,
    offerStage: 0,
    specialistId: 'david',
    appsSubmitted: 54,
    applications: [
      { company: 'Instacart', role: 'Senior Growth Data Analyst', resume: 'Marcus_Data_v2.pdf', date: 'Nov 17, 2026', status: 'Interview Scheduled' },
      { company: 'Snowflake', role: 'BI & Analytics Lead', resume: 'Marcus_Data_v2.pdf', date: 'Nov 15, 2026', status: 'Recruiter Reviewing' },
    ],
    responses: [
      { company: 'Instacart', sender: 'Chloe Park (Recruiter)', time: '5h ago', message: 'We enjoyed reviewing your retention modeling work. Are you available Friday for an introductory call?' },
    ],
    interviews: [
      { company: 'Instacart', role: 'Senior Growth Data Analyst', date: 'Fri, Nov 21 • 11:00 AM', interviewer: 'Chloe Park', brief: 'Review cohort churn analysis and A/B experimentation frameworks.' },
    ],
    feedback: [],
  },
  {
    id: 'cl-103',
    name: 'Aisha Patel',
    email: 'aisha.patel@example.com',
    role: 'Staff UX Designer',
    location: 'Hybrid / New York',
    packageId: 'accelerator',
    quota: 3,
    offerStage: 0,
    specialistId: 'elena',
    appsSubmitted: 80,
    applications: [
      { company: 'Airbnb', role: 'Staff Product Designer', resume: 'Aisha_UX_v3.pdf', date: 'Nov 16, 2026', status: 'Interview Scheduled' },
    ],
    responses: [
      { company: 'Airbnb', sender: 'Devon Brooks (Design Recruiter)', time: '1d ago', message: 'Excited to invite you to a portfolio walkthrough with our Design Director.' },
    ],
    interviews: [
      { company: 'Airbnb', role: 'Staff Product Designer', date: 'Wed, Nov 19 • 3:00 PM', interviewer: 'Devon Brooks', brief: 'Present two end-to-end case studies highlighting measurable conversion lift.' },
    ],
    feedback: [],
  },
];
