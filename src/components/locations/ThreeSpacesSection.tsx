"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Phone,
  Clock,
  QrCode,
  Building2,
  ExternalLink,
} from "lucide-react";
import {
  GoogleMapsIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { LOCATIONS, type SpaceLocation } from "@/data/locations";
import { getBlurDataURL } from "@/data/imageBlurMap";

interface ThreeSpacesSectionProps {
  onSelectTableBranch?: (branchId: "tumakuru" | "mysuru") => void;
  onSelectHallEnquiry?: () => void;
  headingAs?: "h1" | "h2";
}

function SpaceCard({
  space,
  index,
  prioritizeVisible,
  onSelectTableBranch,
  onSelectHallEnquiry,
}: {
  space: SpaceLocation;
  index: number;
  prioritizeVisible: boolean;
  onSelectTableBranch?: (branchId: "tumakuru" | "mysuru") => void;
  onSelectHallEnquiry?: () => void;
}) {
  const router = useRouter();

  const handleCta = () => {
    if (space.ctaTarget === "reserve-hall") {
      if (onSelectHallEnquiry) {
        onSelectHallEnquiry();
      } else {
        router.push("/conference#hall-enquiry");
      }
      return;
    }

    const branchId = space.id === "mysuru" ? "mysuru" : "tumakuru";
    if (onSelectTableBranch) {
      onSelectTableBranch(branchId);
    } else {
      router.push(`/reservations?branch=${branchId}`);
    }
  };

  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-[5px] border border-[#b5aa92]/55 bg-[#fffaf1] text-left shadow-xs">
      {/* Consistent 230px Image Header */}
      {space.photoPath && !space.isPlaceholderPhoto ? (
        <div className="relative h-[220px] sm:h-[230px] w-full shrink-0 overflow-hidden bg-[#26382d]">
          <Image
            src={space.photoPath}
            alt={space.photoAlt}
            fill
            loading="lazy"
            fetchPriority={prioritizeVisible && index === 0 ? "high" : undefined}
            quality={75}
            placeholder="blur"
            blurDataURL={getBlurDataURL(space.photoPath)}
            sizes="(max-width: 767px) 92vw, (max-width: 1023px) 44vw, 30vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="relative flex h-[220px] sm:h-[230px] w-full shrink-0 flex-col items-center justify-center bg-[#26382d] px-6 text-center text-[#f5efe4]">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#e7ac43]/50 bg-[#182a23] text-[#e7ac43]">
            <Building2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="mt-3 text-[11px] font-semibold tracking-[2.4px] uppercase text-[#e7ac43]">
            Configurable Photo Placeholder
          </span>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#f5efe4]/80">
            Conference &amp; Meeting Hall photography to be uploaded in{" "}
            <code className="text-[#f6ca77]">public/images/conference/</code>
          </p>
        </div>
      )}

      {/* Equal-Height Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3.5">
          <div>
            <small className="eyebrow text-[#6f6445]">{space.cityLabel}</small>
            <h3 className="font-editorial mt-1.5 text-[22px] sm:text-[24px] leading-snug font-semibold text-[#182a23] break-words">
              {space.businessName}
            </h3>
          </div>

          {/* Address */}
          <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#26382d]/90">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[#8c805e]"
              aria-hidden="true"
            />
            <span
              className={
                space.isConfigurablePlaceholder?.address
                  ? "italic text-[#26382d]/70"
                  : ""
              }
            >
              {space.address}
            </span>
          </div>

          {/* Opening Hours */}
          <div className="flex items-start gap-2.5 text-sm leading-relaxed text-[#26382d]/90">
            <Clock
              className="mt-1 h-4 w-4 shrink-0 text-[#8c805e]"
              aria-hidden="true"
            />
            <span
              className={
                space.isConfigurablePlaceholder?.hours
                  ? "italic text-[#26382d]/70"
                  : ""
              }
            >
              {space.hours}
            </span>
          </div>

          {/* Contact Phone & WhatsApp */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Phone
                className="h-4 w-4 shrink-0 text-[#8c805e]"
                aria-hidden="true"
              />
              {space.phone ? (
                <a
                  href={`tel:${space.phone}`}
                  className="inline-flex min-h-[36px] items-center font-medium text-[#26382d] underline decoration-[#b5aa92] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
                >
                  {space.phoneDisplay}
                </a>
              ) : (
                <span className="italic text-[#26382d]/70">
                  [Placeholder: Contact number to be configured]
                </span>
              )}
            </div>

            {space.whatsappNumber && (
              <a
                href={`https://wa.me/${space.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[3px] border border-[#b5aa92] px-3 py-1.5 text-xs font-medium text-[#26382d] hover:border-[#26382d] hover:bg-[#ece3d3]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            )}
          </div>

          {/* Google Maps Link */}
          <div className="flex items-center gap-2.5 text-sm">
            <GoogleMapsIcon className="h-5 w-5 shrink-0" />
            {space.googleMapsUrl ? (
              <a
                href={space.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#26382d] underline decoration-[#8c805e] underline-offset-4 hover:text-[#182a23] hover:decoration-[#e7ac43]"
              >
                View on Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span className="text-xs italic text-[#26382d]/70">
                View on Google Maps — [Placeholder: verified Maps link pending]
              </span>
            )}
          </div>

          {/* Instagram & QR */}
          {space.instagramHandle && space.instagramUrl && (
            <div className="space-y-2 border-t border-[#b5aa92]/35 pt-3">
              <a
                href={space.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-[#26382d] hover:text-[#6f6445]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-[#8c805e]" />
                <span>@{space.instagramHandle}</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>

              {space.instagramQrPath && (
                <details className="group text-xs text-[#26382d]/85">
                  <summary className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 font-medium text-[#26382d] hover:text-[#6f6445]">
                    <QrCode className="h-3.5 w-3.5 text-[#8c805e]" />
                    Instagram QR code
                  </summary>
                  <div className="mt-2.5 rounded-[4px] border border-[#b5aa92]/50 bg-white p-2.5">
                    <Image
                      src={space.instagramQrPath}
                      alt={`Instagram QR code for @${space.instagramHandle}`}
                      width={600}
                      height={451}
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={getBlurDataURL(space.instagramQrPath)}
                      sizes="230px"
                      className="mx-auto h-auto w-full max-w-[230px] rounded-[2px]"
                    />
                  </div>
                </details>
              )}
            </div>
          )}
        </div>

        {/* Golden CTA Button */}
        <div className="mt-6 pt-3 border-t border-[#b5aa92]/35">
          {space.ctaTarget === "reserve-hall" && !onSelectHallEnquiry ? (
            <Link
              href="/conference#hall-enquiry"
              className="btn-gold w-full justify-center text-center"
            >
              {space.ctaLabel}
            </Link>
          ) : space.ctaTarget === "reserve-table" && !onSelectTableBranch ? (
            <Link
              href={`/reservations?branch=${space.id === "mysuru" ? "mysuru" : "tumakuru"}`}
              className="btn-gold w-full justify-center text-center"
            >
              {space.ctaLabel}
            </Link>
          ) : (
            <button
              type="button"
              onClick={handleCta}
              className="btn-gold w-full justify-center text-center"
            >
              {space.ctaLabel}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ThreeSpacesSection({
  onSelectTableBranch,
  onSelectHallEnquiry,
  headingAs = "h2",
}: ThreeSpacesSectionProps) {
  const HeadingTag = headingAs;
  return (
    <section
      id="locations"
      className="bg-[#f5efe4] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-center"
    >
      <div className="mx-auto max-w-[1320px]">
        <small className="eyebrow text-[#26382d]/80">
          One Brand · Three Spaces · Two Destinations
        </small>
        <HeadingTag className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#26382d]">
          Your neighbourhood escape
        </HeadingTag>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#26382d]/80">
          Visit our vibrant cafe in Tumakuru, step into our heritage bungalow
          experience in Mysuru, or enquire about our dedicated Conference &amp;
          Meeting Hall.
        </p>

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 equal-width cols desktop */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((space, index) => (
            <SpaceCard
              key={space.id}
              space={space}
              index={index}
              prioritizeVisible={headingAs === "h1"}
              onSelectTableBranch={onSelectTableBranch}
              onSelectHallEnquiry={onSelectHallEnquiry}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
