"use client";

import { GuestDropdown } from "./GuestDropdown";
import {
  DEFAULT_FILTERS,
  PRICE_BOUNDS,
  VIEW_OPTIONS,
  filtersAreDefault,
  IDR,
  type VillaFilters as VillaFiltersState,
} from "@/lib/booking";

export function VillaFilters({
  filters,
  onChange,
}: {
  filters: VillaFiltersState;
  onChange: (next: VillaFiltersState) => void;
}) {
  const isDefault = filtersAreDefault(filters);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg text-ocean-deep">Filters</h3>
        {!isDefault && (
          <button
            type="button"
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="cursor-pointer text-sm font-semibold text-ocean underline underline-offset-2 hover:text-ocean-deep"
          >
            Clear all filters
          </button>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between text-sm text-foreground">
          <span className="font-semibold">Max price / night</span>
          <span className="text-muted-foreground">{IDR(filters.priceMax)}</span>
        </div>
        <input
          type="range"
          min={PRICE_BOUNDS.min}
          max={PRICE_BOUNDS.max}
          step={50_000}
          value={filters.priceMax}
          onChange={(e) => onChange({ ...filters, priceMax: Number(e.target.value) })}
          aria-label="Maximum price per night"
          className="mt-3 w-full cursor-pointer accent-ocean"
        />
        <div className="mt-1 flex justify-between text-xs text-muted-foreground">
          <span>{IDR(PRICE_BOUNDS.min)}</span>
          <span>{IDR(PRICE_BOUNDS.max)}</span>
        </div>
      </div>

      <div>
        <span className="text-sm font-semibold text-foreground">Guests</span>
        <div className="mt-2 rounded-2xl border border-border bg-white/80 px-4 py-3">
          <GuestDropdown
            value={String(filters.guests)}
            onChange={(v) => onChange({ ...filters, guests: parseInt(v, 10) })}
            label="Guests"
          />
        </div>
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-foreground">View</legend>
        <div className="mt-2 flex flex-col gap-2">
          {VIEW_OPTIONS.map((view) => {
            const checked = filters.views.includes(view);
            return (
              <label key={view} className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onChange({
                      ...filters,
                      views: checked
                        ? filters.views.filter((v) => v !== view)
                        : [...filters.views, view],
                    })
                  }
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-ocean"
                />
                <span>{view}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
