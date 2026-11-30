import test from "node:test";
import assert from "node:assert/strict";
import type { SupabaseClient } from "@supabase/supabase-js";
import { processReservationRequest } from "../src/lib/reservations/processReservation";
import { GET as getReservationsMethodNotAllowed } from "../src/app/api/reservations/route";
import { GET as getHealth } from "../src/app/api/reservations/health/route";
import {
  checkSupabaseHealth,
  createOrRecoverReservation,
} from "../src/lib/supabase/reservations";
import {
  createSupabaseServerClient,
  type Database,
  type ReservationInsert,
  type ReservationRow,
} from "../src/lib/supabase/server";
import { resetRateLimitsForTest } from "../src/lib/security/rateLimit";

const FIXED_NOW = new Date("2026-11-29T10:00:00.000Z");

/**
 * In-memory PostgreSQL table simulator implementing UNIQUE(idempotency_key),
 * UNIQUE(reservation_id), and head-count queries to exercise real repository logic.
 */
function createFakeSupabaseClient(options?: {
  failInsertWith?: { code?: string; message?: string };
  failHealthWith?: { code?: string; message?: string };
}) {
  const rows: ReservationRow[] = [];
  let seq = 1;

  const client = {
    from(table: string) {
      assert.equal(table, "reservations");

      return {
        insert(payload: ReservationInsert) {
          return {
            select() {
              return {
                async single() {
                  if (options?.failInsertWith) {
                    return { data: null, error: options.failInsertWith };
                  }
                  if (
                    rows.some(
                      (r) => r.idempotency_key === payload.idempotency_key
                    ) ||
                    rows.some(
                      (r) => r.reservation_id === payload.reservation_id
                    )
                  ) {
                    return {
                      data: null,
                      error: {
                        code: "23505",
                        message: "duplicate key value violates unique constraint",
                      },
                    };
                  }

                  const nowIso = FIXED_NOW.toISOString();
                  const stored: ReservationRow = {
                    id: `00000000-0000-4000-8000-${String(seq++).padStart(12, "0")}`,
                    reservation_id: payload.reservation_id,
                    location_id: payload.location_id,
                    reservation_date: payload.reservation_date,
                    preferred_time: payload.preferred_time,
                    number_of_guests: payload.number_of_guests,
                    customer_name: payload.customer_name,
                    mobile_number: payload.mobile_number,
                    email_address: payload.email_address ?? null,
                    special_requests: payload.special_requests ?? null,
                    booking_status: payload.booking_status ?? "pending",
                    idempotency_key: payload.idempotency_key,
                    payload_hash: payload.payload_hash,
                    created_at: nowIso,
                    updated_at: nowIso,
                  };
                  rows.push(stored);
                  return {
                    data: {
                      reservation_id: stored.reservation_id,
                      booking_status: stored.booking_status,
                    },
                    error: null,
                  };
                },
              };
            },
          };
        },

        select(_cols: string, selectOpts?: { count?: string; head?: boolean }) {
          if (selectOpts?.head) {
            if (options?.failHealthWith) {
              return Promise.resolve({
                count: null,
                error: options.failHealthWith,
              });
            }
            return Promise.resolve({ count: rows.length, error: null });
          }

          return {
            eq(col: string, value: string) {
              return {
                async maybeSingle() {
                  assert.equal(col, "idempotency_key");
                  const match = rows.find((r) => r.idempotency_key === value);
                  if (!match) return { data: null, error: null };
                  return {
                    data: {
                      reservation_id: match.reservation_id,
                      booking_status: match.booking_status,
                      payload_hash: match.payload_hash,
                    },
                    error: null,
                  };
                },
              };
            },
          };
        },
      };
    },
  } as unknown as SupabaseClient<Database>;

  return { client, rows };
}

function buildValidPayload(overrides: Record<string, unknown> = {}) {
  return {
    locationId: "tumakuru",
    date: "2026-12-10",
    time: "07:30 PM",
    guests: 4,
    customerName: "Ananya Sharma",
    phone: "9876543210",
    email: "ananya@example.com",
    specialRequests: "Birthday dessert surprise",
    idempotencyKey: `test-key-${Math.random().toString(36).slice(2, 14)}`,
    ...overrides,
  };
}

function makeJsonRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost:3000/api/reservations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "203.0.113.10",
      ...headers,
    },
    body: JSON.stringify(body),
  });
}

test.beforeEach(() => {
  delete process.env.RESERVATION_API_SECRET;
  delete process.env.NEXT_PUBLIC_SITE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  delete process.env.SUPABASE_SECRET_KEY;
  resetRateLimitsForTest();
});

test("1. Tumakuru & Mysuru reservations persist in Supabase with pending status and SQL TIME", async () => {
  const { client, rows } = createFakeSupabaseClient();

  const tumakuruRes = await processReservationRequest(
    makeJsonRequest(
      buildValidPayload({
        locationId: "tumakuru",
        time: "07:30 PM",
        status: "Confirmed", // Client status spoofing must be ignored
      })
    ),
    { now: () => FIXED_NOW, supabaseClient: client }
  );

  assert.equal(tumakuruRes.status, 201);
  const tumakuruBody = await tumakuruRes.json();
  assert.equal(tumakuruBody.success, true);
  assert.match(tumakuruBody.reservationId, /^HAS-2026-[A-Z0-9]{6}$/);
  assert.equal(tumakuruBody.status, "Pending");

  const mysuruRes = await processReservationRequest(
    makeJsonRequest(
      buildValidPayload({
        locationId: "mysuru",
        time: "12:30 PM",
        email: "",
        specialRequests: "",
      })
    ),
    { now: () => FIXED_NOW, supabaseClient: client }
  );

  assert.equal(mysuruRes.status, 201);
  const mysuruBody = await mysuruRes.json();
  assert.equal(mysuruBody.success, true);

  assert.equal(rows.length, 2);
  assert.equal(rows[0].location_id, "tumakuru");
  assert.equal(rows[0].preferred_time, "19:30:00");
  assert.equal(rows[0].booking_status, "pending");
  assert.equal(rows[0].mobile_number, "+91 9876543210");
  assert.equal(rows[1].location_id, "mysuru");
  assert.equal(rows[1].preferred_time, "12:30:00");
  assert.equal(rows[1].email_address, null);
  assert.equal(rows[1].special_requests, null);
});

test("2. Rejects invalid fields (missing name, invalid mobile, invalid email, unsupported location, past date, invalid guests)", async () => {
  const { client, rows } = createFakeSupabaseClient();

  const cases: Array<[Record<string, unknown>, string]> = [
    [{ customerName: "  " }, "customerName"],
    [{ phone: "" }, "phone"],
    [{ phone: "12345" }, "phone"],
    [{ email: "invalid-email" }, "email"],
    [{ locationId: "bengaluru" }, "locationId"],
    [{ date: "2026-11-28" }, "date"],
    [{ guests: 0 }, "guests"],
    [{ guests: -3 }, "guests"],
    [{ guests: 2.5 }, "guests"],
    [{ guests: true }, "guests"],
    [{ date: "2026-11-29", time: "11:00 AM" }, "time"], // Today 15:30 IST -> 11:00 AM has already passed
  ];

  for (const [override, expectedField] of cases) {
    const res = await processReservationRequest(
      makeJsonRequest(buildValidPayload(override)),
      { now: () => FIXED_NOW, supabaseClient: client, skipRateLimit: true }
    );
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.ok(body.fieldErrors[expectedField], `Expected error for ${expectedField}`);
  }

  assert.equal(rows.length, 0);
});

test("3. Database-backed idempotency deduplicates retries & rejects payload conflicts with 409", async () => {
  const { client, rows } = createFakeSupabaseClient();
  const sharedPayload = buildValidPayload({
    idempotencyKey: "db-idemp-key-12345678",
  });

  const first = await processReservationRequest(makeJsonRequest(sharedPayload), {
    now: () => FIXED_NOW,
    supabaseClient: client,
  });
  assert.equal(first.status, 201);
  const firstBody = await first.json();

  // Retry (simulating server restart or second instance hitting same DB)
  const retry = await processReservationRequest(makeJsonRequest(sharedPayload), {
    now: () => FIXED_NOW,
    supabaseClient: client,
  });
  assert.equal(retry.status, 200);
  const retryBody = await retry.json();

  assert.equal(rows.length, 1);
  assert.equal(retryBody.reservationId, firstBody.reservationId);
  assert.equal(retryBody.status, "Pending");

  // Reusing same key with modified payload returns 409 Conflict
  const conflict = await processReservationRequest(
    makeJsonRequest({ ...sharedPayload, guests: 8 }),
    { now: () => FIXED_NOW, supabaseClient: client }
  );
  assert.equal(conflict.status, 409);
  assert.equal(rows.length, 1);
});

test("4. Recovers gracefully from reservation_id collision by retrying with a fresh ID", async () => {
  const { client, rows } = createFakeSupabaseClient();
  let calls = 0;

  // Pre-seed a row with HAS-2026-COLLID to force a reservation_id collision on attempt 1
  await createOrRecoverReservation(
    {
      locationId: "tumakuru",
      date: "2026-12-10",
      time: "19:30:00",
      guests: 2,
      customerName: "Existing Guest",
      phone: "+91 9876543210",
      email: "",
      specialRequests: "",
      idempotencyKey: "seed-existing-key-0001",
    },
    "seed-hash",
    { client, generateId: () => "HAS-2026-COLLID" }
  );

  const recovered = await createOrRecoverReservation(
    {
      locationId: "mysuru",
      date: "2026-12-11",
      time: "20:00:00",
      guests: 3,
      customerName: "Second Guest",
      phone: "+91 9845012345",
      email: "",
      specialRequests: "",
      idempotencyKey: "new-distinct-key-0002",
    },
    "second-hash",
    {
      client,
      generateId: () => {
        calls += 1;
        return calls === 1 ? "HAS-2026-COLLID" : "HAS-2026-UNIQUE";
      },
    }
  );

  assert.equal(recovered.reservationId, "HAS-2026-UNIQUE");
  assert.equal(recovered.deduplicated, false);
  assert.equal(rows.length, 2);
});

test("5. Database errors & missing Supabase configuration return safe 502/503 errors", async () => {
  const { client } = createFakeSupabaseClient({
    failInsertWith: { code: "08006", message: "connection failure" },
  });

  const dbFailed = await processReservationRequest(
    makeJsonRequest(buildValidPayload()),
    { now: () => FIXED_NOW, supabaseClient: client }
  );
  assert.equal(dbFailed.status, 502);
  const failedBody = await dbFailed.json();
  assert.equal(failedBody.success, false);
  assert.equal(
    failedBody.message,
    "Unable to submit your reservation enquiry. Please try again."
  );

  // Missing Supabase env config -> 503
  const unconfigured = await processReservationRequest(
    makeJsonRequest(buildValidPayload()),
    { now: () => FIXED_NOW }
  );
  assert.equal(unconfigured.status, 503);
});

test("6. Public GET /api/reservations returns 405 Method Not Allowed", async () => {
  const res = await getReservationsMethodNotAllowed();
  assert.equal(res.status, 405);
  assert.equal(res.headers.get("Allow"), "POST");
});

test("7. Health endpoint checks real Supabase query and never reports connected from env vars alone", async () => {
  const unconfigured = await checkSupabaseHealth({ env: { NODE_ENV: "test" } });
  assert.equal(unconfigured.ok, false);
  assert.equal(unconfigured.status, "not_configured");
  assert.equal(unconfigured.connectivity, "not_configured");

  const { client: healthyClient } = createFakeSupabaseClient();
  const connected = await checkSupabaseHealth({
    env: {
      NODE_ENV: "test",
      NEXT_PUBLIC_SUPABASE_URL: "https://demo.supabase.co",
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_demo",
      SUPABASE_SECRET_KEY: "sb_secret_demo",
    },
    client: healthyClient,
  });
  assert.equal(connected.ok, true);
  assert.equal(connected.status, "ready");
  assert.equal(connected.connectivity, "connected");
  assert.equal(JSON.stringify(connected).includes("sb_secret_demo"), false);
  assert.equal(JSON.stringify(connected).includes("demo.supabase.co"), false);

  const { client: missingTableClient } = createFakeSupabaseClient({
    failHealthWith: { code: "PGRST205", message: "Could not find the table" },
  });
  const missingSchema = await checkSupabaseHealth({
    env: {
      NODE_ENV: "test",
      NEXT_PUBLIC_SUPABASE_URL: "https://demo.supabase.co",
      SUPABASE_SECRET_KEY: "sb_secret_demo",
    },
    client: missingTableClient,
  });
  assert.equal(missingSchema.ok, false);
  assert.equal(missingSchema.status, "schema_error");
  assert.equal(missingSchema.connectivity, "schema_missing");

  const routeRes = await getHealth();
  assert.equal(routeRes.status, 503);
  const routeBody = await routeRes.json();
  assert.equal(routeBody.ok, false);
  assert.equal(routeBody.backend, "available");
  assert.equal(routeBody.idempotency.mode, "database-backed");
  assert.equal(routeBody.idempotency.distributedAcrossInstances, true);
});

test("8. Enforces RESERVATION_API_SECRET, rate limits, browser guard, and zero PII in logs", async () => {
  const { client } = createFakeSupabaseClient();
  process.env.RESERVATION_API_SECRET = "api-secret-xyz";
  process.env.NEXT_PUBLIC_SITE_URL = "https://hashtagcafe.in";

  // Browser guard check
  const g = globalThis as unknown as { window?: unknown };
  g.window = {};
  try {
    assert.throws(() => createSupabaseServerClient(), /browser code/i);
  } finally {
    delete g.window;
  }

  const capturedLogs: string[] = [];
  const origInfo = console.info;
  const origError = console.error;
  console.info = (...args: unknown[]) => capturedLogs.push(JSON.stringify(args));
  console.error = (...args: unknown[]) => capturedLogs.push(JSON.stringify(args));

  try {
    const blocked = await processReservationRequest(
      makeJsonRequest(buildValidPayload()),
      { now: () => FIXED_NOW, supabaseClient: client }
    );
    assert.equal(blocked.status, 401);

    const validSecret = await processReservationRequest(
      makeJsonRequest(
        buildValidPayload({
          customerName: "PII Secret Customer",
          phone: "9811122233",
          email: "private.pii@example.com",
          specialRequests: "Sensitive allergy note",
        }),
        { "x-reservation-secret": "api-secret-xyz" }
      ),
      { now: () => FIXED_NOW, supabaseClient: client }
    );
    assert.equal(validSecret.status, 201);

    const joinedLogs = capturedLogs.join("\n");
    assert.equal(joinedLogs.includes("PII Secret Customer"), false);
    assert.equal(joinedLogs.includes("9811122233"), false);
    assert.equal(joinedLogs.includes("private.pii@example.com"), false);
    assert.equal(joinedLogs.includes("Sensitive allergy note"), false);

    for (let i = 0; i < 9; i++) {
      const r = await processReservationRequest(
        makeJsonRequest(buildValidPayload(), {
          origin: "https://hashtagcafe.in",
          "sec-fetch-site": "same-origin",
        }),
        { now: () => FIXED_NOW, supabaseClient: client }
      );
      assert.equal(r.status, 201);
    }

    const rateLimited = await processReservationRequest(
      makeJsonRequest(buildValidPayload(), {
        origin: "https://hashtagcafe.in",
        "sec-fetch-site": "same-origin",
      }),
      { now: () => FIXED_NOW, supabaseClient: client }
    );
    assert.equal(rateLimited.status, 429);
    assert.ok(rateLimited.headers.get("Retry-After"));
  } finally {
    console.info = origInfo;
    console.error = origError;
  }
});

test("9. Rejects spoofed origin/host headers against configured production URL & handles concurrent duplicates", async () => {
  const { client, rows } = createFakeSupabaseClient();
  process.env.RESERVATION_API_SECRET = "api-secret-prod";
  process.env.NEXT_PUBLIC_SITE_URL = "https://hashtagcafe.in";

  // Spoofed Origin + X-Forwarded-Host + Host must NOT bypass NEXT_PUBLIC_SITE_URL
  const spoofedRes = await processReservationRequest(
    makeJsonRequest(buildValidPayload(), {
      origin: "https://evil-attacker.example",
      host: "evil-attacker.example",
      "x-forwarded-host": "evil-attacker.example",
    }),
    { now: () => FIXED_NOW, supabaseClient: client }
  );
  assert.equal(spoofedRes.status, 401);

  // Cross-origin Sec-Fetch-Site must be rejected even if Origin matches
  const crossSiteRes = await processReservationRequest(
    makeJsonRequest(buildValidPayload(), {
      origin: "https://hashtagcafe.in",
      "sec-fetch-site": "cross-site",
    }),
    { now: () => FIXED_NOW, supabaseClient: client }
  );
  assert.equal(crossSiteRes.status, 401);

  // Concurrent identical requests with same idempotencyKey produce exactly 1 row
  const sharedPayload = buildValidPayload({
    idempotencyKey: "concurrent-dup-key-0001",
  });
  const responses = await Promise.all([
    processReservationRequest(
      makeJsonRequest(sharedPayload, {
        origin: "https://hashtagcafe.in",
        "sec-fetch-site": "same-origin",
      }),
      { now: () => FIXED_NOW, supabaseClient: client }
    ),
    processReservationRequest(
      makeJsonRequest(sharedPayload, {
        origin: "https://hashtagcafe.in",
        "sec-fetch-site": "same-origin",
      }),
      { now: () => FIXED_NOW, supabaseClient: client }
    ),
    processReservationRequest(
      makeJsonRequest(sharedPayload, {
        origin: "https://hashtagcafe.in",
        "sec-fetch-site": "same-origin",
      }),
      { now: () => FIXED_NOW, supabaseClient: client }
    ),
  ]);

  const statuses = responses.map((r) => r.status).sort();
  const bodies = await Promise.all(responses.map((r) => r.json()));
  assert.deepEqual(statuses, [200, 200, 201]);
  assert.equal(new Set(bodies.map((b) => b.reservationId)).size, 1);
  assert.equal(rows.length, 1);
});
