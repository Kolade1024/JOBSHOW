import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useClients } from '../context/ClientsContext';
import { useToast } from '../context/ToastContext';
import { SPECIALISTS } from '../data/specialists';
import { getPackage } from '../data/packages';
import { Select, SelectField, TextAreaField, TextField } from '../components/Field';
import Tabs from '../components/Tabs';
import { Briefcase, Calendar, FileText, Inbox, Message, Target } from '../components/icons';
import { Avatar, Badge, Button, Card, CardHeader, EmptyState, PageHeader, QuotaMeter } from '../components/ui';

const TAB_IDS = ['applications', 'responses', 'interviews'];

function statusTone(status) {
  if (status.includes('Interview')) return 'success';
  if (status.includes('Reviewing')) return 'accent';
  return 'neutral';
}

/* ------------------------------------------------------------------ */
/* Applications                                                        */
/* ------------------------------------------------------------------ */
function ApplicationsTab({ client }) {
  const apps = client.applications;
  return (
    <Card className="overflow-hidden">
      <CardHeader title="Applications" description="Curated and submitted by your specialist, updated daily." />
      {apps.length === 0 ? (
        <EmptyState icon={Briefcase} title="No applications yet">
          Once your specialist is paired, tailored applications will be logged here every day.
        </EmptyState>
      ) : (
        <>
          <div className="mt-4 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <caption className="sr-only">Submitted applications</caption>
              <thead>
                <tr className="text-[12.5px] text-ink-2">
                  <th scope="col" className="py-2.5 pl-6 pr-3 font-medium">Company and role</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Tailored resume</th>
                  <th scope="col" className="px-3 py-2.5 font-medium">Applied</th>
                  <th scope="col" className="py-2.5 pl-3 pr-6 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {apps.map((app, i) => (
                  <tr
                    key={apps.length - i}
                    className="animate-item-in border-t border-line transition-colors duration-150 hover:bg-subtle/50"
                  >
                    <td className="py-3 pl-6 pr-3">
                      <div className="font-medium text-ink">{app.company}</div>
                      <div className="text-[12.5px] text-ink-2">{app.role}</div>
                    </td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-2">
                        <FileText className="size-3.5 text-ink-3" />
                        {app.resume}
                      </span>
                    </td>
                    <td className="tabular whitespace-nowrap px-3 py-3 text-[13px] text-ink-2">{app.date}</td>
                    <td className="py-3 pl-3 pr-6">
                      <Badge tone={statusTone(app.status)}>
                        {app.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 divide-y divide-line border-t border-line md:hidden">
            {apps.map((app, i) => (
              <li key={apps.length - i} className="animate-item-in px-5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-ink">{app.company}</p>
                    <p className="text-[12.5px] text-ink-2">{app.role}</p>
                  </div>
                  <Badge tone={statusTone(app.status)} className="shrink-0">
                    {app.status}
                  </Badge>
                </div>
                <p className="tabular mt-1.5 text-[12.5px] text-ink-2">
                  {app.date} · {app.resume}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Responses                                                           */
/* ------------------------------------------------------------------ */
function ResponsesTab({ client }) {
  const list = client.responses;
  return (
    <Card>
      <CardHeader
        title="Employer responses"
        description="Interview requests, profile views and assessment updates logged from your inbox."
      />
      {list.length === 0 ? (
        <EmptyState icon={Inbox} title="No responses yet">
          Recruiter replies appear here as soon as your specialist logs them.
        </EmptyState>
      ) : (
        <ul className="mt-4 divide-y divide-line border-t border-line">
          {list.map((r, i) => (
            <li key={list.length - i} className="flex animate-item-in gap-3.5 px-5 py-4 sm:px-6">
              <Avatar name={r.company} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="text-[13.5px] text-ink">
                    <span className="font-medium">{r.company}</span>
                    <span className="text-ink-2"> · {r.sender}</span>
                  </p>
                  <span className="tabular text-[12.5px] text-ink-2">{r.time}</span>
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-ink-2">{r.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Interviews + feedback                                               */
/* ------------------------------------------------------------------ */
const INITIAL_FEEDBACK = { company: '', outcome: 'Advancing to Next Round', score: '4/5', notes: '' };

function FeedbackForm({ clientId }) {
  const { addFeedback } = useClients();
  const showToast = useToast();
  const [form, setForm] = useState(INITIAL_FEEDBACK);
  const companyRef = useRef(null);
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    addFeedback(clientId, { ...form, company: form.company.trim(), notes: form.notes.trim() });
    setForm(INITIAL_FEEDBACK);
    companyRef.current?.focus();
    showToast('Feedback saved to the specialist log.');
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <TextField
        ref={companyRef}
        label="Company and round"
        required
        value={form.company}
        onChange={set('company')}
        placeholder="Stripe, hiring manager round"
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <SelectField label="Outcome" value={form.outcome} onChange={set('outcome')}>
          <option>Advancing to Next Round</option>
          <option>Awaiting Final Decision</option>
          <option>Follow-Up Coaching Requested</option>
        </SelectField>
        <SelectField label="Confidence" value={form.score} onChange={set('score')}>
          <option value="5/5">5 / 5 · Exceptional</option>
          <option value="4/5">4 / 5 · Strong</option>
          <option value="3/5">3 / 5 · Moderate</option>
        </SelectField>
      </div>
      <TextAreaField
        label="Debrief notes"
        required
        value={form.notes}
        onChange={set('notes')}
        placeholder="Topics covered, who you spoke with, and agreed next steps"
      />
      <div className="flex justify-end pt-1">
        <Button type="submit" variant="primary">
          Save feedback
        </Button>
      </div>
    </form>
  );
}

function InterviewsTab({ client }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          title="Confirmed interviews"
          description="Interviewer context and a preparation brief for every call."
        />
        {client.interviews.length === 0 ? (
          <EmptyState icon={Calendar} title="No interviews scheduled">
            Confirmed interviews and their prep briefs will appear here automatically.
          </EmptyState>
        ) : (
          <div className="grid grid-cols-1 gap-3 p-5 sm:p-6 md:grid-cols-2">
            {client.interviews.map((iv, i) => (
              <article
                key={client.interviews.length - i}
                className="animate-item-in rounded-xl border border-line p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="success">
                    Confirmed
                  </Badge>
                  <span className="tabular inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink">
                    <Calendar className="size-3.5 text-ink-2" />
                    {iv.date}
                  </span>
                </div>
                <h3 className="mt-3 text-[15px] font-semibold text-ink">{iv.company}</h3>
                <p className="text-[13px] text-ink-2">
                  {iv.role} · with {iv.interviewer}
                </p>
                <div className="mt-4 rounded-lg bg-subtle px-3.5 py-3">
                  <p className="text-[12.5px] font-medium text-ink">Preparation brief</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-2">{iv.brief}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">Log post-interview feedback</h2>
          <p className="mb-5 mt-0.5 text-[13px] text-ink-2">Your specialist uses this to write tailored follow-ups.</p>
          <FeedbackForm key={client.id} clientId={client.id} />
        </Card>

        <Card>
          <CardHeader title="Debrief history" description="Notes shared between you and your specialist." />
          {client.feedback.length === 0 ? (
            <EmptyState icon={Message} title="No debriefs yet">
              After your next interview, log how it went and it will appear here.
            </EmptyState>
          ) : (
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {client.feedback.map((f, i) => (
                <li key={client.feedback.length - i} className="animate-item-in px-5 py-4 sm:px-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[13.5px] font-medium text-ink">{f.company}</p>
                    <span className="flex items-center gap-1.5">
                      <Badge tone="accent">{f.outcome}</Badge>
                      <Badge>{f.score || '4/5'}</Badge>
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{f.notes}</p>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */
function SpecialistCard({ client }) {
  const showToast = useToast();
  const unassigned = client.specialistId === 'unassigned';
  const spec = SPECIALISTS[client.specialistId] || SPECIALISTS.unassigned;
  return (
    <Card className="flex flex-col justify-between gap-5 p-5 sm:p-6">
      <div className="flex items-center gap-3.5">
        {unassigned ? <Avatar pending size="lg" /> : <Avatar src={spec.img} name={spec.name} size="lg" />}
        <div className="min-w-0">
          <p className="text-[12.5px] font-medium text-ink-2">Your Job Specialist</p>
          <p className="truncate text-[15px] font-semibold text-ink">{unassigned ? 'Being paired' : spec.name}</p>
          <p className="truncate text-[13px] text-ink-2">
            {unassigned ? 'A specialist is assigned within 24 hours.' : spec.specialty}
          </p>
        </div>
      </div>
      <Button
        className="w-full sm:w-auto sm:self-start"
        onClick={() => showToast(unassigned ? 'Message sent to the JobShow concierge desk.' : `Message sent to ${spec.name}.`)}
      >
        <Message /> Message {unassigned ? 'concierge' : spec.name.split(' ')[0]}
      </Button>
    </Card>
  );
}

export default function ClientPortal() {
  const { clients, activeClient: client, setActiveClientId } = useClients();
  const [params, setParams] = useSearchParams();
  const tabParam = params.get('tab');
  const tab = TAB_IDS.includes(tabParam) ? tabParam : 'applications';
  const setTab = (id) => setParams(id === 'applications' ? {} : { tab: id }, { replace: true });

  const pkg = getPackage(client.packageId);

  const tabs = [
    { id: 'applications', label: 'Applications', count: client.applications.length },
    { id: 'responses', label: 'Responses', count: client.responses.length },
    { id: 'interviews', label: 'Interviews', count: client.interviews.length },
  ];

  return (
    <>
      <PageHeader
        eyebrow={
          <span className="inline-flex items-center gap-2">
            Client Portal
            <span className="text-ink-3" aria-hidden="true">/</span>
            <span className="font-medium text-accent-ink">{pkg.name}</span>
          </span>
        }
        title={client.name}
        description={`Targeting ${client.role} · ${client.location}`}
        actions={
          <div className="flex items-center gap-2">
            <label htmlFor="client-switch" className="text-[13px] text-ink-2">
              Viewing
            </label>
            <Select
              id="client-switch"
              value={client.id}
              onChange={(e) => setActiveClientId(e.target.value)}
              className="w-[200px]"
              selectClassName="!h-9 font-medium"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
        }
      />

      <div key={client.id} className="animate-page-in">
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SpecialistCard client={client} />
          </div>
          <Card className="grid grid-cols-2 gap-px overflow-hidden bg-line sm:grid-cols-4 lg:col-span-8 [&>*]:bg-surface">
            <Metric label="Applications" value={client.appsSubmitted} />
            <Metric label="Responses" value={client.responses.length} />
            <Metric label="Offer stage" value={client.offerStage} />
            <div className="col-span-2 flex flex-col justify-between gap-3 p-4 sm:col-span-1 sm:p-5">
              <span className="flex items-center gap-1.5 text-[12.5px] font-medium text-ink-2">
                <Target className="size-3.5" /> Interviews
              </span>
              <div>
              <span className="display tabular block text-[26px] font-semibold leading-none text-ink">
                {client.interviews.length}
                <span className="text-[16px] text-ink-2"> / {client.quota}</span>
              </span>
              <QuotaMeter done={client.interviews.length} quota={client.quota} showLabel={false} className="mt-3" />
              </div>
            </div>
          </Card>
        </div>

        <Tabs items={tabs} value={tab} onChange={setTab} idBase="portal" label="Client activity" className="mb-6" />

        <div
          key={tab}
          id={`portal-panel-${tab}`}
          role="tabpanel"
          aria-labelledby={`portal-tab-${tab}`}
          tabIndex={0}
          className="animate-fade-in rounded-xl focus-visible:outline-offset-4"
        >
          {tab === 'applications' && <ApplicationsTab client={client} />}
          {tab === 'responses' && <ResponsesTab client={client} />}
          {tab === 'interviews' && <InterviewsTab client={client} />}
        </div>
      </div>
    </>
  );
}

function Metric({ label, value }) {
  return (
    <div className="flex flex-col justify-between gap-3 p-4 sm:p-5">
      <span className="text-[12.5px] font-medium text-ink-2">{label}</span>
      <span className="display tabular block text-[26px] font-semibold leading-none text-ink">{value}</span>
    </div>
  );
}

