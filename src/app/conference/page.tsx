import type { Metadata } from "next";
import { ConferenceShowcase } from "@/components/conference/ConferenceShowcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Conference & Meeting Hall | HAS#TAG CAFE",
  description:
    "Explore the HAS#TAG Conference & Meeting Hall and submit an enquiry for meetings, workshops, or private celebrations.",
  path: "/conference",
});

export default function ConferencePage() {
  return <ConferenceShowcase />;
}
