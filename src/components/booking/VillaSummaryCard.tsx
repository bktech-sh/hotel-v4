"use client";

import { forwardRef } from "react";
import { DateRangePicker } from "./DateRangePicker";
import { GuestDropdown } from "./GuestDropdown";
import { IDR, nightsBetween, type Villa } from "@/lib/booking";

export const VillaSummaryCard = forwardRef<
  HTMLDivElement,
  {
    villa: Villa;
    checkIn: string;
    checkOut: string;
    guests: string;
    onDatesChange: (next: { checkIn: string; checkOut: string }) => void;
    onGuestsChange: (value: string) => void;
    onBookNow: () => void;
  }
>(function VillaSummaryCard(
  { villa, checkIn, checkOut, guests, onDatesChange, onGuestsChange, onBookNow },
  ref,
) {
  const nights = nightsBetween(checkIn, checkOut);
  const total = nights * villa.priceIDR;

  return (
    <div ref={ref} className="rounded-[2rem] border border-border bg-card p-6 shadow-float">
      <div className="flex items-baseline gap-1.5">
        <span className="font-display text-2xl text-ocean-deep">{IDR(villa.priceIDR)}</span>
        <span className="text-sm text-muted-foreground">/ night</span>
      </div>

      <div className="mt-5 flex flex-col gap-2 rounded-2xl border border-border divide-y divide-border">
        <div className="px-1">
          <DateRangePicker checkIn={checkIn} checkOut={checkOut} onChange={onDatesChange} />
        </div>
        <div className="px-1">
          <GuestDropdown value={guests} onChange={onGuestsChange} />
        </div>
      </div>

      {nights > 0 && (
        <div className="mt-5 space-y-2 border-t border-border pt-4 text-sm text-foreground">
          <div className="flex justify-between text-muted-foreground">
            <span>
              {IDR(villa.priceIDR)} × {nights} night{nights === 1 ? "" : "s"}
            </span>
            <span>{IDR(total)}</span>
          </div>
          <div className="flex justify-between border-t border-border pt-2 font-semibold">
            <span>Total</span>
            <span>{IDR(total)}</span>
          </div>
        </div>
      )}

      <button
        type="button"
        disabled={nights <= 0}
        onClick={onBookNow}
        className="mt-5 w-full cursor-pointer rounded-full bg-amber py-3.5 font-semibold text-white transition-colors hover:bg-amber-soft disabled:cursor-not-allowed disabled:opacity-40"
      >
        Book Now
      </button>
    </div>
  );
});
