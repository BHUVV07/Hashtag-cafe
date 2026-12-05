"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  Users,
} from "lucide-react";
import {
  submitHallEnquiry,
  type HallEnquiryInput,
  type ReservationResult,
} from "@/services/reservationService";
import { getLocalTodayDateString, isValidPhoneNumber } from "@/lib/utils";

const EVENT_TYPES = [
  "Corporate Meeting",
  "Workshop / Training Session",
  "Seminar / Presentation",
  "Birthday Party / Private Celebration",
  "Family Gathering",
  "Other Private Event",
];

const DURATIONS = [
  "2 Hours",
  "Half Day (4 Hours)",
  "Full Day (8 Hours)",
  "Evening Slot",
  "Custom Duration",
];

export function HallEnquiryForm() {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState("");
  const [attendees, setAttendees] = useState("20");
  const [duration, setDuration] = useState(DURATIONS[1]);
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [step, setStep] = useState<"edit" | "review" | "submitted">("edit");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] =
    useState<ReservationResult<HallEnquiryInput> | null>(null);

  const minDate = getLocalTodayDateString();

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your name or organization contact.";
    }
    if (!phone.trim() || !isValidPhoneNumber(phone)) {
      nextErrors.phone = "Please enter a valid 10-digit mobile number.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address for hall quotes.";
    }
    if (!eventDate) {
      nextErrors.eventDate = "Please select an event date.";
    } else if (eventDate < minDate) {
      nextErrors.eventDate = "Event date cannot be in the past.";
    }
    const attendeeCount = Number(attendees);
    if (
      !Number.isInteger(attendeeCount) ||
      attendeeCount < 2 ||
      attendeeCount > 300
    ) {
      nextErrors.attendees = "Please enter an expected attendee count (2–300).";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceedToReview = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStep("review");
    }
  };

  const handleConfirmSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await submitHallEnquiry({
        customerName: customerName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        eventType,
        eventDate,
        attendees: Number(attendees),
        duration,
        additionalRequirements: additionalRequirements.trim() || undefined,
      });
      setResult(response);
      setStep("submitted");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep("edit");
    setResult(null);
    setErrors({});
  };

  if (step === "submitted" && result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-2xl rounded-[5px] border border-[#e7ac43]/50 bg-[#182a23] p-6 sm:p-8 text-left text-[#f5efe4]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-7 w-7 shrink-0 text-[#e7ac43]"
            aria-hidden="true"
          />
          <div>
            <span className="inline-block rounded bg-[#e7ac43]/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase text-[#e7ac43]">
              Demo Hall Enquiry Prepared · Phase 1
            </span>
            <h3 className="font-editorial mt-2 text-2xl sm:text-3xl text-white">
              Hall enquiry prepared for {result.payload.customerName}
            </h3>
            <p className="mt-1.5 text-sm text-[#f5efe4]/85">
              Reference ID:{" "}
              <strong className="text-[#e7ac43]">{result.referenceId}</strong>
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3 rounded-[4px] border border-[#f5efe4]/15 bg-[#26382d]/60 p-4 text-sm sm:grid-cols-2">
          <div>
            <span className="text-xs text-[#f5efe4]/65">Space</span>
            <p className="font-medium text-white">{result.branchName}</p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Event Type</span>
            <p className="font-medium text-white">{result.payload.eventType}</p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Event Date</span>
            <p className="font-medium text-white">{result.payload.eventDate}</p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">
              Attendees &amp; Duration
            </span>
            <p className="font-medium text-white">
              {result.payload.attendees} attendees · {result.payload.duration}
            </p>
          </div>
          <div>
            <span className="text-xs text-[#f5efe4]/65">Contact</span>
            <p className="font-medium text-white">
              {result.payload.phone} · {result.payload.email}
            </p>
          </div>
          {result.payload.additionalRequirements && (
            <div className="sm:col-span-2">
              <span className="text-xs text-[#f5efe4]/65">
                Additional Requirements
              </span>
              <p className="text-white/90">
                {result.payload.additionalRequirements}
              </p>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-[4px] border border-[#e7ac43]/35 bg-[#e7ac43]/10 p-3.5 text-xs leading-relaxed text-[#f5efe4]/90">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e7ac43]" />
          <p>{result.disclaimer}</p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-[#e7ac43] underline underline-offset-4 hover:text-[#f6ca77]"
          >
            Submit another hall enquiry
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
          Review your conference / meeting hall enquiry
        </h3>

        <dl className="mt-5 grid gap-3 rounded-[4px] border border-[#f5efe4]/15 bg-[#26382d]/60 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Space</dt>
            <dd className="font-medium text-white">
              HAS#TAG CONFERENCE / MEETING HALL
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Customer Name</dt>
            <dd className="font-medium text-white">{customerName}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Phone &amp; Email</dt>
            <dd className="font-medium text-white">
              {phone} · {email}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Event Type</dt>
            <dd className="font-medium text-white">{eventType}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">Event Date</dt>
            <dd className="font-medium text-white">{eventDate}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#f5efe4]/65">
              Expected Attendees &amp; Duration
            </dt>
            <dd className="font-medium text-white">
              {attendees} attendees · {duration}
            </dd>
          </div>
          {additionalRequirements.trim() && (
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#f5efe4]/65">
                Additional Requirements
              </dt>
              <dd className="text-white/90">{additionalRequirements}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => setStep("edit")}
            className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-[3px] border border-[#f5efe4]/35 px-4 py-3 text-sm text-[#f5efe4] hover:border-[#e7ac43] hover:text-[#e7ac43]"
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
            {isSubmitting ? "Preparing enquiry..." : "Submit hall enquiry"}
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
      <div className="mb-5 flex items-center gap-3 rounded-[4px] border border-[#e7ac43]/30 bg-[#26382d]/60 px-4 py-3 text-xs text-[#f5efe4]/90">
        <Building2 className="h-4 w-4 shrink-0 text-[#e7ac43]" />
        <span>
          Enquiry for <strong>HAS#TAG CONFERENCE / MEETING HALL</strong> — share
          your event details for seating, duration &amp; cafe refreshment
          arrangements.
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Customer Name */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            Customer name <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="text"
            placeholder="Your full name"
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

        {/* Phone Number */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            Phone number <span className="text-[#e7ac43]">*</span>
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

        {/* Email */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            Email <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
          {errors.email && (
            <span className="text-xs text-[#f6ca77]">{errors.email}</span>
          )}
        </label>

        {/* Event Type */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="font-medium text-[#f5efe4]">
            Event type <span className="text-[#e7ac43]">*</span>
          </span>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>

        {/* Event Date */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Calendar className="h-3.5 w-3.5 text-[#e7ac43]" />
            Event date <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="date"
            min={minDate}
            value={eventDate}
            onChange={(e) => {
              setEventDate(e.target.value);
              if (errors.eventDate) setErrors((p) => ({ ...p, eventDate: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full appearance-none rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          />
          {errors.eventDate && (
            <span className="text-xs text-[#f6ca77]">{errors.eventDate}</span>
          )}
        </label>

        {/* Expected Attendees */}
        <label className="grid min-w-0 gap-1.5 text-sm">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Users className="h-3.5 w-3.5 text-[#e7ac43]" />
            Expected attendees <span className="text-[#e7ac43]">*</span>
          </span>
          <input
            type="number"
            min={2}
            max={300}
            value={attendees}
            onChange={(e) => {
              setAttendees(e.target.value);
              if (errors.attendees) setErrors((p) => ({ ...p, attendees: "" }));
            }}
            required
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          />
          {errors.attendees && (
            <span className="text-xs text-[#f6ca77]">{errors.attendees}</span>
          )}
        </label>

        {/* Duration */}
        <label className="grid min-w-0 gap-1.5 text-sm sm:col-span-2">
          <span className="flex items-center gap-1.5 font-medium text-[#f5efe4]">
            <Clock className="h-3.5 w-3.5 text-[#e7ac43]" />
            Duration <span className="text-[#e7ac43]">*</span>
          </span>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d]"
          >
            {DURATIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {/* Additional Requirements */}
        <label className="grid min-w-0 gap-1.5 text-sm sm:col-span-2">
          <span className="font-medium text-[#f5efe4]">
            Additional requirements{" "}
            <span className="text-xs text-[#f5efe4]/60">
              (projector/AV, seating setup, tea/coffee &amp; snacks)
            </span>
          </span>
          <textarea
            rows={3}
            placeholder="Share your preferred setup, catering notes, or timing details..."
            value={additionalRequirements}
            onChange={(e) => setAdditionalRequirements(e.target.value)}
            className="w-full min-w-0 max-w-full rounded-[3px] border border-[#b5aa92] bg-[#fffaf1] p-3 text-[#26382d] placeholder:text-[#26382d]/45"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-[#f5efe4]/75">
          Phase 1 demo enquiry · Hall details configurable in{" "}
          <code>src/data/locations.ts</code>
        </p>
        <button type="submit" className="btn-gold shrink-0">
          Review hall enquiry
        </button>
      </div>
    </form>
  );
}
