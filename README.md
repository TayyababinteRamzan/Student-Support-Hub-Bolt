# Student Support Hub

An AI-for-Student-Support prototype built with Bolt.new: a React + Vite + Tailwind
frontend backed by a Supabase database (support tickets + resource directory).

## What it demonstrates

1. **Support Desk** — students submit categorized support requests; the app writes
   them to a Postgres database (Supabase) with RLS enabled, and shows an
   AI-style triage summary plus matching campus resources.
2. **Resource Directory** — a searchable, filterable directory of campus support
   services seeded in the database.
3. **AI Assistant** — a guided help assistant that routes common student
   questions to the right campus resource.
4. **Research Report** — the written assignment baked into the app: three areas
   where AI can help, expected impact, platform comparison, and a readiness
   evaluation.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS
- Supabase (Postgres with Row Level Security)

## Environment variables

Set in `.env` (Vite-style, exposed to the client by design — no service secrets here):

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Run locally

```
npm install
npm run dev
```

## Build

```
npm run build
```
