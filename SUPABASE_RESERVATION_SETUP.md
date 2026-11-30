# HAS#TAG CAFE — Supabase Reservation Backend Setup

> **Status notice:** The Next.js backend, Zod validation, database-backed idempotency, SQL migration, RLS policies, and health checks are implemented in this repository. Connecting to your live Supabase project requires adding your Supabase credentials to `.env.local` and applying the SQL migration as described below.

---

## 1. Supabase Project Configuration

1. Sign in to [Supabase](https://supabase.com) and create (or select) your project for **HAS#TAG CAFE**.
2. Go to **Project Settings → API** (or **Connect / API Keys**) and note:
   - **Project URL** (`https://<project-ref>.supabase.co`)
   - **Publishable / Anon Key** (`sb_publishable_...` or anon key)
   - **Secret / Service Role Key** (`sb_secret_...` or service_role key — **keep strictly server-only**)

---

## 2. Environment Variables

Copy `.env.example` to `.env.local` (never commit `.env.local` to Git):

```bash
cp .env.example .env.local
```

Configure these variables in `.env.local`:

| Variable | Visibility | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public / Server | Your Supabase project HTTPS URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public (future client use) | Supabase publishable key (never grants access to `reservations` due to RLS) |
| `SUPABASE_SECRET_KEY` | **Server only** | Privileged server key used exclusively in `src/lib/supabase/server.ts` |
| `RESERVATION_API_SECRET` | **Server only** | Secret required for external / non-same-origin API callers (`x-reservation-secret`) |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical site URL used for same-origin verification (e.g. `http://localhost:3000`) |

> **Security rule:** Never prefix `SUPABASE_SECRET_KEY` or `RESERVATION_API_SECRET` with `NEXT_PUBLIC_`, and never import `src/lib/supabase/server.ts` inside client components.

---

## 3. Database Migration

The production schema is defined in:

- [supabase/migrations/202611300001_create_reservations.sql](supabase/migrations/202611300001_create_reservations.sql)

It creates `public.reservations` safely (`CREATE TABLE IF NOT EXISTS`) with:
- Exact column types (`id`, `reservation_id`, `location_id`, `reservation_date`, `preferred_time`, `number_of_guests`, `customer_name`, `mobile_number`, `email_address`, `special_requests`, `booking_status`, `idempotency_key`, `payload_hash`, `created_at`, `updated_at`)
- Constraints enforcing `location_id IN ('tumakuru', 'mysuru')`, `booking_status IN ('pending', 'confirmed', 'cancelled', 'completed')`, `number_of_guests BETWEEN 1 AND 30`, and `UNIQUE` indexes on `reservation_id` and `idempotency_key`
- Indexes for future admin dashboard filtering/search (`location_id + reservation_date`, `reservation_date + booking_status`, `created_at DESC`, `lower(customer_name)`)

### Apply via Supabase Dashboard (SQL Editor)
1. Open your Supabase project → **SQL Editor → New query**.
2. Paste the contents of `supabase/migrations/202611300001_create_reservations.sql`.
3. Click **Run** and verify `public.reservations` appears under **Table Editor**.

### Or Apply via Supabase CLI
```bash
supabase link --project-ref <your-project-ref>
supabase db push
```

*(If an equivalent `reservations` table already exists in your project, inspect its columns first before running the migration so existing records are preserved and no duplicate table is created.)*

---

## 4. Row Level Security (RLS)

The migration enables RLS and revokes direct access from public roles:

```sql
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE public.reservations FROM PUBLIC;
REVOKE ALL ON TABLE public.reservations FROM anon;
REVOKE ALL ON TABLE public.reservations FROM authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.reservations TO service_role;
```

- Anonymous visitors and client-side publishable keys **cannot** `SELECT`, `INSERT`, `UPDATE`, or `DELETE` any reservation rows.
- Customers cannot view other guests' details or alter `booking_status`.
- All customer submissions pass through `POST /api/reservations` (Zod validation + sanitisation + server-forced `booking_status = 'pending'`).

---

## 5. API Integration

### `POST /api/reservations`
- Accepts the existing reservation form fields + `idempotencyKey`.
- Normalizes preferred time (e.g. `"07:30 PM"` → `"19:30:00"`) for PostgreSQL `TIME`.
- Inserts directly into `public.reservations` with `booking_status = 'pending'`.
- Uses PostgreSQL `UNIQUE(idempotency_key)` + `payload_hash`:
  - Same key + same payload → recovers original `reservationId` (`200 OK`) across server restarts and multiple instances without inserting a duplicate row.
  - Same key + different payload → returns `409 Conflict`.
- `GET /api/reservations` returns `405 Method Not Allowed` so reservation data is never publicly listed.

### `GET /api/reservations/health`
- Verifies configuration and executes a safe read-only `head: true` query against `public.reservations`.
- Returns `200 OK` (`status: "ready"`, `supabase.connectivity: "connected"`) only when the database is reachable and the `reservations` table is queryable (`503` otherwise).

---

## 6. Local Development Setup

```bash
npm install
cp .env.example .env.local
# Populate NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, SUPABASE_SECRET_KEY
npm run dev
```

Visit `http://localhost:3000/reservations` to submit an enquiry, or check `http://localhost:3000/api/reservations/health`.

---

## 7. Deployment Configuration

1. Set all environment variables from `.env.example` in your hosting provider (Vercel, Railway, Fly.io, etc.), ensuring `SUPABASE_SECRET_KEY` and `RESERVATION_API_SECRET` are marked **Encrypted / Server-only**.
2. Set `NEXT_PUBLIC_SITE_URL` to your production HTTPS origin (e.g. `https://hashtagcafe.in`).
3. **Database-backed Idempotency:** Because deduplication uses PostgreSQL `UNIQUE(idempotency_key)`, duplicate protection works across server restarts and multi-instance / serverless deployments automatically.
4. **Rate Limiter Note:** `src/lib/security/rateLimit.ts` uses an in-memory per-process window (`10` requests per `10 minutes` per IP); for multi-instance production scaling, pair it with edge/WAF rate limiting (Cloudflare or Vercel Firewall).

---

## 8. Testing Instructions

### Automated Unit & Contract Tests (No Live DB Required)
```bash
npm test
npm run lint
npm run typecheck
npm run build
```

### Live Supabase Verification (Requires `.env.local`)
Once `.env.local` is configured and the migration is applied, run the live verification script:

```bash
npx tsx scripts/verify-supabase-live.ts
```

This tests:
1. Live `/api/reservations/health` DB connectivity (`connected`).
2. Anonymous/publishable client read denial via RLS (`SELECT` blocked).
3. Actual Tumakuru and Mysuru reservations inserted & deduplicated via `idempotency_key`, then cleans up its synthetic test rows.
