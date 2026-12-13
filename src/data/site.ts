export const SITE = {
  brand: "NOREN HOME",
  atelierName: "NOREN HOME Atelier",
  tagline: "Solid wood, natural fabrics and honest prices — furniture made to be lived with, and kept for years.",
  footerTagline: "Furniture made to be lived with — solid wood, natural fabrics, honest prices.",
  email: "hello@norenhome.studio",
  phone: "(612) 555-0184",
  hours: "Mon–Fri, 9am–6pm CT",
  showroomAddress: "418 N 3rd Street, Minneapolis, MN 55401",
  showroomHours: "Tue–Sat, 10am–6pm · Sun, 11am–5pm",
  foundedYear: 2015,
  workshopCity: "Minneapolis",
  promoCode: "NOREN10",
  promoPercent: 10,
  freeDeliveryThreshold: 999,
  copyright: "© 2026 NOREN HOME. All rights reserved.",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const POPULAR_SEARCHES = [
  "Sofa",
  "Lounge chair",
  "Dining table",
  "Pendant",
  "Oak",
  "Bouclé",
] as const;

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  location: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "The Soren is the first sofa we've owned that still looks fresh after a year with two kids and a golden retriever. Deep enough to stretch out on, supportive enough to sit up and read.",
    author: "Claire Lindholm",
    location: "Seattle, WA",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "Delivery was scheduled within twenty-four hours. The two-person crew carried our Linden dining table up three flights, leveled the base, and took every scrap of packaging with them.",
    author: "Marcus Adeyemi",
    location: "Chicago, IL",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "I ordered linen swatches first, then chose the Verona bed. The heavy Belgian flax feels even richer in person — crisp on day one and softer with every season.",
    author: "Nadia Kowalski",
    location: "Denver, CO",
    rating: 5,
  },
];

export interface OfferBanner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  href: string;
  image: string;
}

export const OFFER_BANNERS: OfferBanner[] = [
  {
    id: "offer-sofas",
    title: "Up to 35% off\nsofas",
    subtitle: "Deep seats in bouclé, flax linen and wool weave",
    ctaLabel: "Shop now",
    href: "/shop?category=living",
    image: "/images/offer-sofas.jpg",
  },
  {
    id: "offer-dining",
    title: "25% off\ndining sets",
    subtitle: "Fluted solid tables and bentwood chairs for slow dinners",
    ctaLabel: "Shop now",
    href: "/shop?category=dining",
    image: "/images/offer-dining.jpg",
  },
  {
    id: "offer-bedroom",
    title: "Bedroom\nrefresh",
    subtitle: "Low oak beds, nightstands and poufs starting at $225",
    ctaLabel: "Shop now",
    href: "/shop?category=bedroom",
    image: "/images/atelier-bedroom.jpg",
  },
];

export interface FaqEntry {
  category: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqEntry[] = [
  {
    category: "Ordering & Materials",
    question: "Can I order fabric and wood finish swatches before buying?",
    answer:
      "Yes. Request up to five complimentary linen, bouclé, wool weave, and solid white oak or walnut finish blocks through our Contact page. Swatch kits ship via two-day mail from our Minneapolis workshop.",
  },
  {
    category: "Ordering & Materials",
    question: "Are your wood pieces solid hardwood or veneer?",
    answer:
      "Every structural frame, leg, tabletop, and drawer box is milled from FSC-certified kiln-dried North American white oak, black walnut, or ash. We finish timber in zero-VOC hardwax oil so scratches can be hand-buffed out at home.",
  },
  {
    category: "Delivery & Assembly",
    question: "How does white-glove delivery work?",
    answer:
      "Orders over $999 qualify for complimentary white-glove delivery across the contiguous US. Once your piece leaves our workshop, our regional carrier texts you a two-hour arrival window, carries it into your room of choice, completes full assembly, and removes all packaging.",
  },
  {
    category: "Delivery & Assembly",
    question: "What if a sofa or table won't fit through my doorway or staircase?",
    answer:
      "Every product page includes a 'Will it fit?' sizing sheet with diagonal clearance measurements and detachable leg dimensions. If you have a narrow walk-up, email us a quick photo of your stairwell before delivery and our team will confirm.",
  },
  {
    category: "Returns & Warranty",
    question: "What is your 30-day home trial and return policy?",
    answer:
      "Live with your NOREN HOME piece for 30 days. If the scale, tone, or comfort isn't right for your space, contact our studio and we will arrange doorstep pickup and issue a full refund (minus a flat $95 freight pickup fee for oversized upholstery).",
  },
  {
    category: "Returns & Warranty",
    question: "What does the 5-year structural warranty cover?",
    answer:
      "Every solid hardwood frame, mortise-and-tenon joint, suspension webbing, and brass fitting is guaranteed for five years of residential use. If a joint loosens or hardware fails, we repair or replace the component at zero cost.",
  },
];
