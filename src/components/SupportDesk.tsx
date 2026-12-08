import { useMemo, useState } from 'react';
import { CheckCircle2, Loader2, Send, Sparkles, AlertTriangle } from 'lucide-react';
import type { Category, NewTicket, Priority, SupportResource, SupportTicket } from '../lib/types';
import { CATEGORIES, CATEGORY_STYLES, PRIORITY_STYLES, STATUS_STYLES } from '../lib/types';

interface Props {
  onSubmit: (ticket: NewTicket) => Promise<SupportTicket>;
  recentTickets: SupportTicket[];
  resources: SupportResource[];
}

interface Triage {
  summary: string;
  matched: SupportResource[];
}

function triage(ticket: NewTicket, resources: SupportResource[]): Triage {
  const text = `${ticket.subject} ${ticket.message}`.toLowerCase();
  const categoryMatches = resources.filter((r) => r.category === ticket.category);
  const keywordMatches = resources.filter((r) =>
    r.tags.some((t) => text.includes(t.toLowerCase()))
  );
  const matched = Array.from(new Set([...keywordMatches, ...categoryMatches])).slice(0, 3);
  const priorityLine =
    ticket.priority === 'high'
      ? 'Marked urgent — this should reach a staff member the same day.'
      : ticket.priority === 'medium'
        ? 'Standard priority — a response within two working days is appropriate.'
        : 'Low urgency — can be batched with routine requests.';
  const summary = `A ${ticket.category} request: ${ticket.subject.trim()}. ${priorityLine}`;
  return { summary, matched };
}

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500';

export default function SupportDesk({ onSubmit, recentTickets, resources }: Props) {
  const [form, setForm] = useState<NewTicket>({
    student_name: '',
    email: '',
    category: 'academic',
    priority: 'medium',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SupportTicket | null>(null);
  const [error, setError] = useState<string | null>(null);

  const update = <K extends keyof NewTicket>(key: K, value: NewTicket[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const preview = useMemo(
    () =>
      form.subject.trim() && form.message.trim() ? triage(form, resources) : null,
    [form, resources]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    if (!form.student_name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please fill in your name, email, subject, and message.');
      return;
    }
    setSubmitting(true);
    try {
      const ticket = await onSubmit(form);
      setSubmitted(ticket);
      setForm({
        student_name: '',
        email: '',
        category: 'academic',
        priority: 'medium',
        subject: '',
        message: '',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      <section className="lg:col-span-3" aria-label="Submit a support request">
        <h2 className="text-2xl font-semibold tracking-tight mb-1">Submit a support request</h2>
        <p className="text-slate-600 text-sm mb-6">
          Tell us what you need. Your request is triaged instantly and saved for the
          support team — no account needed.
        </p>

        {submitted && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 flex gap-3">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden />
            <div className="text-sm text-emerald-900">
              <p className="font-medium">Request received, {submitted.student_name}.</p>
              <p className="mt-1 text-emerald-800">
                A confirmation would be sent to {submitted.email} in a production version.
                {submitted.priority === 'high'
                  ? ' Because you marked this urgent, staff are notified the same day.'
                  : ''}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                Your name
              </label>
              <input
                id="name"
                className={inputClass}
                value={form.student_name}
                onChange={(e) => update('student_name', e.target.value)}
                placeholder="Jordan Lee"
                maxLength={80}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="jordan.lee@college.edu"
                maxLength={120}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-slate-700 mb-1.5">
                What kind of help?
              </label>
              <select
                id="category"
                className={inputClass}
                value={form.category}
                onChange={(e) => update('category', e.target.value as Category)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div>
              <span className="block text-sm font-medium text-slate-700 mb-1.5">Urgency</span>
              <div className="flex gap-2" role="radiogroup" aria-label="Urgency">
                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    role="radio"
                    aria-checked={form.priority === p}
                    onClick={() => update('priority', p)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      form.priority === p
                        ? 'bg-teal-700 text-white border-teal-700'
                        : 'bg-white text-slate-600 border-slate-300 hover:border-teal-400'
                    }`}
                  >
                    {PRIORITY_STYLES[p].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1.5">
              Subject
            </label>
            <input
              id="subject"
              className={inputClass}
              value={form.subject}
              onChange={(e) => update('subject', e.target.value)}
              placeholder="e.g. Struggling to register for next semester's courses"
              maxLength={120}
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1.5">
              Details
            </label>
            <textarea
              id="message"
              rows={5}
              className={inputClass}
              value={form.message}
              onChange={(e) => update('message', e.target.value)}
              placeholder="Describe what's going on and what you've already tried. The more detail, the better the triage."
              maxLength={2000}
            />
            <p className="text-xs text-slate-400 mt-1">
              Don't include passwords, full financial account numbers, or medical details.
            </p>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 text-red-800 text-sm px-3 py-2.5 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
          >
            {submitting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : (
              <Send className="h-4 w-4" aria-hidden />
            )}
            {submitting ? 'Submitting…' : 'Submit request'}
          </button>
        </form>
      </section>

      <section className="lg:col-span-2 space-y-6" aria-label="Live triage preview">
        <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-5">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-4 w-4 text-teal-700" aria-hidden />
            <h3 className="text-sm font-semibold text-teal-900">Live AI triage preview</h3>
          </div>
          {preview ? (
            <div className="space-y-3">
              <p className="text-sm text-teal-950 leading-relaxed">{preview.summary}</p>
              {preview.matched.length > 0 ? (
                <div>
                  <p className="text-xs font-medium text-teal-800 uppercase tracking-wide mb-2">
                    Suggested resources
                  </p>
                  <ul className="space-y-2">
                    {preview.matched.map((r) => (
                      <li key={r.id} className="bg-white rounded-lg border border-teal-100 px-3 py-2">
                        <p className="text-sm font-medium text-slate-800">{r.title}</p>
                        <p className="text-xs text-slate-500">{r.location}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-xs text-teal-700">
                  Resource suggestions appear once the directory finishes loading.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-teal-800">
              Start filling in the form and an AI-style triage summary with suggested
              campus resources will appear here before you even submit.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Recently submitted</h3>
          {recentTickets.length === 0 ? (
            <p className="text-sm text-slate-500">
              No requests yet. Yours will show up here after you submit.
            </p>
          ) : (
            <ul className="space-y-3">
              {recentTickets.slice(0, 5).map((t) => (
                <li key={t.id} className="rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <p className="text-sm font-medium text-slate-800">{t.subject}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${STATUS_STYLES[t.status].chip}`}>
                      {STATUS_STYLES[t.status].label}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center gap-2 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${CATEGORY_STYLES[t.category].chip}`}>
                      {CATEGORY_STYLES[t.category].label}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${PRIORITY_STYLES[t.priority].chip}`}>
                      {PRIORITY_STYLES[t.priority].label} urgency
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
