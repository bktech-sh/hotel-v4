"use client";

import { useId, useState } from "react";
import { CalendarIcon, GuestsIcon, ArrowIcon } from "./icons";

/**
 * Floating glass availability bar. Fully keyboard-navigable: real <label>s,
 * native date inputs, a native <select>, and a submit button. No custom
 * widgets that break tab order.
 */
export default function AvailabilityBar({ variant = "float" }: { variant?: "float" | "inline" }) {
  const inId = useId();
  const outId = useId();
  const guestsId = useId();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [msg, setMsg] = useState<string | null>(null);

  // Min check-out is the day after check-in (or today).
  const today = "2026-07-03";
  const minOut = checkIn || today;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(
      "Thank you — our reservations team will confirm your dates by email within the hour.",
    );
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
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-3">
        {/* Check-in */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={inId}
            className="flex items-center gap-1.5 pl-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            <CalendarIcon className="h-3.5 w-3.5 text-ocean" />
            Check in
          </label>
          <input
            id={inId}
            type="date"
            required
            min={today}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              if (checkOut && e.target.value && checkOut <= e.target.value) setCheckOut("");
            }}
            className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-[0.95rem] text-foreground transition-colors focus:border-ocean"
          />
        </div>

        {/* Check-out */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={outId}
            className="flex items-center gap-1.5 pl-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            <CalendarIcon className="h-3.5 w-3.5 text-ocean" />
            Check out
          </label>
          <input
            id={outId}
            type="date"
            required
            min={minOut}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="rounded-2xl border border-border bg-white/80 px-4 py-3 text-[0.95rem] text-foreground transition-colors focus:border-ocean"
          />
        </div>

        {/* Guests */}
        <div className="col-span-2 flex flex-col gap-1.5 sm:col-span-1">
          <label
            htmlFor={guestsId}
            className="flex items-center gap-1.5 pl-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground"
          >
            <GuestsIcon className="h-3.5 w-3.5 text-ocean" />
            Guests
          </label>
          <select
            id={guestsId}
            defaultValue="2"
            className="cursor-pointer rounded-2xl border border-border bg-white/80 px-4 py-3 text-[0.95rem] text-foreground transition-colors focus:border-ocean"
          >
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5+ guests</option>
          </select>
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

      <p
        aria-live="polite"
        className={`mt-2 px-1 text-sm text-ocean transition-opacity ${msg ? "opacity-100" : "sr-only opacity-0"}`}
      >
        {msg}
      </p>
    </form>
  );
}
