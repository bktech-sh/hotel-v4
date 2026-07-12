"use client";

import { createPortal } from "react-dom";
import { useRef, useState } from "react";
import { VillaFilters } from "./VillaFilters";
import { CloseIcon, FilterIcon } from "@/components/icons";
import { useOutsideClose, useScrollLock } from "./usePopoverPosition";
import { filtersAreDefault, type VillaFilters as VillaFiltersState } from "@/lib/booking";

export function FilterSheet({
  filters,
  onApply,
}: {
  filters: VillaFiltersState;
  onApply: (next: VillaFiltersState) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(filters);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useScrollLock(open);
  useOutsideClose(open, () => setOpen(false), [panelRef]);

  const activeCount = filtersAreDefault(filters) ? 0 : 1;

  return (
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          setDraft(filters);
          setOpen(true);
        }}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground shadow-soft"
      >
        <FilterIcon className="h-4 w-4" />
        Filters
        {activeCount > 0 && (
          <span className="grid h-5 w-5 place-items-center rounded-full bg-ocean text-xs text-white">
            {activeCount}
          </span>
        )}
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[300]">
            <div className="absolute inset-0 bg-ocean-deep/50" aria-hidden />
            <div
              ref={panelRef}
              role="dialog"
              aria-label="Filter villas"
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-card p-6 shadow-float"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-lg text-ocean-deep">Filters</h2>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setOpen(false)}
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-foreground hover:bg-muted"
                >
                  <CloseIcon className="h-[18px] w-[18px]" />
                </button>
              </div>

              <VillaFilters filters={draft} onChange={setDraft} />

              <button
                type="button"
                onClick={() => {
                  onApply(draft);
                  setOpen(false);
                }}
                className="mt-6 w-full cursor-pointer rounded-full bg-ocean py-3.5 font-semibold text-white transition-colors hover:bg-ocean-deep"
              >
                Apply Filters
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
