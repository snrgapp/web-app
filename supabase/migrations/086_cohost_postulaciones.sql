-- Postulaciones públicas de co-host (formulario /co-host)

CREATE TABLE IF NOT EXISTS public.cohost_postulaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organizacion_id UUID REFERENCES public.organizaciones(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  city_live TEXT NOT NULL,
  city_host TEXT NOT NULL,
  social_link TEXT NOT NULL,
  role_today TEXT,
  years_experience TEXT,
  past_events TEXT,
  invite_reach TEXT,
  know_venues TEXT,
  venues_list TEXT,
  why_cohost TEXT,
  meaning_connect TEXT,
  hours_month TEXT,
  quarterly_commitment TEXT,
  follow_methodology TEXT,
  comfort_scale TEXT,
  expectations TEXT[] NOT NULL DEFAULT '{}',
  revenue_model TEXT,
  conflict_interest TEXT,
  conflict_detail TEXT,
  referral_source TEXT,
  referral_detail TEXT,
  consent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cohost_postulaciones_email
  ON public.cohost_postulaciones (lower(email));
CREATE INDEX IF NOT EXISTS idx_cohost_postulaciones_created_at
  ON public.cohost_postulaciones (created_at DESC);

ALTER TABLE public.cohost_postulaciones ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS cohost_postulaciones_insert ON public.cohost_postulaciones;
CREATE POLICY cohost_postulaciones_insert ON public.cohost_postulaciones
  FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS cohost_postulaciones_select ON public.cohost_postulaciones;
CREATE POLICY cohost_postulaciones_select ON public.cohost_postulaciones
  FOR SELECT
  USING (auth.uid() IS NOT NULL AND can_read_org(auth.uid(), organizacion_id));

GRANT SELECT, INSERT ON public.cohost_postulaciones TO anon, authenticated;
