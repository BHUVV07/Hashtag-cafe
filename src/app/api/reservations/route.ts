import { NextResponse } from "next/server";
import { processReservationRequest } from "@/lib/reservations/processReservation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return processReservationRequest(request);
}

/**
 * Public listing of customer reservations is intentionally disabled for privacy.
 */
export async function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
