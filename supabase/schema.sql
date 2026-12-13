-- ==============================================================================
-- initpy.studio — Hardened Supabase PostgreSQL Migration
-- Run inside the Supabase SQL Editor before connecting VITE_SUPABASE_URL.
-- Security Model: Public anon users have INSERT-only access with strict column
-- constraints and zero SELECT, UPDATE, or DELETE access.
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),

  record_type text NOT NULL
    CHECK (record_type IN ('brief', 'call_booking')),

  name text NOT NULL
    CHECK (char_length(trim(name)) BETWEEN 2 AND 80),

  email text NOT NULL
    CHECK (
      char_length(email) <= 120
      AND email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
    ),

  pack text NOT NULL
    CHECK (pack IN ('Basic ($699)', 'Growth ($1,299)', 'Pro ($1,999)')),

  seo_addon boolean NOT NULL DEFAULT false,

  reference_demo text
    CHECK (
      reference_demo IS NULL
      OR reference_demo IN (
        'pulse-dental-onepage',
        'verve-consulting-launch',
        'metricflow-saas',
        'nordic-roast-brand',
        'apex-legal-partners',
        'aether-ai-platform',
        'solaris-fintech-vault',
        'atelier-form-architecture',
        'velo-hardware-launch'
      )
    ),

  notes text
    CHECK (notes IS NULL OR char_length(notes) <= 1500),

  booking_day text
    CHECK (
      booking_day IS NULL
      OR booking_day IN ('Tue, Dec 15', 'Wed, Dec 16', 'Thu, Dec 17', 'Fri, Dec 18')
    ),

  booking_slot text
    CHECK (
      booking_slot IS NULL
      OR booking_slot IN (
        '9:00 AM EST',
        '10:00 AM EST',
        '1:30 PM EST',
        '3:00 PM EST',
        '5:00 PM EST'
      )
    )
);

-- Enable Row Level Security
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Revoke all privileges from browser roles, then grant column-scoped INSERT only to anon
REVOKE ALL ON TABLE public.leads FROM anon, authenticated;
GRANT INSERT (
  record_type,
  name,
  email,
  pack,
  seo_addon,
  reference_demo,
  notes,
  booking_day,
  booking_slot
) ON TABLE public.leads TO anon;

-- Drop existing policy if re-running migration
DROP POLICY IF EXISTS "Allow public anon lead insert only" ON public.leads;

-- Allow anon INSERT-only; zero SELECT / UPDATE / DELETE policies exist
CREATE POLICY "Allow public anon lead insert only"
  ON public.leads
  FOR INSERT
  TO anon
  WITH CHECK (true);
