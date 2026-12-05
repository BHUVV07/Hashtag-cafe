import type { Metadata } from "next";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw) {
    try {
      return new URL(raw).origin;
    } catch {
      // Fallback if env var is malformed
    }
  }
  return "https://hashtagcafe.in";
}

export const SITE_NAME = "HAS#TAG CAFE";
export const DEFAULT_TITLE =
  "HAS#TAG CAFE — One Brand. Three Spaces. Two Destinations.";
export const DEFAULT_DESCRIPTION =
  "Come for the food. Stay for the feeling. Visit HAS#TAG CAFE in Tumakuru, HERITAGE HAS#TAG CAFE in Mysuru, or enquire for the HAS#TAG Conference & Meeting Hall.";

export const DEFAULT_OG_IMAGE = {
  url: "/images/brand/og-preview.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "HAS#TAG CAFE — Warm cafe interiors, handcrafted food, and spaces in Tumakuru and Mysuru",
};

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: normalizedPath,
    },
    openGraph: {
      title,
      description,
      url: normalizedPath,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
