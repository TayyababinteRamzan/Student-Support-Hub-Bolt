# Project memory

## Product intent & audience

- Assignment deliverable: "AI for Student Support Services" — research write-up + working app prototype, submitted as a public GitHub repo link (repo not yet created/uploaded by user).
- App chosen: "Student Support Hub" — audience is college students seeking campus support; secondary audience is the grader reviewing the research.

## Brand personality & voice

- Supportive, clear, honest; AI features include disclaimers and crisis referrals (wellbeing topics route to counseling).
- Research content written with honest evaluation: prototype is promising but not production-ready, with concrete next steps.

## Visual design & UX direction

- Four sections via top navigation: Support Desk, Resource Directory, AI Assistant, Research Report — all four preserved intact through revisions.
- Support Desk: category (academic, wellbeing, financial, technical, career) + urgency picker, live "AI triage preview" before submit, "Recently submitted" list.
- Resource Directory: 10 seeded campus services, keyword search + category filters.
- AI Assistant: chat-style routing of questions to offices (rule-based, not LLM-backed).
- Research Report: full assignment rendered in-app (three AI areas, impact, platform comparison, readiness evaluation) plus a References section with short notes on what each source confirms, and source links attached to each platform in the comparison table.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons; `@/` path alias for imports; README documents stack/setup for GitHub submission.
- Backend is **Supabase** (verified: code imports `@supabase/supabase-js`, connects via `VITE_SUPABASE_URL`; tables `support_tickets`, `support_resources` with row-level security). "Bolt Database" is only the name of the management tool used, not the backend — report correctly says Supabase throughout.
- Platform comparison surveyed Google AI Studio, Opal, Bolt.new, Lovable, Supabase; Bolt.new chosen for build. Free-tier facts verified against official pages: Bolt (~1M tokens/month, 300K/day, no card), Lovable (5 credits/day, ~30/month), AI Studio (free Gemini API key, no card), Opal (free Google Labs beta, availability expanded beyond US), Supabase (free Postgres/auth/APIs/storage).
- References section uses eight official/live source links covering all five platforms.
- GitHub submission note corrected: states the project is **not yet uploaded** and lists steps (create public repo, upload files, submit link); user must do this manually.
- Single-tenant, no auth; persistence via Supabase; Supabase MCP used for migration/seed since shell env vars unavailable.
- "AI" features are rule-based heuristics over the resource directory, not a hosted LLM.
- Constraints: no rebuild, publish, purchases, or paid service activation; preserve existing design/features.

## Open questions & assumptions

- No auth — assumption that single-tenant demo persistence suffices for grading.
- Platform comparison and readiness verdicts are static research content, not sourced live from an AI research tool.
- Assumption: grader evaluates the repo link; user must create and make the repo public.
- Whether a real LLM should back the Assistant is unaddressed (current version is deterministic).