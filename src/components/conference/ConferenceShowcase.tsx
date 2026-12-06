import Image from "next/image";
import {
  Building2,
  CalendarCheck,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { GoogleMapsIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { CONFERENCE_LOCATION } from "@/data/locations";
import { HallEnquiryForm } from "@/components/conference/HallEnquiryForm";
import { getBlurDataURL } from "@/data/imageBlurMap";

const SUITABLE_EVENTS = [
  "Corporate Meetings & Team Reviews",
  "Workshops & Training Sessions",
  "Seminars & Presentations",
  "Birthday Parties & Private Celebrations",
  "Community & Group Gatherings",
];

export function ConferenceShowcase() {
  return (
    <div className="bg-[#f5efe4] text-[#26382d]">
      {/* Space Introduction & Hall Photography */}
      <section className="px-[5%] sm:px-[7%] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center">
            <small className="eyebrow text-[#6f6445]">
              One Brand · Three Spaces
            </small>
            <h1 className="font-editorial mt-2 text-[clamp(30px,5vw,56px)] leading-[1.1] text-[#182a23]">
              {CONFERENCE_LOCATION.businessName}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#26382d]/85">
              Our dedicated third physical space under the HAS#TAG hospitality
              brand — designed for focused meetings, workshops, and private
              celebrations backed by cafe hospitality.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            {/* Hall Photography Card */}
            <div className="flex min-w-0 flex-col overflow-hidden rounded-[5px] border border-[#b5aa92]/60 bg-[#fffaf1]">
              {CONFERENCE_LOCATION.photoPath &&
              !CONFERENCE_LOCATION.isPlaceholderPhoto ? (
                <div className="relative h-[240px] sm:h-[340px] w-full overflow-hidden bg-[#26382d]">
                  <Image
                    src={CONFERENCE_LOCATION.photoPath}
                    alt={CONFERENCE_LOCATION.photoAlt}
                    fill
                    preload
                    fetchPriority="high"
                    placeholder="blur"
                    blurDataURL={getBlurDataURL(CONFERENCE_LOCATION.photoPath)}
                    sizes="(max-width: 1023px) 92vw, 52vw"
                    quality={75}
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex min-h-[240px] sm:min-h-[290px] flex-col items-center justify-center bg-[#26382d] px-8 py-12 text-center text-[#f5efe4]">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#e7ac43]/50 bg-[#182a23] text-[#e7ac43]">
                    <Building2 className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="mt-4 text-xs font-semibold tracking-[2.4px] uppercase text-[#e7ac43]">
                    Hall Photography Placeholder
                  </span>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#f5efe4]/80">
                    Actual photographs of the HAS#TAG Conference / Meeting Hall
                    will appear here once supplied and placed in{" "}
                    <code className="text-[#f6ca77]">
                      public/images/conference/
                    </code>
                    .
                  </p>
                </div>
              )}
              <div className="p-5 sm:p-6 text-left">
                <h2 className="font-editorial text-2xl text-[#182a23]">
                  Location &amp; Hours
                </h2>
                <div className="mt-3 space-y-2.5 text-sm text-[#26382d]/90">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#8c805e]" />
                    <span>{CONFERENCE_LOCATION.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <CalendarCheck className="mt-1 h-4 w-4 shrink-0 text-[#8c805e]" />
                    <span>{CONFERENCE_LOCATION.hours}</span>
                  </p>
                  {CONFERENCE_LOCATION.phone && (
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={`tel:${CONFERENCE_LOCATION.phone}`}
                        className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#26382d] underline decoration-[#b5aa92] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-[#8c805e]" />
                        {CONFERENCE_LOCATION.phoneDisplay}
                      </a>
                      {CONFERENCE_LOCATION.whatsappNumber && (
                        <a
                          href={`https://wa.me/${CONFERENCE_LOCATION.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[3px] border border-[#b5aa92] px-3 py-1.5 text-xs font-medium text-[#26382d] hover:border-[#26382d] hover:bg-[#ece3d3]"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      )}
                    </div>
                  )}
                  {CONFERENCE_LOCATION.googleMapsUrl && (
                    <p className="flex items-center gap-2.5 pt-0.5">
                      <GoogleMapsIcon className="h-4.5 w-4.5 shrink-0" />
                      <a
                        href={CONFERENCE_LOCATION.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#26382d] underline decoration-[#8c805e] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                      >
                        View on Google Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Facilities, Capacity & Suitable Event Types */}
            <div className="flex min-w-0 flex-col justify-between gap-6 rounded-[5px] border border-[#b5aa92]/60 bg-[#fffaf1] p-5 sm:p-8 text-left">
              <div className="space-y-6">
                <div>
                  <small className="eyebrow text-[#6f6445]">
                    Suitable Event Types
                  </small>
                  <h2 className="font-editorial mt-1.5 text-2xl text-[#182a23]">
                    Designed for gatherings that matter
                  </h2>
                  <ul className="mt-3 space-y-2 text-sm text-[#26382d]/90">
                    {SUITABLE_EVENTS.map((ev) => (
                      <li key={ev} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e7ac43]" />
                        <span>{ev}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#b5aa92]/40 pt-5">
                  <small className="eyebrow text-[#6f6445]">
                    Facilities &amp; Capacity
                  </small>
                  <div className="mt-2.5 flex items-start gap-2.5 rounded-[4px] border border-[#b5aa92]/50 bg-[#f5efe4]/75 p-4 text-xs sm:text-sm leading-relaxed text-[#26382d]/85">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8c805e]" />
                    <p>
                      <strong>Pending confirmation:</strong> Verified seating
                      capacity, AV/projector equipment, and facility details are
                      awaiting confirmation from the HAS#TAG management team and
                      can be configured in{" "}
                      <code>src/data/locations.ts</code> without altering page
                      code.
                    </p>
                  </div>
                </div>
              </div>

              <a href="#hall-enquiry" className="btn-gold w-full justify-center text-center">
                Proceed to Hall Enquiry Form
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Conference / Meeting Hall Enquiry Form Section */}
      <section
        id="hall-enquiry"
        className="bg-[#26382d] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-center text-[#f5efe4]"
      >
        <div className="mx-auto max-w-[1000px]">
          <small className="eyebrow text-[#e7ac43]">Hall Booking Enquiry</small>
          <h2 className="font-editorial my-3 text-[clamp(28px,4.5vw,48px)] leading-[1.12] text-[#f5efe4]">
            Enquire for the Conference / Meeting Hall
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-sm sm:text-base text-[#f5efe4]/80">
            Share your event date, attendee count, duration, and preferences to
            prepare a Phase 1 hall enquiry.
          </p>

          <HallEnquiryForm />
        </div>
      </section>
    </div>
  );
}
