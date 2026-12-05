import type { Metadata } from "next";
import Link from "next/link";
import { ThreeSpacesSection } from "@/components/locations/ThreeSpacesSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Branches — Three Spaces | HAS#TAG CAFE",
  description:
    "Visit HAS#TAG CAFE in Tumakuru, HERITAGE HAS#TAG CAFE in Mysuru, or enquire for the HAS#TAG Conference & Meeting Hall.",
  path: "/branches",
});

export default function BranchesPage() {
  return (
    <div className="bg-[#f5efe4]">
      <ThreeSpacesSection headingAs="h1" />

      <section className="border-t border-[#b5aa92]/40 bg-[#fffaf1] px-[5%] sm:px-[7%] py-12 text-center">
        <div className="mx-auto max-w-3xl">
          <small className="eyebrow text-[#6f6445]">Visit or Enquire</small>
          <h2 className="font-editorial mt-2 text-2xl sm:text-3xl text-[#26382d]">
            Explore what&rsquo;s on the table
          </h2>
          <p className="mt-2.5 text-sm text-[#26382d]/80">
            Browse our 24 menu categories before you visit, or submit a table or
            conference hall enquiry online.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3.5">
            <Link href="/menu" className="btn-gold text-sm">
              Explore Our Menu
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center justify-center rounded-[3px] border border-[#8c805e] px-5 py-3 text-sm font-semibold text-[#26382d] hover:bg-[#ece3d3]"
            >
              Reserve a Table
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
