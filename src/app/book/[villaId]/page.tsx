import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { RulerIcon, BedIcon, EyeIcon } from "@/components/icons";
import { VillaGallery } from "@/components/booking/VillaGallery";
import { VillaReviews } from "@/components/booking/VillaReviews";
import { VillaBookingSection } from "@/components/booking/VillaBookingSection";
import { VILLAS, villaGallery, villaRating, villaReviews } from "@/lib/booking";

export function generateStaticParams() {
  return VILLAS.map((villa) => ({ villaId: villa.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ villaId: string }>;
}): Promise<Metadata> {
  const { villaId } = await params;
  const villa = VILLAS.find((v) => v.id === villaId);
  if (!villa) return {};
  return {
    title: villa.name,
    description: villa.blurb,
    alternates: { canonical: `/book/${villa.id}` },
  };
}

export default async function VillaDetailPage({
  params,
}: {
  params: Promise<{ villaId: string }>;
}) {
  const { villaId } = await params;
  const villa = VILLAS.find((v) => v.id === villaId);
  if (!villa) notFound();

  const gallery = villaGallery(villa);
  const rating = villaRating(villa);
  const reviews = villaReviews(villa);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-ocean">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/book" className="hover:text-ocean">
            Suites &amp; Villas
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{villa.name}</span>
        </nav>

        <div className="mt-5">
          <VillaGallery photos={gallery} />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <h1 className="font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.08] text-ocean-deep">
              {villa.name}
            </h1>
            <p className="mt-1.5 text-sm italic text-muted-foreground">{villa.meaning}</p>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-ocean-deep">
              <li className="flex items-center gap-2">
                <RulerIcon className="h-[18px] w-[18px] text-ocean" />
                {villa.size}
              </li>
              <li className="flex items-center gap-2">
                <BedIcon className="h-[18px] w-[18px] text-ocean" />
                {villa.beds}
              </li>
              <li className="flex items-center gap-2">
                <EyeIcon className="h-[18px] w-[18px] text-ocean" />
                {villa.guests}
              </li>
            </ul>

            <p className="mt-6 max-w-2xl leading-relaxed text-muted-foreground">{villa.blurb}</p>

            <div className="mt-10 border-t border-border pt-8">
              <VillaReviews rating={rating} reviews={reviews} />
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:h-fit">
            <Suspense fallback={null}>
              <VillaBookingSection villa={villa} />
            </Suspense>
          </div>
        </div>
      </main>
      <footer className="bg-ocean-deep py-10 text-center text-sm text-white/70">
        <Link href="/#top" className="transition-colors hover:text-white">
          Back to Selaras Cliff
        </Link>
      </footer>
    </>
  );
}
