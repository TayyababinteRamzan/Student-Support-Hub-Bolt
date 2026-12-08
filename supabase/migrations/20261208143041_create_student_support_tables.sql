/*
# Create support tickets and knowledge resources tables

1. Purpose
   The Student Support Hub mini-app needs two kinds of persistent data:
   - Support requests that a student submits through the app (the "Support Desk").
   - A directory of campus support resources that students can browse and search.

2. New Tables
   - `support_tickets`
     - `id` (uuid, primary key) — unique ticket identifier.
     - `student_name` (text, not null) — how the student wants to be addressed.
     - `email` (text, not null) — so staff (or the AI triage summary) can reply.
     - `category` (text, not null) — one of: academic, wellbeing, financial, technical, career.
     - `priority` (text, not null) — low, medium, or high.
     - `subject` (text, not null) — short summary of the request.
     - `message` (text, not null) — full description of what the student needs.
     - `ai_summary` (text, null) — an AI-generated plain-language summary used for triage.
     - `status` (text, not null, default 'open') — open, in_progress, or resolved.
     - `created_at` (timestamptz, default now()) — when the ticket was submitted.

   - `support_resources`
     - `id` (uuid, primary key) — unique resource identifier.
     - `title` (text, not null) — name of the resource.
     - `description` (text, not null) — what the resource offers.
     - `category` (text, not null) — matches ticket categories for pairing.
     - `location` (text, not null) — where to find it (or "Online").
     - `hours` (text, null) — when it is available.
     - `contact` (text, null) — email or phone.
     - `url` (text, null) — optional website.
     - `tags` (text[], default empty) — keywords students can search.

3. Security
   - RLS is ENABLED on both tables.
   - This is a single-tenant demo with no sign-in: the data is intentionally shared,
     so policies allow full CRUD `TO anon, authenticated` with `USING (true)`.
   - Grants: SELECT/INSERT/UPDATE/DELETE to `anon` + `authenticated` (only the verbs
     the app uses), so the Data API can reach the tables.

4. Notes
   - A seed migration (separate) inserts the starter directory of resources.
   - No user_id columns: no accounts in this prototype.
*/

CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  email text NOT NULL,
  category text NOT NULL CHECK (category IN ('academic','wellbeing','financial','technical','career')),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low','medium','high')),
  subject text NOT NULL,
  message text NOT NULL,
  ai_summary text,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','in_progress','resolved')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS support_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL CHECK (category IN ('academic','wellbeing','financial','technical','career')),
  location text NOT NULL DEFAULT 'Online',
  hours text,
  contact text,
  url text,
  tags text[] NOT NULL DEFAULT '{}'
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_resources ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON support_tickets TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON support_resources TO anon, authenticated;

DROP POLICY IF EXISTS "tickets_select" ON support_tickets;
CREATE POLICY "tickets_select" ON support_tickets FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "tickets_insert" ON support_tickets;
CREATE POLICY "tickets_insert" ON support_tickets FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "tickets_update" ON support_tickets;
CREATE POLICY "tickets_update" ON support_tickets FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "tickets_delete" ON support_tickets;
CREATE POLICY "tickets_delete" ON support_tickets FOR DELETE
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "resources_select" ON support_resources;
CREATE POLICY "resources_select" ON support_resources FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "resources_insert" ON support_resources;
CREATE POLICY "resources_insert" ON support_resources FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "resources_update" ON support_resources;
CREATE POLICY "resources_update" ON support_resources FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "resources_delete" ON support_resources;
CREATE POLICY "resources_delete" ON support_resources FOR DELETE
TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_tickets_created ON support_tickets (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_resources_category ON support_resources (category);
