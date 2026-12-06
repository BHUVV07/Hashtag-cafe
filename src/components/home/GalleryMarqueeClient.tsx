"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { GalleryImage } from "@/data/gallery";

export interface MarqueeItemWithBlur extends GalleryImage {
  blurDataURL?: string;
}

function MarqueeTile({
  item,
  shouldRenderImage,
  isDuplicate = false,
}: {
  item: MarqueeItemWithBlur;
  shouldRenderImage: boolean;
  isDuplicate?: boolean;
}) {
  return (
    <Link
      href="/gallery"
      tabIndex={isDuplicate ? -1 : undefined}
      aria-label={
        isDuplicate ? undefined : `View ${item.category} in full gallery`
      }
      className="group relative block h-[180px] w-[230px] shrink-0 overflow-hidden rounded-[8px] border border-[#f5efe4]/15 bg-[#182a23] sm:h-[220px] sm:w-[275px] lg:h-[245px] lg:w-[305px]"
    >
      {shouldRenderImage ? (
        <Image
          src={item.src}
          alt={isDuplicate ? "" : item.alt}
          fill
          loading="lazy"
          decoding="async"
          quality={75}
          placeholder={item.blurDataURL ? "blur" : "empty"}
          blurDataURL={item.blurDataURL}
          sizes="(max-width: 639px) 230px, (max-width: 1023px) 275px, 305px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="block h-full w-full bg-cover bg-center"
          style={
            item.blurDataURL
              ? {
                  backgroundImage: `url("${item.blurDataURL}")`,
                  filter: "blur(8px)",
                  transform: "scale(1.08)",
                }
              : undefined
          }
        />
      )}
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
  inView,
  showDuplicates,
}: {
  items: MarqueeItemWithBlur[];
  direction: "rtl" | "ltr";
  label: string;
  inView: boolean;
  showDuplicates: boolean;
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
            <MarqueeTile
              key={`primary-${item.id}`}
              item={item}
              shouldRenderImage={inView}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="marquee-duplicate flex shrink-0 items-center gap-4 pr-4"
        >
          {items.map((item) => (
            <MarqueeTile
              key={`dup-${item.id}`}
              item={item}
              shouldRenderImage={showDuplicates}
              isDuplicate
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GalleryMarqueeClient({
  topTrack,
  bottomTrack,
}: {
  topTrack: MarqueeItemWithBlur[];
  bottomTrack: MarqueeItemWithBlur[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [showDuplicates, setShowDuplicates] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      setShowDuplicates(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Delay duplicate loop image mounting slightly so primary images populate cache first
  useEffect(() => {
    if (!inView) return;
    const timer = window.setTimeout(() => setShowDuplicates(true), 300);
    return () => window.clearTimeout(timer);
  }, [inView]);

  return (
    <div ref={containerRef} className="mt-9 space-y-4">
      <SlidingTrack
        items={topTrack}
        direction="rtl"
        label="Featured cafe and food gallery row one"
        inView={inView}
        showDuplicates={showDuplicates}
      />
      <SlidingTrack
        items={bottomTrack}
        direction="ltr"
        label="Featured cafe and food gallery row two"
        inView={inView}
        showDuplicates={showDuplicates}
      />
    </div>
  );
}

