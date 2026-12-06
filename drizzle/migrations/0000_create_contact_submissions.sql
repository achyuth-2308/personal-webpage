CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(email) <= 255),
  subject text NOT NULL CHECK (char_length(btrim(subject)) BETWEEN 2 AND 200),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000)
);
GRANT ALL ON TABLE public.contact_submissions TO service_role;
REVOKE ALL ON TABLE public.contact_submissions FROM anon, authenticated;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;