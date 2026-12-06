import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  HOMEPAGE_FEATURED_CATEGORY_IDS,
  MENU_CATEGORIES_DATA,
} from "@/data/menuCategories";
import { formatINR } from "@/lib/utils";
import { MotionSection } from "@/components/ui/MotionSection";
import { getBlurDataURL } from "@/data/imageBlurMap";

export function FeaturedMenuPreview() {
  const featured = MENU_CATEGORIES_DATA.filter((cat) =>
    HOMEPAGE_FEATURED_CATEGORY_IDS.includes(
      cat.id as (typeof HOMEPAGE_FEATURED_CATEGORY_IDS)[number]
    )
  );

  return (
    <section className="border-t border-[#b5aa92]/35 bg-[#f5efe4] px-[5%] sm:px-[7%] py-14 sm:py-[75px] text-center">
      <MotionSection className="mx-auto max-w-[1280px]">
        <small className="eyebrow text-[#26382d]/80">
          Something for every mood
        </small>
        <h2 className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#26382d]">
          Featured food &amp; beverages
        </h2>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#26382d]/80">
          A glimpse from our kitchen and coffee bar — explore all 24 categories
          across coffees, snacks, pastas, pizzas, waffles, and desserts.
        </p>

        <div className="mt-9 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((category) => (
            <Link
              key={category.id}
              href="/menu"
              className="group flex flex-col overflow-hidden rounded-[5px] border border-[#b5aa92]/50 bg-[#fffaf1] transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#26382d]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={getBlurDataURL(category.image)}
                  sizes="(max-width: 639px) 90vw, (max-width: 1023px) 44vw, 23vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl text-[#26382d]">
                      {category.name}
                    </h3>
                    <span className="shrink-0 text-xs font-semibold text-[#6f6445]">
                      {formatINR(category.priceFrom)} – {formatINR(category.priceTo)}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5 border-t border-[#b5aa92]/35 pt-3 text-sm text-[#26382d]/90">
                    {category.featuredItems.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-2"
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="shrink-0 font-medium text-[#182a23]">
                          {formatINR(item.price)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link href="/menu" className="btn-gold">
            EXPLORE OUR MENU
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </MotionSection>
    </section>
  );
}
