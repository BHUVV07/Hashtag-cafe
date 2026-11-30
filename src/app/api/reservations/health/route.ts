import { NextResponse } from "next/server";
import { checkSupabaseHealth } from "@/lib/supabase/reservations";
import { getRateLimitInfo } from "@/lib/security/rateLimit";

export const runtime = "nodejs";

export async function GET() {
  const health = await checkSupabaseHealth();
  const rateLimit = getRateLimitInfo();

  return NextResponse.json(
    {
      ok: health.ok,
      backend: "available",
      status: health.status,
      timestamp: new Date().toISOString(),
      supabase: {
        configured: health.configuration.configured,
        urlValid: health.configuration.urlValid,
        publishableKeyConfigured: health.configuration.publishableKeyConfigured,
        secretKeyConfigured: health.configuration.secretKeyConfigured,
        connectivity: health.connectivity,
      },
      idempotency: {
        mode: "database-backed",
        distributedAcrossInstances: true,
      },
      rateLimit,
    },
    {
      status: health.ok ? 200 : 503,
      headers: { "Cache-Control": "no-store" },
    }
  );
}
