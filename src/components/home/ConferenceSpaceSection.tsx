import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  Car,
  Coffee,
  DoorOpen,
  ExternalLink,
  Gamepad2,
  Laptop,
  Mail,
  MapPin,
  PenTool,
  Phone,
  Printer,
  Tv,
  UtensilsCrossed,
  Volume2,
  Wifi,
} from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { MotionSection } from "@/components/ui/MotionSection";
import { getBlurDataURL } from "@/data/imageBlurMap";

const CONFERENCE_WHATSAPP_NUMBER = "918861664006";
const CONFERENCE_WHATSAPP_MESSAGE =
  "Hello HAS#TAG Cafe, I am interested in booking your Conference & Meeting Space. Could you please share the available packages, pricing, availability and booking details?";

const CONFERENCE_WHATSAPP_URL = `https://wa.me/${CONFERENCE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  CONFERENCE_WHATSAPP_MESSAGE
)}`;

const CONFERENCE_FACILITIES = [
  { label: "Free Wi-Fi", icon: Wifi },
  { label: "Workspace", icon: Laptop },
  { label: "Office Space", icon: Briefcase },
  { label: "65-inch Google TV", icon: Tv },
  { label: "Mini Cafeteria", icon: Coffee },
  { label: "Writing Board", icon: PenTool },
  { label: "Washroom", icon: DoorOpen },
  { label: "Printer", icon: Printer },
  { label: "Food", icon: UtensilsCrossed },
  { label: "Parking Space", icon: Car },
  { label: "Games", icon: Gamepad2 },
  { label: "Audio System", icon: Volume2 },
] as const;

export function ConferenceSpaceSection() {
  return (
    <section
      id="conference-space"
      aria-labelledby="conference-space-heading"
      className="border-t border-[#b5aa92]/45 bg-[#f5efe4] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-[#26382d]"
    >
      <MotionSection className="mx-auto max-w-[1320px]">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <small className="eyebrow text-[#6f6445]">
            MEET · CONNECT · CREATE
          </small>
          <p className="mt-2 text-xs font-semibold tracking-[1.8px] uppercase text-[#26382d]/80">
            HAS#TAG Conference &amp; Meeting Space
          </p>
          <h2
            id="conference-space-heading"
            className="font-editorial my-3 text-[clamp(30px,5vw,54px)] leading-[1.12] text-[#182a23]"
          >
            A Space Where Great Ideas Meet.
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-[#26382d]/85">
            Unlock the possibilities of productive gatherings at HAS#TAG
            Cafe&apos;s state-of-the-art conference space. Elevate your meetings
            with a blend of sophistication and comfort. From seamless
            presentations to impeccable service, we provide the perfect
            environment for your business success.
          </p>
        </div>

        {/* Two-Column Editorial Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Authentic Conference Photography + Pricing Callout */}
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-[5px] border border-[#b5aa92]/60 bg-[#26382d] shadow-xs">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/conference/conference-hall.webp"
                  alt="HAS#TAG Conference and Meeting Space featuring long wooden meeting tables, teal upholstered seating, and mini cafeteria counter"
                  fill
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={getBlurDataURL("/images/conference/conference-hall.webp")}
                  sizes="(max-width: 1023px) 90vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="overflow-hidden rounded-[5px] border border-[#b5aa92]/60 bg-[#26382d]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/conference/conference-08.webp"
                    alt="Private workspace and office desk equipped with a 65-inch Google TV, printer, and comfortable seating"
                    fill
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={getBlurDataURL("/images/conference/conference-08.webp")}
                    sizes="(max-width: 1023px) 44vw, 22vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="overflow-hidden rounded-[5px] border border-[#b5aa92]/60 bg-[#26382d]">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/conference/conference-04.webp"
                    alt="Live business seminar and presentation in progress at HAS#TAG Conference Space with delegates seated around wooden tables"
                    fill
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={getBlurDataURL("/images/conference/conference-04.webp")}
                    sizes="(max-width: 1023px) 44vw, 22vw"
                    className="object-cover object-[50%_62%]"
                  />
                </div>
              </div>
            </div>

            {/* Pricing Banner */}
            <div className="rounded-[5px] border border-[#b5aa92]/40 bg-[#182a23] px-5 py-4 sm:px-6 sm:py-5 text-left text-[#f5efe4]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="eyebrow text-[#e7ac43]">
                  Conference Booking Rate
                </span>
                <p className="font-editorial text-2xl sm:text-3xl text-[#f6ca77]">
                  Starting at ₹3,000/-
                </p>
              </div>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#f5efe4]/80">
                Contact us for booking details and available arrangements.
              </p>
            </div>
          </div>

          {/* Right Column: Facilities Grid, Contact Details & Enquiry CTAs */}
          <div className="flex flex-col justify-between rounded-[5px] border border-[#b5aa92]/60 bg-[#fffaf1] p-5 sm:p-8 text-left shadow-xs lg:col-span-6">
            <div>
              <small className="eyebrow text-[#6f6445]">
                Facility Overview
              </small>
              <h3 className="font-editorial mt-1.5 text-2xl sm:text-[28px] leading-snug text-[#182a23]">
                Everything You Need for a Productive Gathering.
              </h3>

              {/* 12 Facilities Grid */}
              <ul
                aria-label="Conference space facilities"
                className="mt-5 grid grid-cols-1 min-[375px]:grid-cols-2 gap-2.5 sm:grid-cols-3"
              >
                {CONFERENCE_FACILITIES.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2.5 rounded-[4px] border border-[#b5aa92]/45 bg-[#f5efe4]/75 px-3 py-2.5 transition-colors hover:border-[#8c805e] hover:bg-[#ece3d3]"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[3px] bg-[#26382d] text-[#e7ac43]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs sm:text-[13px] font-medium leading-tight text-[#182a23]">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Catalogue Contact Details */}
            <div className="mt-6 border-t border-[#b5aa92]/45 pt-5">
              <p className="font-editorial text-xl text-[#182a23]">
                HAS#TAG Cafe Conference
              </p>

              <div className="mt-3 space-y-2.5 text-sm text-[#26382d]/90">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-[#8c805e]"
                    aria-hidden="true"
                  />
                  <span>
                    Anupurva Huddle, above HAS#TAG Cafe, 3rd Cross, Ashok Nagar,
                    Tumakuru 572102.
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href="tel:+918861664006"
                    className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#26382d] underline decoration-[#b5aa92] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#8c805e]"
                      aria-hidden="true"
                    />
                    +91 8861664006
                  </a>
                  <a
                    href="tel:+919008887518"
                    className="inline-flex min-h-[36px] items-center gap-2 font-medium text-[#26382d] underline decoration-[#b5aa92] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-[#8c805e]"
                      aria-hidden="true"
                    />
                    +91 9008887518
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href="mailto:hashtagcafe95@gmail.com"
                    className="inline-flex min-h-[36px] items-center gap-2 break-all font-medium text-[#26382d] underline decoration-[#b5aa92] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#8c805e]"
                      aria-hidden="true"
                    />
                    hashtagcafe95@gmail.com
                  </a>

                  <a
                    href="https://www.instagram.com/hashtag_cafe95/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 font-medium text-[#26382d] hover:text-[#6f6445]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#8c805e]" />
                    <span>@hashtag_cafe95</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CONFERENCE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full flex-1 justify-center text-center"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  Enquire About Booking
                </a>

                <Link
                  href="/conference"
                  className="inline-flex min-h-[44px] w-full flex-1 items-center justify-center gap-2 rounded-[3px] border border-[#26382d] px-5 py-3 text-sm font-bold text-[#26382d] transition-colors hover:bg-[#26382d] hover:text-[#f5efe4]"
                >
                  Explore Conference Space
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>
    </section>
  );
}
