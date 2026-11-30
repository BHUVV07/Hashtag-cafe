import { HeroSection } from "@/components/home/HeroSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { FeaturedMenuPreview } from "@/components/home/FeaturedMenuPreview";
import { GalleryPreviewSection } from "@/components/home/GalleryPreviewSection";
import { ThreeSpacesSection } from "@/components/locations/ThreeSpacesSection";
import { ConferenceSpaceSection } from "@/components/home/ConferenceSpaceSection";
import { ReservationCtaSection } from "@/components/home/ReservationCtaSection";

export default function HomePage() {
  return (
    <>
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
