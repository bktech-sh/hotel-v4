/**
 * Icon family — one consistent line style.
 * Phosphor-inspired, uniform 1.5 stroke, round caps/joins, no fill.
 * Never use emoji as icons.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const WaveIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 15c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
    <path d="M2 10c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2 2-2 4-2" />
  </Base>
);

export const SunIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
);

export const PoolIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 15V5a2 2 0 0 1 4 0M13 15V5a2 2 0 0 1 4 0" />
    <path d="M7 10h6" />
    <path d="M3 18c1.5 0 1.5 1.2 3 1.2S10.5 18 12 18s1.5 1.2 3 1.2S19.5 18 21 18" />
  </Base>
);

export const ChefIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 21h10" />
    <path d="M8 21v-4h8v4" />
    <path d="M17 13a4 4 0 0 0 .5-7.96A4.5 4.5 0 0 0 12 3.5 4.5 4.5 0 0 0 6.5 5.04 4 4 0 0 0 7 13Z" />
  </Base>
);

export const SurfIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 20c8-1 12-5 16-16C9 5 5 9 4 20Z" />
    <path d="M9 15l6-6" />
  </Base>
);

export const LotusIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 20c-4 0-8-2.5-8-6 2 0 4 .8 5.2 2M12 20c4 0 8-2.5 8-6-2 0-4 .8-5.2 2" />
    <path d="M12 20c-2.4 0-4-2.4-4-5.5C8 11 12 8 12 8s4 3 4 6.5c0 3.1-1.6 5.5-4 5.5Z" />
  </Base>
);

export const BoatIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 15h18l-2 4a2 2 0 0 1-1.8 1.1H6.8A2 2 0 0 1 5 19Z" />
    <path d="M6 15V8l7 3M6 8l6-3v9" />
  </Base>
);

export const CalendarIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M8 3v4M16 3v4" />
  </Base>
);

export const GuestsIcon = (p: IconProps) => (
  <Base {...p}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 20a5.5 5.5 0 0 1 11 0" />
    <path d="M16 5.2a3 3 0 0 1 0 5.6M17.5 20a5.5 5.5 0 0 0-2.8-4.8" />
  </Base>
);

export const ArrowIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const ArrowDownIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 5v14M6 13l6 6 6-6" />
  </Base>
);

export const PinIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Base>
);

export const PlaneIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M10.5 13.5 3 15l-1-2 6-3.5-1.5-4.5 2-1 3 5 5-2.5a1.6 1.6 0 0 1 1.5 2.8L13.5 14l.5 6-2 1Z" />
  </Base>
);

export const BedIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6" />
    <path d="M3 18v2M21 18v2M3 14h18" />
    <path d="M7 10V8.5A1.5 1.5 0 0 1 8.5 7h7A1.5 1.5 0 0 1 17 8.5V10" />
  </Base>
);

export const RulerIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="2" y="8" width="20" height="8" rx="1.5" />
    <path d="M6 8v3M10 8v4M14 8v3M18 8v4" />
  </Base>
);

export const EyeIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
    <circle cx="12" cy="12" r="3" />
  </Base>
);

export const StarIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M12 3.5l2.6 5.3 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.5l1-5.8-4.3-4.1 5.9-.8Z" />
  </svg>
);

export const QuoteIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M9 6c-3 1-5 3.5-5 7v5h6v-6H6c0-2.5 1.4-4 3-4.6Zm10 0c-3 1-5 3.5-5 7v5h6v-6h-4c0-2.5 1.4-4 3-4.6Z" />
  </svg>
);

export const InstagramIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </Base>
);

export const MailIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M4 7l8 6 8-6" />
  </Base>
);

export const PhoneIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5L19 16l4 1.5V20a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 1-2Z" />
  </Base>
);

export const CheckIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 12.5 9 17.5 20 6.5" />
  </Base>
);

export const CloseIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </Base>
);

export const ChevronLeftIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M15 5l-7 7 7 7" />
  </Base>
);

export const ChevronRightIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 5l7 7-7 7" />
  </Base>
);

export const FilterIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </Base>
);

export const ImagesIcon = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="6" width="14" height="12" rx="2" />
    <path d="M7 12.5l2.3-2.3a1.5 1.5 0 0 1 2.1 0l3.6 3.6M13.5 11a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
    <path d="M20 8.5V17a2 2 0 0 1-2 2H9.5" />
  </Base>
);

export const WhatsappIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" {...p}>
    <path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Zm0 1.8a7.7 7.7 0 0 1 6.5 11.8l-.2.4.7 2.6-2.7-.7-.4.2A7.7 7.7 0 1 1 12 4.3Zm-3.1 3.3c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.1 0 1.2.9 2.4 1 2.6.1.1 1.8 2.9 4.4 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.4-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.7.8-.8 1-.1.1-.3.2-.6 0-.3-.1-1.1-.4-2.1-1.3-.8-.7-1.3-1.6-1.5-1.8-.1-.3 0-.4.1-.5l.4-.5c.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.6-1.5-.9-2-.2-.5-.4-.5-.6-.5h-.4Z" />
  </svg>
);
