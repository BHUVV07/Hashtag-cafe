import type { Metadata } from "next";
import { ReservationsRouteClient } from "@/components/reservations/ReservationsRouteClient";

export const metadata: Metadata = {
  title: "Reserve a Table | HAS#TAG CAFE",
  description:
    "Prepare a table reservation enquiry for HAS#TAG CAFE Tumakuru or HERITAGE HAS#TAG CAFE Mysuru.",
};

export default function ReservationsPage() {
  return <ReservationsRouteClient />;
}
