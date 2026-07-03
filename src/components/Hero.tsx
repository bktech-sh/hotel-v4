"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { heroImage } from "@/lib/content";
import AvailabilityBar from "./AvailabilityBar";
import { ArrowDownIcon, StarIcon } from "./icons";

export default function Hero() {
  const imgWrap = useRef<HTMLDivElement | null>(null);

  // Light parallax on the hero image; disabled for reduced-motion.
  useEffect(() => {
    const el = imgWrap.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        el.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.08)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-16 pt-24 text-center sm:px-8 sm:pb-10 sm:pt-28"
    >
      {/* Parallax image */}
      <div ref={imgWrap} className="absolute inset-0 -z-10 will-change-transform" style={{ transform: "scale(1.08)" }}>
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* Scrim keeps white text ≥4.5:1 over the sea */}
      <div className="scrim absolute inset-0 -z-10" aria-hidden="true" />

      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <p className="mb-4 flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm sm:mb-5 sm:gap-2 sm:px-4 sm:text-[0.7rem] sm:tracking-[0.22em]">
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} className="h-2.5 w-2.5 text-amber-soft sm:h-3 sm:w-3" />
            ))}
          </span>
          Uluwatu · Bukit Peninsula, Bali
        </p>

        <h1 className="font-display text-white text-balance [font-size:var(--text-h1)] font-light leading-[1.02] sm:leading-[0.98]">
          Where the villa ends
          <span className="block italic">and the sea begins.</span>
        </h1>

        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/90 sm:mt-6 sm:text-xl">
          Selamat datang. Welcome to Selaras Cliff — a whitewashed retreat above the Indian
          Ocean, where an infinity pool spills into the horizon and the days are yours to lose.
        </p>

        {/* Floating glass availability card */}
        <div id="book" className="mt-7 w-full max-w-3xl scroll-mt-28 sm:mt-10">
          <AvailabilityBar variant="float" />
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#story"
        aria-label="Scroll to explore the villa"
        className="animate-floaty absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/30 bg-white/10 p-2.5 text-white backdrop-blur-sm transition-colors hover:bg-white/25 sm:block"
      >
        <ArrowDownIcon className="h-5 w-5" />
      </a>
    </section>
  );
}
