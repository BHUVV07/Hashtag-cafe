import type { Metadata } from "next";
import { GalleryShowcase } from "@/components/gallery/GalleryShowcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Spaces With Soul — Gallery | HAS#TAG CAFE",
  description:
    "Explore real interiors, heritage facades, dining moments, and celebrations across HAS#TAG CAFE Tumakuru and HERITAGE HAS#TAG CAFE Mysuru.",
  path: "/gallery",
});

export default function GalleryPage() {
  return <GalleryShowcase headingAs="h1" />;
}
