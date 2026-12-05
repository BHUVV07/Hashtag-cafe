import Link from "next/link";
import { Utensils, Building2 } from "lucide-react";

export function ReservationCtaSection() {
  return (
    <section className="bg-[#26382d] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-center text-[#f5efe4]">
      <div className="mx-auto max-w-3xl">
        <small className="eyebrow text-[#e7ac43]">Make a moment</small>
        <h2 className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#f5efe4]">
          A table for you
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-[#f5efe4]/85">
          Planning a relaxed dinner in Tumakuru, an evening at Heritage Mysuru,
          or a gathering in our Conference &amp; Meeting Hall? Send an enquiry
          and we&rsquo;ll help you plan it.
        </p>

        <div className="mt-8 flex flex-col min-[390px]:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <Link
            href="/reservations"
            className="btn-gold w-full min-[390px]:w-auto"
          >
            <Utensils className="h-4 w-4 shrink-0" aria-hidden="true" />
            Reserve a Table
          </Link>
          <Link
            href="/conference"
            className="inline-flex min-h-[44px] w-full min-[390px]:w-auto items-center justify-center gap-2 rounded-[3px] border border-[#e7ac43] px-6 py-3 text-sm font-bold text-[#e7ac43] transition-colors hover:bg-[#182a23]"
          >
            <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            Enquire for Conference Hall
          </Link>
        </div>
      </div>
    </section>
  );
}
