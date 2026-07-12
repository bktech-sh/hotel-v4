"use client";

import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { VillaSummaryCard } from "./VillaSummaryCard";
import { StickyBookBar } from "./StickyBookBar";
import { BookingRequestModal } from "./BookingRequestModal";
import { initialSearchStateFromParams, type Villa } from "@/lib/booking";

export function VillaBookingSection({ villa }: { villa: Villa }) {
  const params = useSearchParams();
  const [search, setSearch] = useState(() => initialSearchStateFromParams(params));
  const [modalOpen, setModalOpen] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <VillaSummaryCard
        ref={summaryRef}
        villa={villa}
        checkIn={search.checkIn}
        checkOut={search.checkOut}
        guests={search.guests}
        onDatesChange={({ checkIn, checkOut }) => setSearch((s) => ({ ...s, checkIn, checkOut }))}
        onGuestsChange={(guests) => setSearch((s) => ({ ...s, guests }))}
        onBookNow={() => setModalOpen(true)}
      />

      <StickyBookBar
        villa={villa}
        checkIn={search.checkIn}
        checkOut={search.checkOut}
        summaryRef={summaryRef}
        onBookNow={() => setModalOpen(true)}
      />

      <BookingRequestModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        villa={villa}
        checkIn={search.checkIn}
        checkOut={search.checkOut}
        guests={search.guests}
      />
    </>
  );
}
