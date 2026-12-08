import { useEffect, useState } from 'react';
import type { SupportResource, NewTicket, SupportTicket } from './lib/types';
import { supabase } from './lib/supabase';
import Header from './components/Header';
import SupportDesk from './components/SupportDesk';
import ResourceDirectory from './components/ResourceDirectory';
import Assistant from './components/Assistant';
import ResearchReport from './components/ResearchReport';

type Tab = 'desk' | 'resources' | 'assistant' | 'report';

export default function App() {
  const [tab, setTab] = useState<Tab>('desk');
  const [resources, setResources] = useState<SupportResource[]>([]);
  const [resourcesLoading, setResourcesLoading] = useState(true);
  const [resourcesError, setResourcesError] = useState<string | null>(null);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [dbOffline, setDbOffline] = useState(false);

  const loadResources = async () => {
    setResourcesLoading(true);
    setResourcesError(null);
    const { data, error } = await supabase
      .from('support_resources')
      .select('*')
      .order('title');
    if (error) {
      setResourcesError('Could not load the resource directory. Please try again.');
      setDbOffline(true);
    } else if (data) {
      setResources(data);
    }
    setResourcesLoading(false);
  };

  const loadTickets = async () => {
    const { data, error } = await supabase
      .from('support_tickets')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(50);
    if (error) {
      setDbOffline(true);
    } else if (data) {
      setTickets(data);
    }
  };

  useEffect(() => {
    loadResources();
    loadTickets();
  }, []);

  const submitTicket = async (ticket: NewTicket): Promise<SupportTicket> => {
    const { data, error } = await supabase
      .from('support_tickets')
      .insert(ticket)
      .select()
      .single();
    if (error || !data) {
      setDbOffline(true);
      throw new Error(
        error?.message ?? 'Your request could not be saved. Please try again.'
      );
    }
    setTickets((prev) => [data, ...prev]);
    return data;
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      {dbOffline && (
        <div className="bg-red-50 border-b border-red-200 text-red-800 text-sm px-4 py-2.5 text-center">
          The app could not reach the database just now — submitted requests may not
          be saved. Please try again in a moment.
        </div>
      )}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <nav
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Sections"
        >
          {(
            [
              ['desk', 'Support Desk'],
              ['resources', 'Resource Directory'],
              ['assistant', 'AI Assistant'],
              ['report', 'Research Report'],
            ] as [Tab, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              role="tab"
              aria-selected={tab === value}
              onClick={() => setTab(value)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                tab === value
                  ? 'bg-teal-700 text-white border-teal-700 shadow-sm'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:text-teal-800'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {tab === 'desk' && (
          <SupportDesk
            onSubmit={submitTicket}
            recentTickets={tickets}
            resources={resources}
          />
        )}
        {tab === 'resources' && (
          <ResourceDirectory
            resources={resources}
            loading={resourcesLoading}
            error={resourcesError}
            onRetry={loadResources}
          />
        )}
        {tab === 'assistant' && <Assistant resources={resources} />}
        {tab === 'report' && <ResearchReport />}
      </main>
      <footer className="border-t border-slate-200 mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-sm text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <p>
            Student Support Hub — an AI for Student Support Services prototype built
            with Bolt.new and Supabase.
          </p>
          <p>Educational prototype. Not a substitute for emergency services.</p>
        </div>
      </footer>
    </div>
  );
}
