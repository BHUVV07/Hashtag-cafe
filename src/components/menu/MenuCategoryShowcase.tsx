"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { MENU_CATEGORIES_DATA } from "@/data/menuCategories";
import { formatINR } from "@/lib/utils";

export function MenuCategoryShowcase() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="bg-[#f5efe4] text-[#26382d]">
      {/* Editorial Menu Header Banner */}
      <section className="border-b border-[#b5aa92]/45 bg-[#26382d] px-[5%] sm:px-[7%] py-14 sm:py-16 text-[#f5efe4]">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="text-left">
            <small className="eyebrow text-[#e7ac43]">
              HAS#TAG CAFE · 24 Categories
            </small>
            <h1 className="font-editorial mt-3 text-[clamp(38px,6vw,68px)] leading-[1.06] text-white">
              EXPLORE OUR FLAVOURS
            </h1>
            <p className="mt-3 text-lg sm:text-xl font-editorial text-[#f6ca77]">
              Something delicious for every mood.
            </p>
            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#f5efe4]/85">
              From comforting hot coffees, masala tea, and thick shakes to
              steaming momos, cheesy pastas, 7&Prime; pizzas, waffles, and
              signature sundaes — browse our 24 kitchen and coffee-bar
              categories below.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/reservations" className="btn-gold text-sm">
                Reserve a Table
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/branches"
                className="inline-flex items-center gap-2 rounded-[3px] border border-[#f5efe4]/35 px-5 py-3.5 text-sm font-semibold text-[#f5efe4] transition-colors hover:border-[#e7ac43] hover:text-[#e7ac43]"
              >
                View Tumakuru &amp; Mysuru Branches
              </Link>
            </div>
          </div>

          {/* Visual Menu Collage */}
          <div className="grid grid-cols-2 gap-3">
            <div className="overflow-hidden rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23]">
              <img
                src="/images/menu/coffee.jpg"
                alt="Hot coffee served at a cafe table"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23]">
              <img
                src="/images/menu/pizza.png"
                alt="Handcrafted 7-inch pizza"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23]">
              <img
                src="/images/menu/pasta.png"
                alt="Creamy white sauce and red sauce pasta"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23]">
              <img
                src="/images/menu/desserts.jpg"
                alt="Signature chocolate desserts"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 24 Visual Category Cards Grid */}
      <section className="px-[5%] sm:px-[7%] py-14 sm:py-16">
        <div className="mx-auto max-w-[1320px]">
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES_DATA.map((category, idx) => (
              <motion.article
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min((idx % 3) * 0.06, 0.18),
                }}
                className="group flex h-full flex-col overflow-hidden rounded-[5px] border border-[#b5aa92]/55 bg-[#fffaf1] text-left shadow-xs transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Category Photograph */}
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#26382d]">
                  <img
                    src={category.image}
                    alt={`${category.name} — HAS#TAG CAFE menu item`}
                    loading={idx < 6 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {category.note && (
                    <span className="absolute bottom-3 left-3 rounded-[3px] bg-[#182a23]/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#e7ac43]">
                      {category.note}
                    </span>
                  )}
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-editorial text-[26px] leading-snug text-[#182a23]">
                        {category.name}
                      </h2>
                    </div>

                    <p className="mt-1.5 text-xs font-semibold tracking-[1.4px] uppercase text-[#8c805e]">
                      Price Range: {formatINR(category.priceFrom)} –{" "}
                      {formatINR(category.priceTo)}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#b5aa92]/40 pt-3.5 text-[15px] text-[#26382d]">
                      {category.featuredItems.map((item) => (
                        <li
                          key={item.name}
                          className="flex items-baseline justify-between gap-3"
                        >
                          <span className="font-medium">{item.name}</span>
                          <span className="shrink-0 font-editorial text-base font-semibold text-[#182a23]">
                            {formatINR(item.price)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Hospitality Callout */}
          <div className="mt-12 rounded-[5px] border border-[#b5aa92]/60 bg-[#fffaf1] px-6 py-8 text-center sm:px-10">
            <small className="eyebrow text-[#8c805e]">
              Good food · Great company
            </small>
            <h3 className="font-editorial mt-2 text-2xl sm:text-3xl text-[#26382d]">
              Join us in Tumakuru or Mysuru
            </h3>
            <p className="mx-auto mt-2.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-[#26382d]/80">
              All category price ranges and sample items shown above are taken
              directly from the official HAS#TAG CAFE menu. Category photographs
              are illustrative hospitality visuals; please confirm item
              availability with your branch when visiting.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/reservations" className="btn-gold text-sm">
                Reserve a Table
              </Link>
              <Link
                href="/branches"
                className="inline-flex items-center justify-center rounded-[3px] border border-[#8c805e] px-5 py-3 text-sm font-semibold text-[#26382d] hover:bg-[#ece3d3]"
              >
                See Our Branches
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
