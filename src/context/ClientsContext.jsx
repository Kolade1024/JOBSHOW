import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { INITIAL_CLIENTS } from '../data/clients';
import { SPECIALISTS } from '../data/specialists';
import { getPackage } from '../data/packages';

const ClientsContext = createContext(null);

const APP_COMPANIES = ['Linear', 'Figma', 'Vercel', 'Notion', 'Rippling'];
const INTERVIEW_COMPANIES = ['Google', 'Atlassian', 'Datadog', 'HubSpot', 'Anthropic'];

/**
 * Shared client state. Connects the Accelerator funnel -> Specialist CMS -> Client Portal.
 * Each action returns a short summary so callers can show a toast.
 */
export function ClientsProvider({ children }) {
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [activeClientId, setActiveClientId] = useState(INITIAL_CLIENTS[0].id);

  const updateClient = useCallback((clientId, updater) => {
    setClients((list) => list.map((c) => (c.id === clientId ? updater(c) : c)));
  }, []);

  const enrollClient = useCallback(
    ({ name, email, role, location, packageId }) => {
      const pkg = getPackage(packageId);
      const id = 'cl-' + (101 + clients.length);
      const newClient = {
        id,
        name,
        email,
        role,
        location,
        packageId,
        quota: pkg.quota,
        offerStage: 0,
        specialistId: 'unassigned',
        appsSubmitted: 0,
        applications: [],
        responses: [
          {
            company: 'JobShow Onboarding',
            sender: 'Concierge Desk',
            time: 'Just now',
            message: `Welcome ${name}. Your profile is queued in our Client Management System for Job Specialist pairing.`,
          },
        ],
        interviews: [],
        feedback: [],
      };
      setClients((list) => [newClient, ...list]);
      setActiveClientId(id);
      return newClient;
    },
    [clients.length],
  );

  const reassignSpecialist = useCallback(
    (clientId, specialistId) => {
      updateClient(clientId, (c) => ({ ...c, specialistId }));
    },
    [updateClient],
  );

  const addApplication = useCallback(
    (client) => {
      const appsSubmitted = client.appsSubmitted + 1;
      const company = APP_COMPANIES[appsSubmitted % APP_COMPANIES.length];
      updateClient(client.id, (c) => ({
        ...c,
        appsSubmitted: c.appsSubmitted + 1,
        applications: [
          {
            company,
            role: c.role,
            resume: `${c.name.split(' ')[0]}_ATS_Revamp.pdf`,
            date: 'Just now',
            status: 'Submitted',
          },
          ...c.applications,
        ],
      }));
      return company;
    },
    [updateClient],
  );

  const scheduleInterview = useCallback(
    (client) => {
      const company = INTERVIEW_COMPANIES[client.interviews.length % INTERVIEW_COMPANIES.length];
      const specName =
        client.specialistId === 'unassigned'
          ? 'JobShow Specialist'
          : SPECIALISTS[client.specialistId]?.name || 'JobShow Specialist';
      updateClient(client.id, (c) => ({
        ...c,
        interviews: [
          {
            company,
            role: c.role,
            date: 'Next Tue • 1:00 PM',
            interviewer: 'Senior Talent Partner',
            brief: `Preparation brief compiled by ${specName}. Highlight measurable delivery outcomes.`,
          },
          ...c.interviews,
        ],
        responses: [
          {
            company,
            sender: 'Talent Acquisition',
            time: 'Just now',
            message: `Hi ${c.name}, we reviewed your tailored application and would like to invite you for a first-round interview.`,
          },
          ...c.responses,
        ],
      }));
      return company;
    },
    [updateClient],
  );

  const addFeedback = useCallback(
    (clientId, entry) => {
      updateClient(clientId, (c) => ({ ...c, feedback: [entry, ...c.feedback] }));
    },
    [updateClient],
  );

  const activeClient = clients.find((c) => c.id === activeClientId) || clients[0];

  const value = useMemo(
    () => ({
      clients,
      activeClient,
      setActiveClientId,
      enrollClient,
      reassignSpecialist,
      addApplication,
      scheduleInterview,
      addFeedback,
    }),
    [clients, activeClient, enrollClient, reassignSpecialist, addApplication, scheduleInterview, addFeedback],
  );

  return <ClientsContext.Provider value={value}>{children}</ClientsContext.Provider>;
}

export const useClients = () => useContext(ClientsContext);
