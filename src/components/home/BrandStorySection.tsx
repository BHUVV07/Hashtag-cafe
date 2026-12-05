import Link from "next/link";
import { Coffee, Cake, Users } from "lucide-react";
import { MotionSection } from "@/components/ui/MotionSection";

const EXPERIENCES = [
  {
    icon: Coffee,
    eyebrow: "Every Mood · Every Hour",
    title: "Coffee & Conversations",
    description:
      "Slow mornings, brainstorms over warm brews, and chilled cold coffees shared at unhurried tables.",
    ctaLabel: "Browse menu categories",
    href: "/menu",
  },
  {
    icon: Cake,
    eyebrow: "Celebrations at HAS#TAG",
    title: "Stress-Free Birthdays",
    description:
      "Gather friends and family for stress-free birthday parties — we also undertake orders for customized birthday cakes.",
    ctaLabel: "Reserve a table",
    href: "/reservations",
  },
  {
    icon: Users,
    eyebrow: "Private Space · Tumakuru",
    title: "Conferences & Gatherings",
    description:
      "Host team meetings, workshops, and private gatherings exclusively at our dedicated Conference & Meeting Hall in Tumakuru.",
    ctaLabel: "Enquire for booking",
    href: "/#conference-space",
  },
];

export function BrandStorySection() {
  return (
    <>
      <section className="bg-[#f5efe4] px-[5%] sm:px-[7%] pt-14 sm:pt-[75px] pb-10 sm:pb-12 text-center">
        <MotionSection className="mx-auto max-w-3xl">
          <small className="eyebrow text-[#26382d]/80">
            Food · Soul · Stories
          </small>
          <h2 className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#26382d]">
            Life tastes better together.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-[17px] leading-[1.75] text-[#26382d]/90">
            Slow down, share something delicious and make yourself at home. From
            coffee dates to celebrations, there is always a reason to gather at
            HAS#TAG.
          </p>
        </MotionSection>
      </section>

      <section
        aria-label="Our Philosophy and Signature Experiences"
        className="bg-[#f5efe4] px-[5%] sm:px-[7%] pb-14 sm:pb-[65px] pt-2 text-center"
      >
        <MotionSection className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-3xl rounded-[5px] border border-[#b5aa92]/60 bg-[#fffaf1] px-5 py-7 sm:px-10 sm:py-8">
            <small className="eyebrow text-[#6f6445]">Our Philosophy</small>
            <h3 className="font-editorial mt-2 text-xl sm:text-3xl text-[#26382d]">
              &ldquo;We don&rsquo;t just make your food, we make your day.&rdquo;
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#26382d]/85">
              One brand across two destinations — Tumakuru and Mysuru — brought
              to life through three distinct hospitality spaces designed for
              everyday comfort, family dining, and meaningful gatherings.
            </p>
          </div>

          <div className="mt-10">
            <small className="eyebrow text-[#26382d]/75">
              Signature Experiences
            </small>
            <div className="mt-5 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
              {EXPERIENCES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex flex-col justify-between rounded-[5px] border border-[#b5aa92]/45 bg-[#fffaf1] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#26382d] text-[#e7ac43]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <p className="mt-4 text-[11px] tracking-[2.5px] uppercase text-[#6f6445]">
                        {item.eyebrow}
                      </p>
                      <h4 className="font-editorial mt-1.5 text-2xl text-[#26382d]">
                        {item.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#26382d]/85">
                        {item.description}
                      </p>
                    </div>
                    <div className="mt-5 border-t border-[#b5aa92]/30 pt-2">
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[40px] items-center text-xs font-bold tracking-wide uppercase text-[#26382d] hover:text-[#6f6445]"
                      >
                        {item.ctaLabel} →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </MotionSection>
      </section>
    </>
  );
}
