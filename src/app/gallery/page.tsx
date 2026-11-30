import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/gallery/GalleryShowcase";

export const metadata: Metadata = {
  title: "Spaces With Soul — Gallery | HAS#TAG CAFE",
  description:
    "Explore real interiors, heritage facades, dining moments, and celebrations across HAS#TAG CAFE Tumakuru and HERITAGE HAS#TAG CAFE Mysuru.",
};

export default function GalleryPage() {
  return <GalleryShowcase headingAs="h1" />;
}
