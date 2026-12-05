"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Branches", href: "/branches" },
  { label: "Reserve a Table", href: "/reservations" },
];

export function SiteHeader() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 12;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-40 bg-[#182a23] text-[#f5efe4] transition-shadow duration-200 ${
        scrolled ? "shadow-md shadow-[#102019]/30" : ""
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-[4%] sm:px-[5%] py-3">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center shrink-0"
          aria-label="HAS#TAG CAFE Home"
        >
          <Image
            src="/images/brand/logo.webp"
            alt="HAS#TAG CAFE"
            width={800}
            height={73}
            loading="eager"
            sizes="(max-width: 374px) 170px, (max-width: 639px) 205px, (max-width: 1023px) 250px, 370px"
            className="h-auto w-[170px] min-[375px]:w-[205px] sm:w-[250px] md:w-[220px] lg:w-[330px] xl:w-[370px]"
          />
        </Link>

        {/* Desktop Multi-Page Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            const isReserve = item.href === "/reservations";

            if (isReserve) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[40px] items-center rounded-[3px] px-4 py-2 text-[13px] font-bold transition-colors ${
                    active
                      ? "bg-[#f6ca77] text-[#182a23]"
                      : "bg-[#e7ac43] text-[#182a23] hover:bg-[#f6ca77]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`py-2 text-[13px] tracking-[0.4px] transition-colors hover:text-[#e7ac43] ${
                  active
                    ? "text-[#e7ac43] font-semibold underline decoration-[#e7ac43] underline-offset-8"
                    : "text-[#f5efe4]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button (44px+ touch target) */}
        <button
          type="button"
          onClick={() =>
            setOpenPath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-[#8c805e]/50 text-[#f5efe4] hover:border-[#e7ac43] hover:text-[#e7ac43] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#26382d] bg-[#182a23] px-[4%] sm:px-[5%] pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[44px] items-center rounded-[3px] px-3 py-2.5 text-[15px] transition-colors ${
                    active
                      ? "bg-[#26382d] font-semibold text-[#e7ac43]"
                      : "text-[#f5efe4] hover:bg-[#26382d] hover:text-[#e7ac43]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-2 border-t border-[#26382d] pt-3">
              <Link
                href="/conference"
                onClick={() => setOpenPath(null)}
                className="flex min-h-[44px] items-center justify-center rounded-[3px] border border-[#e7ac43] px-3 py-2.5 text-center text-xs font-semibold text-[#e7ac43] hover:bg-[#26382d]"
              >
                Conference &amp; Meeting Hall Enquiry
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
