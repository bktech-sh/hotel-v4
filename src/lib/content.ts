/**
 * Selaras Cliff — site content.
 * Unsplash URLs are placeholders for art direction — replace with commissioned
 * photography of the actual property before launch (see notes on each block).
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const heroImage = {
  // Commission: infinity pool at cliff edge, golden hour, Indian Ocean horizon.
  src: u("photo-1507525428034-b723cf961d3e", 2400),
  alt: "Infinity pool meeting the horizon above the Indian Ocean at golden hour",
};

export type Villa = {
  id: string;
  name: string;
  meaning: string;
  blurb: string;
  size: string;
  guests: string;
  beds: string;
  view: string;
  priceIDR: number;
  image: string;
  alt: string;
};

export const villas: Villa[] = [
  {
    id: "samudra",
    name: "Samudra Suite",
    meaning: "“the ocean”",
    blurb:
      "A glass-walled retreat where the bed faces nothing but water. Wake to the surf below and step straight onto a private sun deck.",
    size: "68 m²",
    guests: "2 guests",
    beds: "1 king",
    view: "Full ocean, west-facing",
    priceIDR: 4_800_000,
    // Commission: whitewashed suite, floor-to-ceiling glass, ocean beyond.
    image: u("photo-1582719478250-c89cae4dc85b"),
    alt: "Bright whitewashed suite with floor-to-ceiling windows opening to the sea",
  },
  {
    id: "langit",
    name: "Langit Pool Villa",
    meaning: "“the sky”",
    blurb:
      "Your own plunge pool at the cliff’s lip, a shaded daybed, and an outdoor rain shower under the open Bukit sky.",
    size: "95 m²",
    guests: "2–3 guests",
    beds: "1 king + daybed",
    view: "Cliff & horizon",
    priceIDR: 7_200_000,
    // Commission: private plunge pool villa, arched doorway, sea horizon.
    image: u("photo-1571003123894-1f0594d2b5d9"),
    alt: "Private plunge pool villa with an arched doorway framing the horizon",
  },
  {
    id: "karang",
    name: "Karang Cliff Residence",
    meaning: "“the reef”",
    blurb:
      "Two bedrooms carved into the headland, a long infinity edge, and a stone table built for slow seafood dinners with friends.",
    size: "180 m²",
    guests: "4 guests",
    beds: "2 king",
    view: "Panoramic clifftop",
    priceIDR: 12_500_000,
    // Commission: two-bedroom residence, infinity edge over the reef.
    image: u("photo-1520250497591-112f2f40a3f4"),
    alt: "Two-bedroom clifftop residence with a long infinity-edge pool over the reef",
  },
  {
    id: "bulan",
    name: "Bulan Honeymoon Loft",
    meaning: "“the moon”",
    blurb:
      "An intimate upper loft for two — a soaking tub by the window, a private terrace, and the best sunset seat on the whole cliff.",
    size: "74 m²",
    guests: "2 guests",
    beds: "1 king",
    view: "Sunset point",
    priceIDR: 6_400_000,
    // Commission: romantic loft, soaking tub by window, sunset light.
    image: u("photo-1596178065887-1198b6148b2b"),
    alt: "Romantic loft with a soaking tub set beside a window full of sunset light",
  },
];

export type Experience = {
  icon: "pool" | "chef" | "surf" | "lotus" | "boat" | "sun";
  title: string;
  copy: string;
};

export const experiences: Experience[] = [
  {
    icon: "pool",
    title: "Cliff-edge infinity pool",
    copy:
      "Forty metres above the surf, the water runs straight to the horizon. Swim at first light before anyone else stirs.",
  },
  {
    icon: "chef",
    title: "Private chef & seafood table",
    copy:
      "Our chef meets the morning boats at Jimbaran and cooks the catch at your stone table — grilled over coconut husk, salt in the air.",
  },
  {
    icon: "surf",
    title: "Surf & beach-club access",
    copy:
      "The legendary Uluwatu and Bingin breaks are minutes away. We arrange boards, a guide, and a lounger waiting at the beach club.",
  },
  {
    icon: "lotus",
    title: "Sunset yoga & cliff spa",
    copy:
      "Roll out a mat on the deck as the sky turns amber, then a barefoot massage with frangipani oil in the open-air spa.",
  },
  {
    icon: "boat",
    title: "Snorkelling & boat trips",
    copy:
      "Glide out to the reef at Nusa Penida or a hidden cove, snorkels and a picnic packed, the crew handling every detail.",
  },
  {
    icon: "sun",
    title: "Barefoot mornings, slow evenings",
    copy:
      "Fresh papaya and Balinese coffee at dawn, an unhurried day, and a lantern-lit dinner as the horizon dims. Nothing to rush.",
  },
];

export const gallery = [
  { src: u("photo-1540541338287-41700207dee6"), alt: "Whitewashed terrace opening onto the deep blue of the Indian Ocean", span: "tall" },
  { src: u("photo-1439066615861-d1af74d74000"), alt: "Waves breaking against the limestone cliffs of the Bukit Peninsula", span: "wide" },
  { src: u("photo-1602002418082-a4443e081dd1"), alt: "Cool stone bathroom with an arched window framing palm fronds", span: "normal" },
  { src: u("photo-1544644181-1484b3fdfc62"), alt: "Sun loungers beside a still infinity pool under a clear sky", span: "normal" },
  { src: u("photo-1512918728675-ed5a9ecdebfd"), alt: "Bougainvillea against a bright whitewashed villa wall", span: "tall" },
  { src: u("photo-1519046904884-53103b34b206"), alt: "Golden-hour sun sinking into the ocean off the Uluwatu coast", span: "wide" },
];

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "We didn’t leave the cliff for four days. Every morning that infinity pool, every evening that horizon. It reset something in us.",
    name: "Amara & Reza",
    detail: "Honeymoon · Jakarta",
  },
  {
    quote:
      "The chef’s seafood table was the meal of the trip — the whole grilled snapper, the sound of the waves. Effortless, warm, unforgettable.",
    name: "The Lindqvist family",
    detail: "Stockholm, Sweden",
  },
  {
    quote:
      "Selaras really does mean harmony. White walls, cool stone, endless blue — it’s the calmest I’ve felt in years.",
    name: "Priya N.",
    detail: "Small-group getaway · Singapore",
  },
];

export const press = ["Condé Nast Traveller", "Travel + Leisure", "Suitcase", "Mr & Mrs Smith"];

export const IDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const CONTACT = {
  address: "Jalan Pantai Selaras, Pecatu, Uluwatu, Bukit Peninsula, Bali 80361, Indonesia",
  province: "Bali, Indonesia",
  phone: "+62 361 123 45678",
  whatsapp: "+62 812 3900 4500",
  email: "stay@selarascliff.com",
  airportCode: "DPS",
  airportName: "Ngurah Rai International",
  transferMins: "60–75 minutes",
};
