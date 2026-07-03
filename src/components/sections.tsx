import Image from "next/image";
import Reveal from "./Reveal";
import AvailabilityBar from "./AvailabilityBar";
import Newsletter from "./Newsletter";
import {
  villas,
  experiences,
  gallery,
  testimonials,
  press,
  IDR,
} from "@/lib/content";
import {
  PoolIcon,
  ChefIcon,
  SurfIcon,
  LotusIcon,
  BoatIcon,
  SunIcon,
  WaveIcon,
  BedIcon,
  RulerIcon,
  EyeIcon,
  StarIcon,
  QuoteIcon,
  ArrowIcon,
  PinIcon,
  PlaneIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
} from "./icons";

const expIcons = {
  pool: PoolIcon,
  chef: ChefIcon,
  surf: SurfIcon,
  lotus: LotusIcon,
  boat: BoatIcon,
  sun: SunIcon,
} as const;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-ocean">
      <WaveIcon className="h-4 w-4" />
      {children}
    </span>
  );
}

/* ── Story / sense of place ─────────────────────────────────── */
export function Story() {
  return (
    <section id="story" className="scroll-mt-24 bg-background px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <Eyebrow>Selaras — in harmony</Eyebrow>
          <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05] text-ocean-deep">
            A house built to disappear into the horizon.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              <span className="font-display text-2xl italic text-ocean-deep">Selaras</span>{" "}
              means <em>in tune</em> — in harmony. It’s the whole idea of this place: whitewashed
              walls that hold the cool of the stone, wide openings that let the salt air move
              straight through, and an infinity edge that erases the line between pool and ocean.
            </p>
            <p>
              Perched on the limestone cliffs of the Bukit Peninsula, above Uluwatu’s surf, the
              villa faces nothing but the Indian Ocean and the long amber light of the afternoon.
              Indoors and sea blur into one. You’ll find yourself barefoot by the second morning
              and unhurried by the third.
            </p>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-5 border-t border-border pt-7">
            {[
              ["40 m", "above the surf"],
              ["4", "cliff-side suites"],
              ["270°", "ocean views"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl text-ocean">{n}</dt>
                <dd className="mt-1 text-sm text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Arched image stack */}
        <Reveal className="order-1 lg:order-2" delay={120}>
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div className="arch-full relative aspect-[3/4] overflow-hidden shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?auto=format&fit=crop&w=1200&q=80"
                alt="Whitewashed villa interior opening through an arch to the blue ocean beyond"
                fill
                quality={90}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            {/* small floating inset */}
            <div className="absolute -bottom-6 -left-6 hidden h-40 w-40 overflow-hidden rounded-3xl border-4 border-background shadow-card sm:block">
              <Image
                src="https://images.unsplash.com/photo-1505881502353-a1986add3762?auto=format&fit=crop&w=600&q=80"
                alt="Cool stone underfoot and a glimpse of the pool’s edge"
                fill
                quality={75}
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Full-bleed sea band ────────────────────────────────────── */
export function SeaBand() {
  return (
    <section aria-label="The view from Selaras Cliff" className="relative h-[62vh] min-h-[420px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1505228395891-9a51e7e86bf6?auto=format&fit=crop&w=2400&q=80"
        alt="The infinity pool of Selaras Cliff meeting the open Indian Ocean at dusk"
        fill
        loading="lazy"
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      <div className="scrim-soft absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <Reveal className="max-w-3xl text-center">
          <p className="font-display text-balance text-2xl font-light italic leading-snug text-white sm:text-4xl">
            “The horizon at golden hour, the pool gone still, not a sound but the sea below.”
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Villas / suites ────────────────────────────────────────── */
export function Villas() {
  return (
    <section id="villas" className="scroll-mt-24 bg-foam/60 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Suites & villas</Eyebrow>
          <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05] text-ocean-deep">
            Four rooms, each facing the water.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every suite opens to the sea. Rates are per night, including breakfast at the cliff and
            all the quiet you can hold.
          </p>
        </Reveal>

        {/* Asymmetric editorial grid: first villa spans wide */}
        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {villas.map((v, i) => (
            <Reveal
              key={v.id}
              delay={(i % 2) * 90}
              className={i === 0 ? "md:col-span-2" : ""}
            >
              <article
                className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-card shadow-card transition-shadow duration-300 hover:shadow-float ${
                  i === 0 ? "md:flex-row" : ""
                }`}
              >
                <div className={`relative overflow-hidden ${i === 0 ? "md:w-1/2" : ""}`}>
                  <div className={`relative ${i === 0 ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[340px]" : "aspect-[4/3]"}`}>
                    <Image
                      src={v.image}
                      alt={v.alt}
                      fill
                      loading="lazy"
                      quality={75}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-ocean-deep backdrop-blur-sm">
                    {v.view}
                  </span>
                </div>

                <div className={`flex flex-1 flex-col p-7 sm:p-8 ${i === 0 ? "md:justify-center" : ""}`}>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-2xl text-ocean-deep sm:text-3xl">{v.name}</h3>
                    <span className="font-display text-base italic text-muted-foreground">{v.meaning}</span>
                  </div>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-muted-foreground">{v.blurb}</p>

                  <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ocean-deep">
                    <li className="flex items-center gap-1.5"><RulerIcon className="h-4 w-4 text-ocean" />{v.size}</li>
                    <li className="flex items-center gap-1.5"><BedIcon className="h-4 w-4 text-ocean" />{v.beds}</li>
                    <li className="flex items-center gap-1.5"><EyeIcon className="h-4 w-4 text-ocean" />{v.guests}</li>
                  </ul>

                  <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
                    <div>
                      <span className="block text-xs uppercase tracking-wide text-muted-foreground">From</span>
                      <span className="font-display text-2xl text-ocean-deep">{IDR(v.priceIDR)}</span>
                      <span className="text-sm text-muted-foreground"> / night</span>
                    </div>
                    <a
                      href="#book"
                      className="group/btn flex cursor-pointer items-center gap-1.5 rounded-full bg-ocean px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ocean-deep"
                    >
                      Reserve
                      <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Experiences / amenities ────────────────────────────────── */
export function Experiences() {
  return (
    <section id="experiences" className="scroll-mt-24 bg-background px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>Days at the cliff</Eyebrow>
            <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05] text-ocean-deep">
              Everything close, nothing rushed.
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Tell our concierge what would make the day, and it’s arranged before you’ve finished
              your coffee. From the pool at dawn to the last lantern at night.
            </p>
            <a
              href="#book"
              className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-ocean px-6 py-3 text-sm font-semibold text-ocean transition-colors duration-200 hover:bg-ocean hover:text-white"
            >
              Plan your stay
              <ArrowIcon className="h-4 w-4" />
            </a>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {experiences.map((e, i) => {
              const Icon = expIcons[e.icon];
              return (
                <Reveal key={e.title} delay={(i % 2) * 80}>
                  <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-foam text-ocean">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-xl text-ocean-deep">{e.title}</h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted-foreground">{e.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Gallery ────────────────────────────────────────────────── */
export function Gallery() {
  const spanClass: Record<string, string> = {
    tall: "sm:row-span-2",
    wide: "sm:col-span-2",
    normal: "",
  };
  return (
    <section id="gallery" className="scroll-mt-24 bg-sand/50 px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>The gallery</Eyebrow>
          <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05] text-ocean-deep">
            White walls, blue water, warm light.
          </h2>
        </Reveal>

        <div className="mt-12 grid auto-rows-[220px] grid-cols-2 gap-4 sm:grid-cols-3 sm:auto-rows-[260px]">
          {gallery.map((g, i) => (
            <Reveal
              key={g.src}
              delay={(i % 3) * 70}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${spanClass[g.span]}`}
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                loading="lazy"
                quality={75}
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Placeholder photography — to be replaced with commissioned images of Selaras Cliff.
        </p>
      </div>
    </section>
  );
}

/* ── Testimonials + press ───────────────────────────────────── */
export function Testimonials() {
  return (
    <section className="bg-ocean-deep px-5 py-24 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-sky-soft">
            <WaveIcon className="h-4 w-4" />
            Guests & press
          </span>
          <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05]">
            Loved by those who found it.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 90}>
              <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                <QuoteIcon className="h-8 w-8 text-sky-soft/70" />
                <blockquote className="mt-4 flex-1 text-[1.02rem] leading-relaxed text-white/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-4">
                  <span className="mb-1 flex gap-0.5" aria-label="Five out of five stars">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <StarIcon key={s} className="h-3.5 w-3.5 text-amber-soft" />
                    ))}
                  </span>
                  <span className="block font-display text-lg">{t.name}</span>
                  <span className="text-sm text-white/60">{t.detail}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-16">
          <p className="mb-5 text-center text-xs uppercase tracking-[0.2em] text-white/50">
            As featured in
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {press.map((p) => (
              <li key={p} className="font-display text-lg italic text-white/70">
                {p}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Location / getting here ────────────────────────────────── */
export function Location() {
  return (
    <section id="location" className="scroll-mt-24 bg-background px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>Getting here</Eyebrow>
          <h2 className="mt-5 font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05] text-ocean-deep">
            On the Bukit, above Uluwatu.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Selaras Cliff sits on the quiet southern tip of Bali, where the peninsula drops into
            the Indian Ocean. Close enough to the surf and beach clubs, far enough to hear only the
            waves.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              [PlaneIcon, "Ngurah Rai Int’l (DPS)", "About 60–75 minutes by car. We’ll have a driver waiting with cold towels and coconut water."],
              [PinIcon, "The address", "Jalan Pantai Selaras, Pecatu, Uluwatu, Bukit Peninsula, Bali 80361, Indonesia."],
              [SurfIcon, "Nearby", "Uluwatu & Bingin surf breaks (10 min), Padang Padang beach (12 min), the clifftop temple at sunset (15 min)."],
            ].map(([Icon, title, body]) => {
              const I = Icon as typeof PinIcon;
              return (
                <li key={title as string} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-foam text-ocean">
                    <I className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-ocean-deep">{title as string}</h3>
                    <p className="mt-1 text-[0.95rem] leading-relaxed text-muted-foreground">{body as string}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-float">
            <Image
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80"
              alt="Aerial view of the limestone cliffs and turquoise water of Bali’s Bukit Peninsula"
              fill
              loading="lazy"
              quality={90}
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
            />
            <div className="glass absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl p-4">
              <PinIcon className="h-6 w-6 shrink-0 text-ocean" />
              <p className="text-sm text-ocean-deep">
                <span className="font-semibold">8° 49′ S, 115° 05′ E</span> — Pecatu, Uluwatu
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Final CTA ──────────────────────────────────────────────── */
export function FinalCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8 sm:py-36">
      <Image
        src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=2400&q=80"
        alt="Sun setting over the Indian Ocean seen from the clifftop"
        fill
        loading="lazy"
        quality={90}
        sizes="100vw"
        className="object-cover"
      />
      <div className="scrim absolute inset-0" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-3xl text-center text-white">
        <h2 className="font-display text-balance [font-size:var(--text-h2)] font-light leading-[1.05]">
          Your place at the edge of the world is waiting.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">
          Tell us your dates and how many are coming. We’ll take care of everything else —
          quietly, warmly, exactly as you’d hope.
        </p>
        <div className="mx-auto mt-10 max-w-3xl scroll-mt-28">
          <AvailabilityBar variant="float" />
        </div>
      </Reveal>
    </section>
  );
}

/* ── Footer ─────────────────────────────────────────────────── */
export function Footer() {
  return (
    <footer className="bg-ocean-deep px-5 pb-10 pt-20 text-white/80 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              Selaras<span className="text-amber-soft"> Cliff</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              A whitewashed clifftop villa above the Indian Ocean. Uluwatu, Bukit Peninsula, Bali.
              In harmony with the sea.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              {[["#story", "The Villa"], ["#villas", "Suites"], ["#experiences", "Experiences"], ["#gallery", "Gallery"], ["#location", "Location"]].map(([h, l]) => (
                <li key={h}>
                  <a href={h} className="transition-colors hover:text-white">{l}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:stay@selarascliff.com" className="flex items-center gap-2 transition-colors hover:text-white">
                  <MailIcon className="h-4 w-4 text-sky-soft" /> stay@selarascliff.com
                </a>
              </li>
              <li>
                <a href="tel:+6236112345678" className="flex items-center gap-2 transition-colors hover:text-white">
                  <PhoneIcon className="h-4 w-4 text-sky-soft" /> +62 361 123 45678
                </a>
              </li>
              <li>
                <a href="https://instagram.com" className="flex items-center gap-2 transition-colors hover:text-white">
                  <InstagramIcon className="h-4 w-4 text-sky-soft" /> @selarascliff
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-white/50">Newsletter</h3>
            <Newsletter />
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-7 text-xs text-white/50 sm:flex-row">
          <p>© {2026} Selaras Cliff, Pecatu, Bali. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#" className="transition-colors hover:text-white">Privacy</a>
            <a href="#" className="transition-colors hover:text-white">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
