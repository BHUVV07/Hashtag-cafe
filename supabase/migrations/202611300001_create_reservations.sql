-- HAS#TAG CAFE — Table Reservations Schema & Row Level Security
-- Safe to apply on a fresh or existing database without overwriting existing records.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id TEXT NOT NULL UNIQUE,
  location_id TEXT NOT NULL
    CHECK (location_id IN ('tumakuru', 'mysuru')),
  reservation_date DATE NOT NULL,
  preferred_time TIME NOT NULL,
  number_of_guests INTEGER NOT NULL
    CHECK (number_of_guests >= 1 AND number_of_guests <= 30),
  customer_name TEXT NOT NULL
    CHECK (char_length(btrim(customer_name)) >= 2 AND char_length(customer_name) <= 100),
  mobile_number TEXT NOT NULL
    CHECK (char_length(btrim(mobile_number)) >= 8 AND char_length(mobile_number) <= 24),
  email_address TEXT NULL
    CHECK (email_address IS NULL OR char_length(email_address) <= 254),
  special_requests TEXT NULL
    CHECK (special_requests IS NULL OR char_length(special_requests) <= 500),
  booking_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (booking_status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  idempotency_key TEXT NOT NULL UNIQUE,
  payload_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

-- Keep updated_at current for future management dashboard status updates
CREATE OR REPLACE FUNCTION public.set_reservations_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_reservations_updated_at ON public.reservations;
CREATE TRIGGER trg_reservations_updated_at
  BEFORE UPDATE ON public.reservations
  FOR EACH ROW
  EXECUTE FUNCTION public.set_reservations_updated_at();

-- Indexes for idempotency lookups and future admin dashboard queries
CREATE INDEX IF NOT EXISTS idx_reservations_location_date
  ON public.reservations (location_id, reservation_date);

CREATE INDEX IF NOT EXISTS idx_reservations_date_status
  ON public.reservations (reservation_date, booking_status);

CREATE INDEX IF NOT EXISTS idx_reservations_created_at_desc
  ON public.reservations (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_reservations_customer_name_lower
  ON public.reservations (lower(customer_name));

-- Row Level Security: block all direct anonymous/public reads, writes, updates, and deletes.
-- Reservations are written strictly via the Next.js server backend using SUPABASE_SECRET_KEY.
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.reservations FROM PUBLIC;
REVOKE ALL ON TABLE public.reservations FROM anon;
REVOKE ALL ON TABLE public.reservations FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.reservations TO service_role;
