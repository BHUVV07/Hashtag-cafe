import type { Metadata } from "next";
import { MenuCategoryShowcase } from "@/components/menu/MenuCategoryShowcase";

export const metadata: Metadata = {
  title: "Explore Our Flavours — Menu | HAS#TAG CAFE",
  description:
    "Explore all 24 categories of the HAS#TAG CAFE menu with price ranges and signature selections across coffees, pizzas, pastas, waffles, and desserts.",
};

export default function MenuPage() {
  return <MenuCategoryShowcase />;
}
