import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import { BookingFlow } from "@/components/booking/BookingFlow";

export const metadata: Metadata = {
  title: "Suites & Villas",
  description:
    "Browse all suites and villas at Selaras Cliff and check availability for your stay above Uluwatu.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <Suspense fallback={null}>
          <BookingFlow />
        </Suspense>
      </main>
      <footer className="bg-ocean-deep py-10 text-center text-sm text-white/70">
        <Link href="/#top" className="transition-colors hover:text-white">
          Back to Selaras Cliff
        </Link>
      </footer>
    </>
  );
}
