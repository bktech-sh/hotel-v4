"use client";

import { useRouter } from "next/navigation";
import { VillaCardCarousel } from "./VillaCardCarousel";
import { RulerIcon, BedIcon, EyeIcon } from "@/components/icons";
import {
  IDR,
  villaGallery,
  searchStateToParams,
  type Villa,
  type SearchState,
} from "@/lib/booking";

export function VillaList({
  villas,
  search,
}: {
  villas: Villa[];
  search: SearchState;
}) {
  if (villas.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border p-10 text-center">
        <p className="text-foreground">No villas match your filters.</p>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Try widening your price range or lowering the guest count.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {villas.map((villa) => (
        <VillaCard key={villa.id} villa={villa} search={search} />
      ))}
    </div>
  );
}

function VillaCard({ villa, search }: { villa: Villa; search: SearchState }) {
  const router = useRouter();
  const href = `/book/${villa.id}${searchStateToParams(search)}`;

  const navigate = () => router.push(href);

  return (
    <article
      role="link"
      tabIndex={0}
      onClick={navigate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate();
        }
      }}
      className="group grid cursor-pointer grid-cols-1 overflow-hidden rounded-[2rem] border border-border bg-card shadow-card transition-shadow duration-300 hover:shadow-float sm:grid-cols-[16rem_1fr] lg:grid-cols-[20rem_1fr]"
    >
      <VillaCardCarousel photos={villaGallery(villa)} alt={villa.name} />

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div>
          <h3 className="font-display text-xl leading-tight text-ocean-deep">{villa.name}</h3>
          <p className="mt-1 text-xs italic text-muted-foreground">{villa.meaning}</p>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {villa.blurb}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ocean-deep">
            <li className="flex items-center gap-1.5">
              <RulerIcon className="h-3.5 w-3.5 text-ocean" />
              {villa.size}
            </li>
            <li className="flex items-center gap-1.5">
              <BedIcon className="h-3.5 w-3.5 text-ocean" />
              {villa.beds}
            </li>
            <li className="flex items-center gap-1.5">
              <EyeIcon className="h-3.5 w-3.5 text-ocean" />
              {villa.guests}
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
          <div>
            <span className="font-display text-xl text-ocean-deep">{IDR(villa.priceIDR)}</span>
            <span className="ml-1 text-xs text-muted-foreground">/ night</span>
          </div>
          <span className="rounded-full border border-ocean px-5 py-2.5 text-sm font-semibold text-ocean transition-colors duration-200 group-hover:bg-ocean group-hover:text-white">
            Select villa
          </span>
        </div>
      </div>
    </article>
  );
}
