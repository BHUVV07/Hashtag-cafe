import { CAFE_LOCATIONS, CONFERENCE_LOCATION } from "@/data/locations";

export interface TableReservationInput {
  locationId: "tumakuru" | "mysuru";
  date: string;
  time: string;
  guests: number;
  customerName: string;
  phone: string;
  email?: string;
  specialRequests?: string;
  idempotencyKey: string;
}

export interface TableReservationSuccess {
  reservationId: string;
  status: "Pending";
  message: string;
  payload: TableReservationInput;
  branchName: string;
  branchPhone?: string;
  branchWhatsapp?: string;
}

export class ReservationSubmissionError extends Error {
  public readonly statusCode?: number;
  public readonly fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    statusCode?: number,
    fieldErrors?: Record<string, string>
  ) {
    super(message);
    this.name = "ReservationSubmissionError";
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
  }
}

export interface HallEnquiryInput {
  customerName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  attendees: number;
  duration: string;
  additionalRequirements?: string;
}

export interface ReservationResult<T> {
  referenceId: string;
  mode: "demo-phase-1";
  submittedAt: string;
  payload: T;
  branchName: string;
  branchPhone?: string;
  branchWhatsapp?: string;
  disclaimer: string;
}

function generateReferenceId(prefix: string): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString().slice(-4);
  return `${prefix}-${stamp}${random}`;
}

/**
 * Submits a validated table reservation enquiry to POST /api/reservations.
 * Succeeds only after the backend confirms database persistence in Supabase.
 */
export async function submitTableReservationEnquiry(
  input: TableReservationInput
): Promise<TableReservationSuccess> {
  let response: Response;
  try {
    response = await fetch("/api/reservations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(input),
    });
  } catch {
    throw new ReservationSubmissionError(
      "Unable to reach the reservation server. Please check your connection and try again."
    );
  }

  let body: {
    success?: boolean;
    message?: string;
    reservationId?: string;
    status?: "Pending";
    fieldErrors?: Record<string, string>;
  } = {};

  try {
    body = await response.json();
  } catch {
    throw new ReservationSubmissionError(
      "Unable to submit your reservation enquiry. Please try again.",
      response.status
    );
  }

  if (!response.ok || !body.success || !body.reservationId) {
    throw new ReservationSubmissionError(
      body.message ?? "Unable to submit your reservation enquiry. Please try again.",
      response.status,
      body.fieldErrors
    );
  }

  const branch = CAFE_LOCATIONS.find((loc) => loc.id === input.locationId);

  return {
    reservationId: body.reservationId,
    status: body.status ?? "Pending",
    message: body.message ?? "Reservation enquiry submitted successfully.",
    payload: input,
    branchName: branch
      ? `${branch.businessName} (${branch.shortName})`
      : input.locationId,
    branchPhone: branch?.phoneDisplay,
    branchWhatsapp: branch?.whatsappNumber,
  };
}

/**
 * Phase 1 simulated conference / meeting hall enquiry submission.
 */
export async function submitHallEnquiry(
  input: HallEnquiryInput
): Promise<ReservationResult<HallEnquiryInput>> {
  await new Promise((resolve) => setTimeout(resolve, 350));

  return {
    referenceId: generateReferenceId("HTG-HALL"),
    mode: "demo-phase-1",
    submittedAt: new Date().toISOString(),
    payload: input,
    branchName: CONFERENCE_LOCATION.businessName,
    branchPhone: CONFERENCE_LOCATION.phoneDisplay,
    branchWhatsapp: CONFERENCE_LOCATION.whatsappNumber,
    disclaimer:
      "Demo hall enquiry prepared (Phase 1). Online booking confirmation will be enabled in Phase 2 — please contact the team directly once hall details are confirmed.",
  };
}
