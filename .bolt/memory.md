# Project memory

## Product intent & audience

- New assignment replaces the previous one ("Student Support Hub"): build and evaluate an AI chatbot for a local food business (catering + restaurant) that receives hundreds of daily inquiries.
- Deliverable requires: evaluation of whether to implement the chatbot, one advantage and one limitation, how human staff stay involved, and a functional web app answering questions about catering services, schedules, food selection, rates/quantity, availability, and food quality.
- Audience: course grader reviewing both the write-up and working prototype.
- Assistant asked user to choose between (1) replacing the old app in this project or (2) keeping both apps with a switcher; default if no answer is option 1. Old app recoverable via Bolt Version History. Awaiting user's choice.

## Brand personality & voice

- Customer-service tone: helpful, accurate, efficient; consistent with food-business context (warm, service-oriented).

## Visual design & UX direction

- Not yet designed for the new app. Chat-style conversational UI is implied by the task (customer asks questions, bot answers on the six topic areas).
- Previous app pattern likely reusable: chat-style assistant with rule-based topic routing plus supporting informational content.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); avoid installing extra UI/icon packages.
- Prior project used Supabase backend (`@supabase/supabase-js`, `VITE_SUPABASE_URL`, RLS tables) with Supabase MCP for migration/seed since shell env vars unavailable; reuse decision pending for the new app.
- Previous "AI" features were rule-based heuristics, not LLM-backed; same approach likely acceptable for the new chatbot unless a real LLM is requested.
- Workflow constraints: no rebuild/publish/purchases/paid activations; assignments submitted as public GitHub repo links created manually by the user (README documents stack/setup).
- Previous repo note: Student Support Hub was never uploaded to GitHub; may be moot if the app is replaced.

## Open questions & assumptions

- Replace vs. keep-both decision unresolved (defaulting to replace).
- Should the chatbot be rule-based or LLM-backed? Rule-based assumed sufficient for an assignment.
- No data source specified for menus, rates, schedules — seed data must be invented/realistic.
- Whether the written evaluation (advantage/limitation/human-involvement) should be in-app like the previous Research Report or a separate document.
- Single-tenant, no auth assumed fine for grading.