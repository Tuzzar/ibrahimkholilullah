-- Privacy-friendly site analytics: page views and call-to-action clicks.
-- No names, emails, IPs or cookies — just a random per-browser id.
CREATE TABLE IF NOT EXISTS public.site_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  type text NOT NULL CHECK (type IN ('pageview', 'cta')),
  name text CHECK (name IS NULL OR char_length(name) <= 60),
  path text NOT NULL CHECK (char_length(path) <= 300),
  referrer text CHECK (referrer IS NULL OR char_length(referrer) <= 200),
  visitor text CHECK (visitor IS NULL OR char_length(visitor) <= 64),
  device text CHECK (device IS NULL OR device IN ('mobile', 'desktop'))
);

CREATE INDEX IF NOT EXISTS site_events_created_at_idx ON public.site_events (created_at DESC);

GRANT INSERT ON public.site_events TO anon, authenticated;
GRANT SELECT, DELETE ON public.site_events TO authenticated;
GRANT USAGE ON SEQUENCE public.site_events_id_seq TO anon, authenticated;
GRANT ALL ON public.site_events TO service_role;

ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone can record events" ON public.site_events;
CREATE POLICY "anyone can record events" ON public.site_events
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "admins read events" ON public.site_events;
CREATE POLICY "admins read events" ON public.site_events
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

DROP POLICY IF EXISTS "admins delete events" ON public.site_events;
CREATE POLICY "admins delete events" ON public.site_events
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
