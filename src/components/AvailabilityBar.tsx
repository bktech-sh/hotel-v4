"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowIcon } from "./icons";
import { DateRangePicker } from "./booking/DateRangePicker";
import { GuestDropdown } from "./booking/GuestDropdown";
import { EMPTY_SEARCH } from "@/lib/booking";

/**
 * Floating glass availability bar. Uses the same popover date-range picker
 * and guest dropdown as /book. Submitting navigates to /book with the
 * search prefilled as query params.
 */
export default function AvailabilityBar({ variant = "float" }: { variant?: "float" | "inline" }) {
  const router = useRouter();
  const [search, setSearch] = useState(EMPTY_SEARCH);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.checkIn) params.set("checkIn", search.checkIn);
    if (search.checkOut) params.set("checkOut", search.checkOut);
    if (search.guests) params.set("guests", search.guests);
    router.push(`/book${params.size ? `?${params.toString()}` : ""}`);
  }

  const base =
    variant === "float"
      ? "glass shadow-float rounded-[1.75rem]"
      : "bg-card border border-border shadow-card rounded-[1.75rem]";

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Check villa availability"
      className={`${base} w-full p-3 sm:p-4`}
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[1fr_1fr_auto] sm:gap-3">
        <div className="col-span-2 sm:col-span-1">
          <DateRangePicker
            checkIn={search.checkIn}
            checkOut={search.checkOut}
            onChange={({ checkIn, checkOut }) => setSearch((s) => ({ ...s, checkIn, checkOut }))}
          />
        </div>

        <div className="col-span-2 sm:col-span-1">
          <GuestDropdown
            value={search.guests}
            onChange={(guests) => setSearch((s) => ({ ...s, guests }))}
          />
        </div>

        {/* Submit */}
        <div className="col-span-2 flex items-end sm:col-span-1">
          <button
            type="submit"
            className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-amber px-6 py-3.5 text-[0.95rem] font-semibold text-white shadow-soft transition-all duration-200 hover:bg-amber-soft hover:shadow-card sm:w-auto"
          >
            Check dates
            <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </form>
  );
}
