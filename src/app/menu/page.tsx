import type { Metadata } from "next";
import { MenuCategoryShowcase } from "@/components/menu/MenuCategoryShowcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Explore Our Flavours — Menu | HAS#TAG CAFE",
  description:
    "Explore all 24 categories of the HAS#TAG CAFE menu with price ranges and signature selections across coffees, pizzas, pastas, waffles, and desserts.",
  path: "/menu",
});

export default function MenuPage() {
  return <MenuCategoryShowcase />;
}
