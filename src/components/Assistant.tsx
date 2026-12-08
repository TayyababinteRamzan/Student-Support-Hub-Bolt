import { useState } from 'react';
import { Bot, Sparkles, User } from 'lucide-react';
import type { SupportResource } from '../lib/types';

interface Props {
  resources: SupportResource[];
}

interface Message {
  role: 'user' | 'assistant';
  text: string;
  resources?: SupportResource[];
}

interface Intent {
  keywords: string[];
  reply: string;
  category: SupportResource['category'];
}

const INTENTS: Intent[] = [
  {
    keywords: ['tutor', 'study', 'exam', 'homework', 'grade', 'failing', 'class', 'course'],
    reply:
      'For academic challenges, the Academic Coaching Center can build a study plan with you, and Peer Tutoring offers free drop-in help for math, science, and writing. Both are free — would you like me to draft a support request so a coach reaches out?',
    category: 'academic',
  },
  {
    keywords: ['stress', 'anxious', 'anxiety', 'depress', 'lonely', 'sleep', 'overwhelmed', 'burnout', 'crisis'],
    reply:
      'I\u2019m sorry you\u2019re feeling this way — you\u2019re not alone and support is available. Counseling & Wellness Services offers confidential appointments and a 24/7 crisis line. If you are in immediate danger, please call the crisis line or emergency services right away. I can also submit a wellbeing request so a counselor contacts you.',
    category: 'wellbeing',
  },
  {
    keywords: ['food', 'hungry', 'meal', 'groceries', 'eat'],
    reply:
      'The Student Food Pantry gives free groceries to any student — no application or paperwork needed. The Office of Financial Aid can also discuss emergency support. You should not have to study hungry.',
    category: 'wellbeing',
  },
  {
    keywords: ['tuition', 'financial aid', 'fafsa', 'scholarship', 'grant', 'money', 'rent', 'broke'],
    reply:
      'The Office of Financial Aid helps with FAFSA renewal, scholarship searches, and emergency grants. There\u2019s also an Emergency Book & Supply Fund for surprise costs like a textbook or laptop charger. Which of these sounds closest?',
    category: 'financial',
  },
  {
    keywords: ['wifi', 'laptop', 'password', 'login', 'computer', 'canvas', 'portal', 'internet'],
    reply:
      'The IT Help Desk handles Wi-Fi, passwords, course-system access, and can lend you a laptop for the semester. If it\u2019s blocking your coursework, mark a request as high urgency and mention it\u2019s affecting classes.',
    category: 'technical',
  },
  {
    keywords: ['accessibility', 'disability', 'accommodation', 'adhd', 'dyslexia', 'extra time'],
    reply:
      'Accessibility Services sets up accommodation letters, extended-time exams, and assistive technology. You register once per academic year — I can help you start that request now.',
    category: 'technical',
  },
  {
    keywords: ['resume', 'job', 'internship', 'career', 'interview', 'cv'],
    reply:
      'The Career Studio does resume reviews, mock interviews, and internship matching, with AI resume feedback on their portal. First-generation students also have the First-Gen Success Program with a dedicated advisor.',
    category: 'career',
  },
];

function respond(input: string, resources: SupportResource[]): Message {
  const text = input.toLowerCase();
  const intent = INTENTS.find((i) => i.keywords.some((k) => text.includes(k)));
  if (!intent) {
    return {
      role: 'assistant',
      text: 'I can point you to help with academics, wellbeing, money, tech problems, or careers. Try asking something like "I\u2019m stressed about exams" or "my laptop broke" — or submit a request through the Support Desk and a staff member will follow up.',
    };
  }
  const matched = resources
    .filter((r) => r.category === intent.category)
    .slice(0, 2);
  return { role: 'assistant', text: intent.reply, resources: matched };
}

const SUGGESTIONS = [
  'I\u2019m overwhelmed and can\u2019t focus',
  'I can\u2019t afford my textbooks',
  'My laptop won\u2019t connect to wifi',
  'I\u2019m failing my math class',
];

export default function Assistant({ resources }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Hi, I\u2019m the support assistant. Describe what\u2019s going on in your own words and I\u2019ll point you to the right campus service. I\u2019m a demo assistant — for anything urgent, please contact Counseling & Wellness or emergency services directly.',
    },
  ]);
  const [input, setInput] = useState('');

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: 'user', text: trimmed }, respond(trimmed, resources)]);
    setInput('');
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center gap-2 mb-1">
        <Sparkles className="h-5 w-5 text-teal-700" aria-hidden />
        <h2 className="text-2xl font-semibold tracking-tight">Support assistant</h2>
      </div>
      <p className="text-slate-600 text-sm mb-6">
        A guided assistant that routes common situations to the right campus office.
        In production this would be powered by a live AI model with human oversight.
      </p>

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm flex flex-col h-[28rem]">
        <div className="flex-1 overflow-y-auto p-4 space-y-4" aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`flex gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.role === 'user' ? 'bg-slate-200' : 'bg-teal-700'
                }`}
              >
                {m.role === 'user' ? (
                  <User className="h-4 w-4 text-slate-600" aria-hidden />
                ) : (
                  <Bot className="h-4 w-4 text-white" aria-hidden />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-800'
                }`}
              >
                <p>{m.text}</p>
                {m.resources && m.resources.length > 0 && (
                  <ul className="mt-2 space-y-1.5">
                    {m.resources.map((r) => (
                      <li key={r.id} className="bg-white rounded-lg border border-slate-200 px-3 py-2">
                        <p className="font-medium text-slate-800 text-xs">{r.title}</p>
                        <p className="text-slate-500 text-xs">{r.location}</p>
                        {r.contact && <p className="text-slate-500 text-xs">{r.contact}</p>}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 p-3">
          <div className="flex flex-wrap gap-2 mb-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="text-xs px-3 py-1.5 rounded-full border border-slate-200 bg-slate-50 text-slate-600 hover:border-teal-400 hover:text-teal-800 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Message the support assistant"
              placeholder="Type your question…"
              maxLength={500}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
