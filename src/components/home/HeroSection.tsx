"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";

export function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !contentRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 16,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative grid min-h-[75vh] place-items-center bg-[#26382d] px-5 py-16 text-center text-white"
      style={{
        backgroundImage:
          "linear-gradient(#10201970, #102019b0), url('/images/brand/hero-bg.jpg')",
        backgroundPosition: "center 45%",
        backgroundSize: "cover",
      }}
    >
      <div ref={contentRef} className="mx-auto max-w-5xl">
        <small className="hero-stagger eyebrow text-[#f5efe4]/95">
          Two cities · One feeling
        </small>
        <h1 className="hero-stagger font-editorial my-5 text-[clamp(34px,6.2vw,76px)] leading-[1.05] text-white drop-shadow-sm">
          We don&rsquo;t just make your food,
          <br />
          we make your day.
        </h1>
        <p className="hero-stagger mx-auto my-5 max-w-[550px] text-base sm:text-lg leading-relaxed text-[#f5efe4]/95">
          Good food. Beautiful spaces. Unforgettable moments.
        </p>
        <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/reservations" className="btn-gold">
            Reserve a table
          </Link>
          <Link href="/menu" className="btn-gold">
            Explore the menu
          </Link>
        </div>
      </div>
    </section>
  );
}
