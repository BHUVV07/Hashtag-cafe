"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  Phone,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import { CAFE_LOCATIONS } from "@/data/locations";
import {
  ReservationSubmissionError,
  submitTableReservationEnquiry,
  type TableReservationSuccess,
} from "@/services/reservationService";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { getLocalTodayDateString, isValidPhoneNumber } from "@/lib/utils";

interface TableReservationFormProps {
  selectedBranchId?: "tumakuru" | "mysuru";
}

const TIME_SLOTS = [
  "11:00 AM",
  "12:30 PM",
  "02:00 PM",
  "04:30 PM",
  "06:30 PM",
  "07:30 PM",
  "08:30 PM",
  "09:30 PM",
];

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `htg-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function TableReservationForm({
  selectedBranchId = "tumakuru",
}: TableReservationFormProps) {
  const [locationId, setLocationId] = useState<"tumakuru" | "mysuru">(
    selectedBranchId
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("07:30 PM");
  const [guests, setGuests] = useState("2");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [step, setStep] = useState<"edit" | "review" | "submitted">("edit");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState<string>(() =>
    createIdempotencyKey()
  );
  const [result, setResult] = useState<TableReservationSuccess | null>(null);
  const submitLockRef = useRef(false);

  const minDate = getLocalTodayDateString();
  const selectedLocation = CAFE_LOCATIONS.find((l) => l.id === locationId)!;

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name.";
    }
    if (!date) {
      nextErrors.date = "Please choose a reservation date.";
    } else if (date < minDate) {
      nextErrors.date = "Reservation date cannot be in the past.";
    }
    if (!time.trim()) {
      nextErrors.time = "Please choose a preferred time.";
    }
    const guestCount = Number(guests);
    if (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > 30) {
      nextErrors.guests = "Please enter between 1 and 30 guests.";
    }
    if (!phone.trim() || !isValidPhoneNumber(phone)) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address or leave it blank.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceedToReview = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (validate()) {
      setIdempotencyKey(createIdempotencyKey());
      setStep("review");
    }
  };

  const handleConfirmSubmit = async () => {
    if (submitLockRef.current || isSubmitting) return;

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await submitTableReservationEnquiry({
        locationId,
        date,
        time,
        guests: Number(guests),
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        specialRequests: specialRequests.trim() || undefined,
        idempotencyKey,
      });
      setResult(response);
      setStep("submitted");
    } catch (error) {
      if (error instanceof ReservationSubmissionError) {
        if (error.fieldErrors && Object.keys(error.fieldErrors).length > 0) {
          setErrors(error.fieldErrors);
          setStep("edit");
        }
        setSubmitError(error.message);
      } else {
        setSubmitError(
          "Unable to submit your reservation enquiry. Please try again."
        );
      }
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep("edit");
    setResult(null);
    setErrors({});
    setSubmitError(null);
    setIdempotencyKey(createIdempotencyKey());
  };

  if (step === "submitted" && result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-2xl rounded-[5px] border border-[#e7ac43]/50 bg-[#182a23] p-5 sm:p-8 text-left text-[#f5efe4]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-7 w-7 shrink-0 text-[#e7ac43]"
            aria-hidden="true"
          />
          <div>
            <span className="inline-block rounded bg-[#e7ac43]/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase text-[#e7ac43]">
              Enquiry Received · Status: {result.status}
            </span>
            <h3 className="font-editorial mt-2 text-2xl sm:text-3xl text-white">
              Thank you, {result.payload.customerName}.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#f5efe4]/90">
              Your reservation request has been submitted successfully! Our team
              will contact you shortly to confirm your reservation.
            </p>
            <p className="mt-2 text-sm text-[#f5efe4]/85">
              Reservation Reference:{" "}
              <strong className="text-[#e7ac43]">{result.reservationId}</strong>
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 rounded-[4px] border border-[#f5efe4]/15 bg-[#26382d]/60 p-4 text-sm sm:grid-cols-2">
          <div>
            <span className="text-xs text-[#f5efe4]/65">Cafe Branch</span>
            <p className="font-medium text-white">{result.branchName}</p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Date &amp; Time</span>
            <p className="font-medium text-white">
              {result.payload.date} at {result.payload.time}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Party Size</span>
            <p className="font-medium text-white">
              {result.payload.guests}{" "}
              {result.payload.guests === 1 ? "Guest" : "Guests"}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Contact Mobile</span>
            <p className="font-medium text-white">{result.payload.phone}</p>
          </div>
          {result.payload.specialRequests && (
            <div className="sm:col-span-2">
              <span className="text-xs text-[#f5efe4]/65">Special Requests</span>
              <p className="text-white/90">{result.payload.specialRequests}</p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-[4px] border border-[#e7ac43]/35 bg-[#e7ac43]/10 p-3.5 text-xs leading-relaxed text-[#f5efe4]/90">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e7ac43]" />
          <p>
            Please note: A submitted enquiry is not a confirmed table booking.
            Only the cafe team can confirm table availability.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
          {selectedLocation.phone && (
            <a
              href={`tel:${selectedLocation.phone}`}
              className="btn-gold text-sm"
            >
              <Phone className="h-4 w-4 shrink-0" />
              Call {selectedLocation.phoneDisplay}
            </a>
          )}
          {selectedLocation.whatsappNumber && (
            <a
              href={`https://wa.me/${selectedLocation.whatsappNumber}?text=${encodeURIComponent(
                `Hi ${selectedLocation.businessName}, I submitted a table reservation enquiry (${result.reservationId}) for ${result.payload.guests} guests on ${result.payload.date} at ${result.payload.time}. Name: ${result.payload.customerName}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[3px] border border-[#e7ac43] px-4 py-3 text-sm font-semibold text-[#e7ac43] hover:bg-[#26382d]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              Message on WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] sm:ml-auto text-center sm:text-right text-xs text-[#f5efe4]/75 underline underline-offset-4 hover:text-white"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  if (step === "review") {
    return (
      <div className="mx-auto max-w-2xl rounded-[5px] border border-[#f5efe4]/20 bg-[#182a23] p-5 sm:p-8 text-left text-[#f5efe4]">
        <small className="eyebrow text-[#e7ac43]">Step 2 of 2 · Review</small>
        <h3 className="font-editorial mt-1.5 text-2xl text-white">
          Review your table enquiry details
        </h3>
        <p className="mt-1 text-xs text-[#f5efe4]/75">
          Please double-check your details before submitting your reservation
          enquiry to the cafe team.
        </p>

        <dl className="mt-5 grid gap-3 rounded-[4px] border border-[#f5efe4]/15 bg-[#26382d]/60 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Destination</dt>
            <dd className="font-medium text-white">
              {selectedLocation.businessName} ({selectedLocation.shortName})
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Guest Name</dt>
            <dd className="font-medium text-white">{customerName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Date &amp; Time</dt>
            <dd className="font-medium text-white">
              {date} · {time}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Guests</dt>
            <dd className="font-medium text-white">{guests} guests</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Mobile Number</dt>
            <dd className="font-medium text-white">{phone}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Email</dt>
            <dd className="font-medium text-white">
              {email.trim() || "Not provided"}
            </dd>
          </div>
          {specialRequests.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#f5efe4]/65">Special Requests</dt>
              <dd className="text-white/90">{specialRequests}</dd>
            </div>
          )}
        </dl>

        {submitError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-2.5 rounded-[4px] border border-[#f6ca77]/50 bg-[#26382d] p-3.5 text-xs leading-relaxed text-[#f6ca77]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="flex-1">
              <p className="font-semibold">{submitError}</p>
              <p className="mt-1 text-[#f5efe4]/80">
                Your entered details have been kept intact. You can retry
                submitting below or contact the branch directly.
              </p>
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => {
              setSubmitError(null);
              setStep("edit");
            }}
            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[3px] border border-[#f5efe4]/35 px-4 py-3 text-sm text-[#f5efe4] hover:border-[#e7ac43] hover:text-[#e7ac43] disabled:opacity-60"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit details
          </button>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleConfirmSubmit}
            className="btn-gold w-full sm:w-auto disabled:opacity-60"
          >
            {submitError && !isSubmitting && (
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            )}
            {isSubmitting
              ? "Submitting enquiry..."
              : submitError
              ? "Retry submission"
              : "Submit table enquiry"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleProceedToReview}
      noValidate
      className="mx-auto max-w-2xl rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23] p-5 sm:p-8 text-left text-[#f5efe4]"
    >
      {submitError && (
        <div
          role="alert"
          className="mb-4 flex items-start gap-2.5 rounded-[4px] border border-[#f6ca77]/50 bg-[#26382d] p-3.5 text-xs leading-relaxed text-[#f6ca77]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* 1. Location */}
        <label className="grid min-w-0 gap-1.5 text-sm sm:col-span-2">
          <span className="font-medium text-[#f5efe4]">
            1. Select cafe location <span className="text-[#e7ac43]">*</span>
          </span>
          <select
            value={locationId}
            onChange={(e) =>
              setLocationId(e.target.value as "tumakuru" | "mysuru")
            }
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          >
            <option value="tumakuru">
              HAS#TAG CAFE — Tumakuru (Ashok Nagar)
            </option>
            <option value="mysuru">
              HERITAGE HAS#TAG CAFE — Mysuru (Lakshmipuram)
            </option>
          </select>
        </label>

        {/* 2. Date */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Calendar className="h-3.5 w-3.5 text-[#e7ac43]" />
            2. Date <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="date"
            min={minDate}
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
              if (errors.date) setErrors((p) => ({ ...p, date: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full appearance-none rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          />
          {errors.date && (
            <span className="text-xs text-[#f6ca77]">{errors.date}</span>
          )}
        </label>

        {/* 3. Preferred Time */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Clock className="h-3.5 w-3.5 text-[#e7ac43]" />
            3. Preferred time <span className="text-[#e7ac43]">*</span>
          </span>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.time && (
            <span className="text-xs text-[#f6ca77]">{errors.time}</span>
          )}
        </label>

        {/* 4. Guests */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Users className="h-3.5 w-3.5 text-[#e7ac43]" />
            4. Number of guests <span className="text-[#e7ac43]">*</span>
          </span>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          >
            {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].map((num) => (
              <option key={num} value={String(num)}>
                {num} {num === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          {errors.guests && (
            <span className="text-xs text-[#f6ca77]">{errors.guests}</span>
          )}
        </label>

        {/* 5. Customer Name */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            5. Your name <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="text"
            placeholder="Full name"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              if (errors.customerName)
                setErrors((p) => ({ ...p, customerName: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
          {errors.customerName && (
            <span className="text-xs text-[#f6ca77]">{errors.customerName}</span>
          )}
        </label>

        {/* 6. Mobile Number */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            6. Mobile number <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
          {errors.phone && (
            <span className="text-xs text-[#f6ca77]">{errors.phone}</span>
          )}
        </label>

        {/* 7. Email (Optional) */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            7. Email <span className="text-xs text-[#f5efe4]/60">(optional)</span>
          </span>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
          {errors.email && (
            <span className="text-xs text-[#f6ca77]">{errors.email}</span>
          )}
        </label>

        {/* 8. Special Requests */}
        <label className="grid min-w-0 gap-1.5 text-sm sm:col-span-2">
          <span className="font-medium text-[#f5efe4]">
            8. Special requests{" "}
            <span className="text-xs text-[#f5efe4]/60">
              (e.g., birthday celebration, customized cake enquiry, seating preference)
            </span>
          </span>
          <textarea
            rows={2}
            placeholder="Let us know if you're celebrating something special or have seating notes..."
            value={specialRequests}
            onChange={(e) => setSpecialRequests(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-[#f5efe4]/75">
          Branch hours: {selectedLocation.hours}
        </p>
        <button type="submit" className="btn-gold shrink-0">
          Review enquiry
        </button>
      </div>
    </form>
  );
}
