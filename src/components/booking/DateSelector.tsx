"use client";

import { DateRangePicker } from "./DateRangePicker";
import { GuestDropdown } from "./GuestDropdown";
import { ArrowIcon } from "@/components/icons";
import type { SearchState } from "@/lib/booking";

export function DateSelector({
  search,
  onChange,
  onSubmit,
}: {
  search: SearchState;
  onChange: (next: SearchState) => void;
  onSubmit?: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      aria-label="Check availability"
      className="w-full rounded-[1.75rem] border border-border bg-card p-3 shadow-card"
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.3fr_1fr_auto]">
        <DateRangePicker
          checkIn={search.checkIn}
          checkOut={search.checkOut}
          onChange={({ checkIn, checkOut }) => onChange({ ...search, checkIn, checkOut })}
        />

        <GuestDropdown value={search.guests} onChange={(guests) => onChange({ ...search, guests })} />

        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-amber px-6 py-3.5 font-semibold text-white transition-colors duration-200 hover:bg-amber-soft cursor-pointer"
        >
          Check dates
          <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
