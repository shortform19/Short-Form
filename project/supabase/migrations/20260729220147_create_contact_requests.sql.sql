/*
# Create contact_requests table (single-tenant, no auth)

1. Purpose
- Stores "Meu pedido especial" submissions from the contact section.
- No sign-in exists, so the app operates entirely as the anon role.

2. New Tables
- `contact_requests`
  - `id` (uuid, primary key)
  - `name` (text, optional — sender's name)
  - `email` (text, optional — sender's email)
  - `message` (text, not null — the special order text)
  - `created_at` (timestamptz, defaults to now)

3. Security
- Enable RLS on `contact_requests`.
- Allow anon + authenticated to INSERT (any visitor can submit an order).
- Allow anon + authenticated to SELECT so a confirmation/feedback flow can read back if needed.
- No UPDATE or DELETE policies (submissions are immutable once sent).
*/

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text,
  email text,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_request" ON contact_requests;
CREATE POLICY "anon_insert_contact_request"
ON contact_requests FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_contact_request" ON contact_requests;
CREATE POLICY "anon_select_contact_request"
ON contact_requests FOR SELECT
TO anon, authenticated
USING (true);
