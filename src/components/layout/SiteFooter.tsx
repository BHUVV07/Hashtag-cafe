import Link from "next/link";
import Image from "next/image";
import { Phone, MapPin, ArrowUp } from "lucide-react";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { LOCATIONS } from "@/data/locations";

export function SiteFooter() {
  return (
    <footer className="bg-[#182a23] px-[5%] sm:px-[6%] py-10 text-[#f5efe4]">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label="HAS#TAG CAFE Home">
            <Image
              src="/images/brand/logo.webp"
              alt="HAS#TAG CAFE"
              width={380}
              height={35}
              loading="lazy"
              sizes="(max-width: 639px) 250px, (max-width: 1023px) 330px, 380px"
              className="h-auto w-[230px] min-[375px]:w-[260px] sm:w-[330px] lg:w-[380px]"
            />
          </Link>
          <p className="mt-3 text-base text-[#f5efe4]/90">
            Good food. Great company.
          </p>
          <p className="mt-1 text-xs tracking-[2px] sm:tracking-[2.5px] uppercase text-[#e7ac43]">
            One Brand · Three Spaces · Two Destinations
          </p>
        </div>

        {/* Destinations, Conference Hall & Page Links */}
        <div className="mt-8 grid gap-7 border-y border-[#f5efe4]/15 py-7 text-left sm:grid-cols-2 lg:grid-cols-4">
          {LOCATIONS.map((loc) => (
            <div key={loc.id} className="min-w-0 space-y-2 text-sm">
              <p className="eyebrow text-[#e7ac43]">{loc.cityLabel}</p>
              <h3 className="font-editorial text-lg text-[#f5efe4]">
                {loc.businessName}
              </h3>
              <p className="text-xs leading-relaxed text-[#f5efe4]/80">
                {loc.address}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 pt-1 text-xs">
                {loc.phone && (
                  <a
                    href={`tel:${loc.phone}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[#f5efe4] hover:text-[#e7ac43]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#e7ac43]" />
                    {loc.phoneDisplay}
                  </a>
                )}
                {loc.whatsappNumber && (
                  <a
                    href={`https://wa.me/${loc.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[#f5efe4] hover:text-[#e7ac43]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                )}
                {loc.instagramUrl && (
                  <a
                    href={loc.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[#f5efe4] hover:text-[#e7ac43]"
                  >
                    <InstagramIcon className="h-3.5 w-3.5 text-[#e7ac43]" />@
                    {loc.instagramHandle}
                  </a>
                )}
                {loc.googleMapsUrl && (
                  <a
                    href={loc.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-[#f5efe4] hover:text-[#e7ac43]"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#e7ac43]" />
                    Maps
                  </a>
                )}
              </div>
            </div>
          ))}

          <div className="min-w-0 space-y-2 text-sm">
            <p className="eyebrow text-[#e7ac43]">Explore</p>
            <h3 className="font-editorial text-lg text-[#f5efe4]">
              Pages &amp; Spaces
            </h3>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs text-[#f5efe4]/85 lg:grid-cols-1 xl:grid-cols-2">
              <li>
                <Link href="/" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Menu Categories
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/branches" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Branches
                </Link>
              </li>
              <li>
                <Link href="/reservations" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Reserve a Table
                </Link>
              </li>
              <li>
                <Link href="/conference" className="inline-flex min-h-[34px] items-center hover:text-[#e7ac43]">
                  Conference Hall
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm text-[#e7ac43] hover:text-[#f6ca77]"
          >
            Back to top <ArrowUp className="h-4 w-4" />
          </a>

          <div className="mt-2 flex w-full max-w-2xl flex-col items-center justify-center gap-1.5 border-t border-[#f5efe4]/10 pt-4 text-[11px] tracking-wide text-[#f5efe4]/65 sm:flex-row sm:gap-6">
            <span>
              Website Development: Developed by{" "}
              <a
                href="https://www.salutixai.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5efe4]/85 underline decoration-[#e7ac43]/50 underline-offset-4 transition-colors hover:text-[#e7ac43] hover:decoration-[#e7ac43]"
              >
                Salutix AI
              </a>
            </span>
            <span
              className="hidden h-3 w-px bg-[#f5efe4]/20 sm:inline-block"
              aria-hidden="true"
            />
            <span>
              Management: Managed by{" "}
              <a
                href="https://www.salutixai.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#f5efe4]/85 underline decoration-[#e7ac43]/50 underline-offset-4 transition-colors hover:text-[#e7ac43] hover:decoration-[#e7ac43]"
              >
                Salutix AI
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
