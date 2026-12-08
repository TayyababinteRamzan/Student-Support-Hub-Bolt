import type { Category } from './types';

export interface AiArea {
  title: string;
  problem: string;
  solution: string;
  learningImpact: string;
  supportImpact: string;
}

export const AI_AREAS: AiArea[] = [
  {
    title: 'AI Academic Tutoring & Study Support',
    problem:
      'Students often get stuck on coursework at night or on weekends when tutoring centers are closed, and they hesitate to ask questions in class where others might judge them.',
    solution:
      'A course-aware AI tutor available 24/7 that explains concepts step by step, generates practice problems at the right difficulty, and adapts its explanations to each student\u2019s level. The college supplies course materials so answers stay aligned with the syllabus.',
    learningImpact:
      'Students get immediate help at the moment of confusion, which keeps them from falling behind. Personalized pacing and unlimited practice raise mastery of fundamentals, and early metrics like quiz scores and assignment completion become visible weeks before midterms.',
    supportImpact:
      'Cuts pressure on peer-tutoring capacity for routine questions, and frees tutors to focus on deep, high-value sessions. Staff can see aggregate "topics students struggle with most" data and adjust lectures proactively.',
  },
  {
    title: 'AI-Powered Wellbeing Check-ins & Early Alerts',
    problem:
      'Counseling centers are overloaded and most struggling students never self-identify until a crisis. Advisors usually find out about a problem only after missed classes show up in the gradebook.',
    solution:
      'A private, judgment-free AI companion that does regular wellbeing check-ins, teaches coping techniques, and — with student consent — flags patterns (chronic stress, isolation, repeated missed deadlines) to a human advisor as an early-alert signal, never as a diagnosis.',
    learningImpact:
      'Students whose stress is caught early miss fewer classes and submit more work on time. Reducing untreated anxiety measurably improves retention between semesters.',
    supportImpact:
      'Counselors spend time on students who need real attention instead of triage-by-queue. The consent-based alert system turns support from reactive to proactive, and the AI is always honest that it is not a replacement for a human professional.',
  },
  {
    title: 'AI Support-Desk Triage & Resource Navigation',
    problem:
      'Support requests (financial aid, IT, accessibility, housing) arrive across disconnected offices. Students are bounced between departments, and urgent requests sit in a shared inbox for days.',
    solution:
      'An AI triage layer that reads every incoming request, summarizes it, detects urgency, routes it to the correct office, and suggests the top matching campus resources to the student instantly — exactly what this prototype\u2019s Support Desk demonstrates.',
    learningImpact:
      'Fewer days lost to administrative dead-ends means students resolve enrollment, aid, and tech blockers before they become academic ones. A blocked laptop or unresolved aid question no longer costs two weeks of coursework.',
    supportImpact:
      'Staff start each shift with pre-summarized, prioritized, correctly-routed tickets instead of raw emails. Response time drops from days to hours, and no student falls through the cracks because their request landed in the wrong inbox.',
  },
];

export interface PlatformOption {
  name: string;
  freeTier: string;
  strengths: string;
  limitations: string;
  verdict: 'chosen' | 'considered' | 'not-suitable';
  url: string;
}

export const PLATFORMS: PlatformOption[] = [
  {
    name: 'Bolt.new',
    freeTier: 'Free plan with a monthly token allowance and a daily limit (about 1M tokens/month, 300K per day), no credit card required',
    strengths:
      'Generates a complete full-stack app (frontend + database + auth) from a plain-language prompt, deploys instantly with a shareable URL, and supports Supabase out of the box. This prototype was built and shipped with it.',
    limitations:
      'Token allowance on the free tier limits how much iterating you can do per day; very complex multi-page logic may need several prompts.',
    verdict: 'chosen',
    url: 'https://bolt.new',
  },
  {
    name: 'Lovable',
    freeTier: 'Free plan with 5 build credits per day (capped around 30 per month) and publishing to a lovable.app subdomain',
    strengths:
      'Similar prompt-to-app builder with a polished UI output and GitHub sync. Strong for quickly producing good-looking React apps.',
    limitations:
      'Free credits run out quickly after the first build; iterating on an existing app consumes credits fast.',
    verdict: 'considered',
    url: 'https://lovable.dev',
  },
  {
    name: 'Google AI Studio',
    freeTier: 'Free Gemini API tier with a free API key, no credit card required; per-model rate limits apply',
    strengths:
      'Best free option for building and testing the AI pieces themselves (tutoring chat, triage summaries) with Gemini models, and prompts can be shared as links.',
    limitations:
      'It is a model playground, not an app builder — there is no database, no accounts, no deployment, so a full student-facing system cannot be built in it alone.',
    verdict: 'considered',
    url: 'https://aistudio.google.com',
  },
  {
    name: 'Google Opal',
    freeTier: 'Free during its Google Labs public beta, with usage limits; availability has expanded beyond the original US-only launch',
    strengths:
      'Visual chaining of AI mini-apps and workflows (e.g. a "summarize and route ticket" chain) with no code.',
    limitations:
      'Preview availability is region-limited, and it builds AI workflows rather than a full-stack app with a database and UI students can log into.',
    verdict: 'considered',
    url: 'https://opal.withgoogle.com',
  },
  {
    name: 'Supabase',
    freeTier: 'Free hosted Postgres database with authentication, instant APIs, edge functions, and storage',
    strengths:
      'The free tier is genuinely production-capable: Postgres, row-level security, auth, and a realtime API. It is the natural backend partner for any AI-built frontend.',
    limitations:
      'It is backend-only — there is no UI builder, so it cannot be the whole solution by itself; this is why Bolt + Supabase is the recommended pairing.',
    verdict: 'considered',
    url: 'https://supabase.com',
  },
];

export interface Reference {
  label: string;
  url: string;
  note: string;
}

export const REFERENCES: Reference[] = [
  {
    label: 'Bolt.new — homepage and pricing',
    url: 'https://bolt.new/pricing',
    note: 'Official pricing page confirming the free plan (monthly token allowance, daily limit, no credit card required).',
  },
  {
    label: 'Bolt Help Center — Intro to Bolt',
    url: 'https://support.bolt.new/get-started/intro-bolt',
    note: 'Official documentation on what Bolt builds (full-stack web apps from a prompt) and how it works.',
  },
  {
    label: 'Lovable — pricing',
    url: 'https://lovable.dev/pricing',
    note: 'Official pricing page confirming the free plan (daily build credits, monthly cap, lovable.app subdomain).',
  },
  {
    label: 'Google AI Studio',
    url: 'https://aistudio.google.com',
    note: 'Official workspace for building and testing with Gemini models and obtaining a free API key.',
  },
  {
    label: 'Gemini API documentation — rate limits and free tier',
    url: 'https://ai.google.dev/gemini-api/docs/rate-limits',
    note: 'Official Google documentation on the Gemini API free tier and its per-model limits.',
  },
  {
    label: 'Google Opal',
    url: 'https://opal.withgoogle.com',
    note: 'Official Google Labs site for Opal, the no-code builder for AI mini-apps, free during public beta.',
  },
  {
    label: 'Supabase — homepage and pricing',
    url: 'https://supabase.com/pricing',
    note: 'Official pricing page confirming the free tier (Postgres database, auth, APIs, edge functions, storage).',
  },
  {
    label: 'Supabase documentation — Row Level Security',
    url: 'https://supabase.com/docs/guides/database/postgres/row-level-security',
    note: 'Official documentation on row-level security, used in this prototype to protect the tickets and resources tables.',
  },
];

export interface ReadinessCheck {
  dimension: string;
  status: 'pass' | 'partial' | 'fail';
  finding: string;
}

export const READINESS_CHECKS: ReadinessCheck[] = [
  {
    dimension: 'Core functionality',
    status: 'pass',
    finding:
      'Students can submit a support request, receive instant AI-style triage, and see matching resources. Requests persist in a real database and survive reloads. Works on phones as well as desktops.',
  },
  {
    dimension: 'Data protection & privacy',
    status: 'pass',
    finding:
      'All data lives in a hosted Postgres database with row-level security enabled — it is not stored in the browser. The prototype collects only a name and email and stores no sensitive health or financial data. A production version would need a privacy notice and data-retention policy.',
  },
  {
    dimension: 'Accessibility',
    status: 'partial',
    finding:
      'Semantic HTML, labeled form fields, keyboard-navigable tabs, and strong color contrast are in place. Not yet audited with a screen reader or against the full WCAG checklist, which a college would require before launch.',
  },
  {
    dimension: 'Content accuracy & AI safety',
    status: 'partial',
    finding:
      'Resource information is editable seed data in the database, and the triage assistant uses transparent keyword logic rather than an opaque model. A production version should connect live AI (e.g. Gemini via Google AI Studio) with human review of every AI summary before staff act on it.',
  },
  {
    dimension: 'Support & operations',
    status: 'fail',
    finding:
      'There is no staff-side dashboard for counselors and advisors to claim and resolve tickets, no notifications, and no integration with the college\u2019s single sign-on. These are required before real students depend on it.',
  },
  {
    dimension: 'Cost & sustainability',
    status: 'pass',
    finding:
      'Built entirely on free tiers (Bolt.new free plan for the app, Supabase free tier for the backend). A college pilot could run at zero software cost; scaling would require only modest paid-tier upgrades.',
  },
];

export const VERDICT = {
  headline: 'Verdict: promising prototype, not yet production-ready',
  body:
    'The app is stable and genuinely useful for demonstrating the concept, and the free-tier stack proves a college could pilot it at no cost. It is NOT ready for real students to rely on yet: there is no staff workflow, no single sign-on, no accessibility audit, and the AI should be reviewed by humans before acting on any request. Recommended next steps: (1) add an advisor dashboard for owning and resolving tickets, (2) connect a live AI model with human-in-the-loop review, (3) run a WCAG accessibility audit, and (4) run a closed pilot with 20-30 students and a feedback survey.',
};
