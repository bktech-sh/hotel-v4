import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import {
  Story,
  SeaBand,
  Villas,
  Experiences,
  Gallery,
  Testimonials,
  Location,
  FinalCTA,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Story />
        <SeaBand />
        <Villas />
        <Experiences />
        <Gallery />
        <Testimonials />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
