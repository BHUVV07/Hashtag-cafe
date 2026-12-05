import { HeroSection } from "@/components/home/HeroSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { FeaturedMenuPreview } from "@/components/home/FeaturedMenuPreview";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { ThreeSpacesSection } from "@/components/locations/ThreeSpacesSection";
import { ConferenceSpaceSection } from "@/components/home/ConferenceSpaceSection";
import { ReservationCtaSection } from "@/components/home/ReservationCtaSection";
import { LOCATIONS } from "@/data/locations";
import { getSiteUrl } from "@/lib/seo";

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const cafeBranches = LOCATIONS.filter((loc) => loc.spaceType === "cafe");

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": cafeBranches.map((branch) => ({
      "@type": "CafeOrCoffeeShop",
      name: branch.businessName,
      url: siteUrl,
      image: `${siteUrl}${branch.photoPath ?? "/images/brand/hero-bg.webp"}`,
      telephone: branch.phone,
      servesCuisine: ["Cafe", "Coffee", "Italian", "Chinese", "Desserts"],
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.shortName,
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
      sameAs: branch.instagramUrl ? [branch.instagramUrl] : undefined,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HeroSection />
      <BrandStorySection />
      <FeaturedMenuPreview />
      <GalleryPreviewSection />
      <ThreeSpacesSection />
      <ConferenceSpaceSection />
      <ReservationCtaSection />
    </>
  );
}
