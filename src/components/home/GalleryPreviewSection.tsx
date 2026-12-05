import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  getHomepageMarqueeTracks,
  type GalleryImage,
} from "@/data/gallery";

function MarqueeTile({
  item,
  isDuplicate = false,
}: {
  item: GalleryImage;
  isDuplicate?: boolean;
}) {
  return (
    <Link
      href="/gallery"
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={isDuplicate ? undefined : `View ${item.category} in full gallery`}
      className="group relative block h-[180px] w-[230px] shrink-0 overflow-hidden rounded-[8px] border border-[#f5efe4]/15 bg-[#182a23] sm:h-[220px] sm:w-[275px] lg:h-[245px] lg:w-[305px]"
    >
      <Image
        src={item.src}
        alt={isDuplicate ? "" : item.alt}
        fill
        loading="lazy"
        sizes="(max-width: 639px) 230px, (max-width: 1023px) 275px, 305px"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
      />
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102019]/70 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />
    </Link>
  );
}

function SlidingTrack({
  items,
  direction,
  label,
}: {
  items: GalleryImage[];
  direction: "rtl" | "ltr";
  label: string;
}) {
  return (
    <div className="marquee-row w-full" aria-label={label}>
      <div
        className={`marquee-track ${
          direction === "rtl" ? "marquee-track-rtl" : "marquee-track-ltr"
        }`}
      >
        <div className="flex shrink-0 items-center gap-4 pr-4">
          {items.map((item) => (
            <MarqueeTile key={`primary-${item.id}`} item={item} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="marquee-duplicate flex shrink-0 items-center gap-4 pr-4"
        >
          {items.map((item) => (
            <MarqueeTile key={`dup-${item.id}`} item={item} isDuplicate />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GalleryPreviewSection() {
  const { topTrack, bottomTrack } = getHomepageMarqueeTracks();

  return (
    <section className="overflow-hidden bg-[#26382d] py-14 sm:py-[75px] text-center text-[#f5efe4]">
      <div className="mx-auto max-w-[1280px] px-[5%] sm:px-[7%]">
        <small className="eyebrow text-[#e7ac43]">
          Find your favourite corner
        </small>
        <h2 className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#f5efe4]">
          SPACES WITH SOUL
        </h2>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#f5efe4]/80">
          Real dishes from our kitchen, warm Mysuru evenings, and moments
          crafted to linger over — click any frame to browse the full gallery.
        </p>
      </div>

      {/* Dual Seamless Infinite Horizontal Sliding Tracks */}
      <div className="mt-9 space-y-4">
        <SlidingTrack
          items={topTrack}
          direction="rtl"
          label="Featured cafe and food gallery row one"
        />
        <SlidingTrack
          items={bottomTrack}
          direction="ltr"
          label="Featured cafe and food gallery row two"
        />
      </div>

      <div className="mt-9 px-[5%]">
        <Link href="/gallery" className="btn-gold">
          Explore All Moments
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
