import type { Metadata } from "next";
import { ConferenceShowcase } from "@/components/conference/ConferenceShowcase";

export const metadata: Metadata = {
  title: "Conference & Meeting Hall | HAS#TAG CAFE",
  description:
    "Explore the HAS#TAG Conference & Meeting Hall and submit an enquiry for meetings, workshops, or private celebrations.",
};

export default function ConferencePage() {
  return <ConferenceShowcase />;
}
