"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
} from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  GALLERY_FILTERS,
  GALLERY_IMAGES,
  type GalleryCategory,
  type GalleryImage,
} from "@/data/gallery";

export function GalleryShowcase({
  headingAs = "h2",
}: {
  headingAs?: "h1" | "h2";
}) {
  const HeadingTag = headingAs;
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredImages = useMemo(() => {
    if (activeFilter === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  const activeItem: GalleryImage | null =
    lightboxIndex !== null ? filteredImages[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta > 0) showPrev();
      else showNext();
    }
  };

  return (
    <section className="min-h-[75vh] bg-[#26382d] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-center text-[#f5efe4]">
      <div className="mx-auto max-w-[1400px]">
        <small className="eyebrow text-[#e7ac43]">
          Find your favourite corner
        </small>
        <HeadingTag className="font-editorial my-3 text-[clamp(34px,5vw,56px)] leading-[1.12] text-[#f5efe4]">
          SPACES WITH SOUL
        </HeadingTag>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#f5efe4]/80">
          Real food, warm hospitality, and spaces across our destinations. Tap
          any photograph to view it full-screen.
        </p>

        {/* Gallery Filters: All, Food, Mysore Cafe, Tumkur Cafe, Conference Hall */}
        <div
          role="tablist"
          aria-label="Gallery category filters"
          className="mt-7 flex flex-wrap justify-center gap-2.5"
        >
          {GALLERY_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveFilter(filter);
                  setLightboxIndex(null);
                }}
                className={`rounded-[3px] border px-4 py-2 text-xs sm:text-[13px] transition-colors ${
                  active
                    ? "border-[#e7ac43] bg-[#e7ac43] font-bold text-[#182a23]"
                    : "border-[#f5efe4]/30 bg-transparent font-medium text-[#f5efe4] hover:border-[#e7ac43] hover:text-[#e7ac43]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Filtered Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-9"
          >
            {filteredImages.length === 0 ? (
              <div className="mx-auto max-w-xl rounded-[6px] border border-[#f5efe4]/20 bg-[#182a23] px-6 py-12 text-center">
                <Camera
                  className="mx-auto h-9 w-9 text-[#e7ac43]"
                  aria-hidden="true"
                />
                <h2 className="font-editorial mt-4 text-2xl text-white">
                  {activeFilter} photographs coming soon
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#f5efe4]/80">
                  We haven&rsquo;t added photos for {activeFilter} yet. New
                  photographs will appear here automatically once uploaded to
                  the gallery manifest.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveFilter("All")}
                    className="btn-gold text-xs sm:text-sm"
                  >
                    View all photos
                  </button>
                  <Link
                    href="/branches"
                    className="inline-flex items-center rounded-[3px] border border-[#f5efe4]/35 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#e7ac43] hover:text-[#e7ac43]"
                  >
                    Visit Tumakuru branch details
                  </Link>
                </div>
              </div>
            ) : (
              /* Responsive CSS Masonry preserving natural aspect ratios */
              <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 text-left">
                {filteredImages.map((item, idx) => (
                  <article
                    key={item.id}
                    className="mb-4 break-inside-avoid"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Open ${item.category} photograph in full screen`}
                      className="group relative block w-full overflow-hidden rounded-[6px] bg-[#182a23] text-left focus-visible:outline-2 focus-visible:outline-[#e7ac43]"
                    >
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102019]/75 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                      <span className="pointer-events-none absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#182a23]/85 text-[#f5efe4] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full-Screen Lightbox with Keyboard & Touch Swipe Support */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#102019]/95 p-3 sm:p-6 text-[#f5efe4] backdrop-blur-xs"
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-left">
              <span className="text-[11px] font-semibold tracking-[2px] uppercase text-[#e7ac43]">
                {activeItem.category}
              </span>
              {activeItem.caption && (
                <p className="font-editorial text-base sm:text-lg text-white">
                  {activeItem.caption}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close full-screen preview"
              className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#e7ac43] px-3.5 py-2 text-xs font-bold text-[#182a23] hover:bg-[#f6ca77]"
            >
              Close <X className="h-4 w-4" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative mx-auto my-2 flex flex-1 w-full max-w-6xl items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-[4px] object-contain shadow-2xl"
            />

            {filteredImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#182a23]/85 p-2.5 sm:p-3 text-[#f5efe4] shadow-lg transition-colors hover:bg-[#e7ac43] hover:text-[#182a23]"
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#182a23]/85 p-2.5 sm:p-3 text-[#f5efe4] shadow-lg transition-colors hover:bg-[#e7ac43] hover:text-[#182a23]"
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Counter */}
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs text-[#f5efe4]/75"
            onClick={(e) => e.stopPropagation()}
          >
            <span>
              {(lightboxIndex ?? 0) + 1} of {filteredImages.length}
            </span>
            <span className="hidden sm:inline">
              Use arrow keys or swipe to browse · Esc to close
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
