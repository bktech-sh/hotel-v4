"use client";

import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon, QuoteIcon } from "@/components/icons";
import { ratingLabel, type Testimonial } from "@/lib/booking";

export function VillaReviews({
  rating,
  reviews,
}: {
  rating: number;
  reviews: Testimonial[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <section aria-labelledby="reviews-heading">
      <div className="flex items-center gap-4">
        <span className="font-display text-3xl text-ocean">{rating.toFixed(1)}</span>
        <div>
          <p id="reviews-heading" className="font-semibold text-ocean-deep">
            {ratingLabel(rating)}
          </p>
          <p className="text-sm text-muted-foreground">{reviews.length} reviews</p>
        </div>
      </div>

      <div className="relative mt-5">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex w-[16rem] shrink-0 snap-start flex-col gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
            >
              <QuoteIcon className="h-[26px] w-[26px] text-sky-soft" />
              <blockquote className="flex-1 text-sm leading-relaxed text-foreground">
                {review.quote}
              </blockquote>
              <figcaption className="border-t border-border pt-3 text-sm">
                <span className="font-semibold text-ocean-deep">{review.name}</span>
                <span className="ml-2 text-muted-foreground">{review.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {reviews.length > 1 && (
          <div className="mt-3 flex justify-end gap-2">
            <button
              type="button"
              aria-label="Previous reviews"
              onClick={() => scrollBy(-1)}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
            >
              <ChevronLeftIcon className="h-[17px] w-[17px]" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              onClick={() => scrollBy(1)}
              className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
            >
              <ChevronRightIcon className="h-[17px] w-[17px]" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
