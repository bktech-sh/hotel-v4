"use client";

import { createPortal } from "react-dom";
import { useRef, useState } from "react";
import { GUEST_OPTIONS } from "@/lib/booking";
import { CheckIcon, GuestsIcon } from "@/components/icons";
import { usePopoverPosition, useOutsideClose } from "./usePopoverPosition";

const POPOVER_WIDTH = 220;

export function GuestDropdown({
  value,
  onChange,
  label = "Guests",
  compact,
}: {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const position = usePopoverPosition(triggerRef, open, POPOVER_WIDTH);

  useOutsideClose(open, () => setOpen(false), [triggerRef, panelRef]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${value}`}
        className={[
          "flex w-full cursor-pointer items-center gap-2.5 rounded-2xl border border-border bg-white/80 text-left outline-none transition-colors focus:border-ocean",
          compact ? "px-3.5 py-2" : "px-4 py-3",
        ].join(" ")}
      >
        <GuestsIcon className="h-4 w-4 shrink-0 text-ocean" />
        <span className="flex min-w-0 flex-col">
          {!compact && (
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </span>
          )}
          <span className="truncate text-[0.95rem] text-foreground">
            {value} {parseInt(value, 10) === 1 ? "guest" : "guests"}
          </span>
        </span>
      </button>

      {open &&
        position &&
        createPortal(
          <div
            ref={panelRef}
            role="listbox"
            aria-label={label}
            style={{ position: "fixed", top: position.top, left: position.left, width: POPOVER_WIDTH }}
            className="z-[200] overflow-hidden rounded-3xl border border-border bg-card py-1.5 shadow-float"
          >
            {GUEST_OPTIONS.map((option) => {
              const selected = option === value;
              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option);
                    setOpen(false);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-sm text-foreground transition-colors hover:bg-muted"
                >
                  {option} {option === "1" ? "guest" : "guests"}
                  {selected && <CheckIcon className="h-4 w-4 text-ocean" />}
                </button>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}
