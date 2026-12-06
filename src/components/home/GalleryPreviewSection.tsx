import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getHomepageMarqueeTracks } from "@/data/gallery";
import { getBlurDataURL } from "@/data/imageBlurMap";
import { GalleryMarqueeClient } from "@/components/home/GalleryMarqueeClient";

export function GalleryPreviewSection() {
  const { topTrack, bottomTrack } = getHomepageMarqueeTracks();

  const withBlur = (items: typeof topTrack) =>
    items.map((item) => ({
      ...item,
      blurDataURL: getBlurDataURL(item.src),
    }));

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
      <GalleryMarqueeClient
        topTrack={withBlur(topTrack)}
        bottomTrack={withBlur(bottomTrack)}
      />

      <div className="mt-9 px-[5%]">
        <Link href="/gallery" className="btn-gold">
          Explore All Moments
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

