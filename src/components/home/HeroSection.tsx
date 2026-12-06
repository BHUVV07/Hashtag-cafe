import Image from "next/image";
import Link from "next/link";
import { getBlurDataURL } from "@/data/imageBlurMap";

export function HeroSection() {
  return (
    <section className="relative grid min-h-[70vh] sm:min-h-[75vh] place-items-center overflow-hidden bg-[#26382d] px-4 sm:px-5 py-14 sm:py-16 text-center text-white">
      <Image
        src="/images/brand/hero-bg.webp"
        alt="HAS#TAG CAFE warm cafe ambience and dining space"
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        blurDataURL={getBlurDataURL("/images/brand/hero-bg.webp")}
        sizes="100vw"
        quality={75}
        className="object-cover object-[center_45%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(#10201970, #102019b0)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        <small className="hero-stagger hero-stagger-1 eyebrow text-[#f5efe4]/95">
          Two cities · One feeling
        </small>
        <h1 className="hero-stagger hero-stagger-2 font-editorial my-4 sm:my-5 text-[clamp(30px,6.2vw,76px)] leading-[1.08] sm:leading-[1.05] text-white drop-shadow-sm">
          We don&rsquo;t just make your food,
          <br />
          we make your day.
        </h1>
        <p className="hero-stagger hero-stagger-3 mx-auto my-4 sm:my-5 max-w-[550px] text-[15px] sm:text-lg leading-relaxed text-[#f5efe4]/95">
          Good food. Beautiful spaces. Unforgettable moments.
        </p>
        <div className="hero-stagger hero-stagger-4 mt-6 sm:mt-7 flex flex-col min-[390px]:flex-row flex-wrap items-center justify-center gap-3.5">
          <Link href="/reservations" className="btn-gold w-full min-[390px]:w-auto">
            Reserve a table
          </Link>
          <Link href="/menu" className="btn-gold w-full min-[390px]:w-auto">
            Explore the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
