"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DateSelector } from "./DateSelector";
import { VillaFilters } from "./VillaFilters";
import { FilterSheet } from "./FilterSheet";
import { VillaList } from "./VillaList";
import {
  VILLAS,
  applyFilters,
  initialFiltersFromSearch,
  initialSearchStateFromParams,
} from "@/lib/booking";

export function BookingFlow() {
  const params = useSearchParams();
  const [search, setSearch] = useState(() => initialSearchStateFromParams(params));
  const [filters, setFilters] = useState(() => initialFiltersFromSearch(search));

  const villas = useMemo(() => applyFilters([...VILLAS], filters), [filters]);

  return (
    <div>
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">
          Suites &amp; villas
        </p>
        <h1 className="mt-4 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.08] text-ocean-deep">
          Find your villa at Selaras Cliff
        </h1>
        <p className="mt-3 text-muted-foreground">
          Four rooms, each facing the water. Rates are per night, including breakfast at the
          cliff.
        </p>
      </div>

      <div className="mt-8">
        <DateSelector search={search} onChange={setSearch} />
      </div>

      <div className="mt-6 flex justify-end">
        <FilterSheet filters={filters} onApply={setFilters} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[18rem_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28 rounded-3xl border border-border bg-card p-6 shadow-soft">
            <VillaFilters filters={filters} onChange={setFilters} />
          </div>
        </aside>

        <VillaList villas={villas} search={search} />
      </div>
    </div>
  );
}
