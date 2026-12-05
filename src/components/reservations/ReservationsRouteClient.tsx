"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Building2 } from "lucide-react";
import { TableReservationForm } from "@/components/reservations/TableReservationForm";

function BranchParamReader({
  onBranch,
}: {
  onBranch: (branch: "tumakuru" | "mysuru") => void;
}) {
  const searchParams = useSearchParams();
  const branchParam = searchParams.get("branch");

  useEffect(() => {
    if (branchParam === "mysuru" || branchParam === "tumakuru") {
      onBranch(branchParam);
    }
  }, [branchParam, onBranch]);

  return null;
}

export function ReservationsRouteClient() {
  const [selectedBranch, setSelectedBranch] = useState<"tumakuru" | "mysuru">(
    "tumakuru"
  );

  return (
    <section className="bg-[#26382d] px-[5%] sm:px-[7%] py-12 sm:py-[75px] text-center text-[#f5efe4]">
      <Suspense fallback={null}>
        <BranchParamReader onBranch={setSelectedBranch} />
      </Suspense>

      <div className="mx-auto max-w-[1000px]">
        <small className="eyebrow text-[#e7ac43]">Make a moment</small>
        <h1 className="font-editorial my-3 text-[clamp(30px,5vw,56px)] leading-[1.12] text-[#f5efe4]">
          Reserve a table
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-sm sm:text-base text-[#f5efe4]/80">
          Prepare a table enquiry for HAS#TAG CAFE Tumakuru or HERITAGE HAS#TAG
          CAFE Mysuru.
        </p>

        <TableReservationForm
          key={selectedBranch}
          selectedBranchId={selectedBranch}
        />

        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-stretch sm:items-center justify-between gap-3 rounded-[5px] border border-[#f5efe4]/15 bg-[#182a23] px-5 py-4 sm:px-6 text-left sm:flex-row">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-[#f5efe4]/85">
            <Building2 className="h-5 w-5 shrink-0 text-[#e7ac43]" />
            <span>
              Looking to host a meeting, workshop, or larger gathering instead?
            </span>
          </div>
          <Link
            href="/conference"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[3px] border border-[#e7ac43] px-4 py-2 text-xs font-semibold text-[#e7ac43] hover:bg-[#26382d]"
          >
            Conference Hall Enquiry →
          </Link>
        </div>

        <p className="mt-5 text-xs text-[#f5efe4]/75">
          Submitted enquiries are recorded with Pending status and are not
          confirmed table bookings until our cafe team confirms availability.
        </p>
      </div>
    </section>
  );
}
