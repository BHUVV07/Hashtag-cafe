import { createClient } from "@supabase/supabase-js";
import assert from "node:assert/strict";
import { checkSupabaseHealth } from "../src/lib/supabase/reservations";
import { createSupabaseServerClient } from "../src/lib/supabase/server";
import { processReservationRequest } from "../src/lib/reservations/processReservation";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const pubKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  const secretKey = process.env.SUPABASE_SECRET_KEY?.trim();

  if (!url || !pubKey || !secretKey) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, or SUPABASE_SECRET_KEY."
    );
    process.exit(1);
  }

  console.log("1. Checking live Supabase health...");
  const health = await checkSupabaseHealth();
  assert.equal(health.ok, true, `Health check failed: ${health.status}`);
  console.log("   Health:", health.status, health.connectivity);

  console.log("2. Verifying RLS denies anonymous/publishable SELECT...");
  const anonClient = createClient(url, pubKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: anonData, error: anonError } = await anonClient
    .from("reservations")
    .select("id")
    .limit(1);
  assert.ok(
    anonError || !anonData || anonData.length === 0,
    "RLS must prevent anonymous reads on reservations"
  );
  console.log("   RLS public read check passed (blocked/empty).");

  const adminClient = createSupabaseServerClient();
  const createdKeys: string[] = [];

  try {
    console.log("3. Testing Tumakuru & Mysuru live insertions + deduplication...");
    const tumKey = `live-test-tumakuru-${Date.now()}`;
    createdKeys.push(tumKey);

    const tumRes = await processReservationRequest(
      new Request("http://localhost:3000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "127.0.0.1" },
        body: JSON.stringify({
          locationId: "tumakuru",
          date: "2026-12-20",
          time: "07:30 PM",
          guests: 2,
          customerName: "Live Verification Test",
          phone: "9876543210",
          email: "",
          specialRequests: "Automated live verification (safe to delete)",
          idempotencyKey: tumKey,
        }),
      }),
      { skipRateLimit: true }
    );
    assert.equal(tumRes.status, 201);
    const tumBody = await tumRes.json();

    const dupRes = await processReservationRequest(
      new Request("http://localhost:3000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "127.0.0.1" },
        body: JSON.stringify({
          locationId: "tumakuru",
          date: "2026-12-20",
          time: "07:30 PM",
          guests: 2,
          customerName: "Live Verification Test",
          phone: "9876543210",
          email: "",
          specialRequests: "Automated live verification (safe to delete)",
          idempotencyKey: tumKey,
        }),
      }),
      { skipRateLimit: true }
    );
    assert.equal(dupRes.status, 200);
    const dupBody = await dupRes.json();
    assert.equal(dupBody.reservationId, tumBody.reservationId);

    const mysKey = `live-test-mysuru-${Date.now()}`;
    createdKeys.push(mysKey);
    const mysRes = await processReservationRequest(
      new Request("http://localhost:3000/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-forwarded-for": "127.0.0.1" },
        body: JSON.stringify({
          locationId: "mysuru",
          date: "2026-12-21",
          time: "08:30 PM",
          guests: 4,
          customerName: "Live Verification Mysuru",
          phone: "9845012345",
          idempotencyKey: mysKey,
        }),
      }),
      { skipRateLimit: true }
    );
    assert.equal(mysRes.status, 201);
    console.log("   Live Tumakuru, Mysuru, and duplicate checks passed!");
  } finally {
    if (createdKeys.length > 0) {
      await adminClient
        .from("reservations")
        .delete()
        .in("idempotency_key", createdKeys);
      console.log("   Cleaned up synthetic verification rows.");
    }
  }
}

main().catch((err) => {
  console.error("Live Supabase verification failed:", err);
  process.exit(1);
});
