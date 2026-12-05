import type { Metadata } from "next";
import { ReservationsRouteClient } from "@/components/reservations/ReservationsRouteClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Reserve a Table | HAS#TAG CAFE",
  description:
    "Prepare a table reservation enquiry for HAS#TAG CAFE Tumakuru or HERITAGE HAS#TAG CAFE Mysuru.",
  path: "/reservations",
});

export default function ReservationsPage() {
  return <ReservationsRouteClient />;
}
