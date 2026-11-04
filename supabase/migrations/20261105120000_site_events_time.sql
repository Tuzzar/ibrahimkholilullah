-- Analytics: record how long visitors stay on each page.
ALTER TABLE public.site_events DROP CONSTRAINT IF EXISTS site_events_type_check;
ALTER TABLE public.site_events ADD CONSTRAINT site_events_type_check CHECK (type IN ('pageview', 'cta', 'time'));
ALTER TABLE public.site_events ADD COLUMN IF NOT EXISTS seconds integer CHECK (seconds IS NULL OR seconds BETWEEN 0 AND 3600);
