export interface JournalArticle {
  slug: string;
  title: string;
  topic: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  coverImage: string;
  author: string;
  authorRole: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaway: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "why-solid-hardwood-outlasts-trends",
    title: "Why solid hardwood outlasts trends",
    topic: "Craft",
    readTime: "6 min read",
    publishedAt: "October 14, 2026",
    excerpt:
      "Why we build every tabletop and frame in solid white oak and walnut, and what honest joinery means for a table you might own for forty years.",
    coverImage: "/images/journal-wood.jpg",
    author: "Henrik Solberg",
    authorRole: "Head of Millwork, Minneapolis",
    sections: [
      {
        heading: "Timber that moves with the seasons",
        paragraphs: [
          "Most mass-market furniture hides particleboard beneath a paper-thin veneer. It looks smooth under showroom spotlights, yet the first chipped corner or spilled glass of water leaves a scar that can never be sanded out.",
          "In our North Loop workshop, we mill solid North American white oak and kiln-dried walnut down to full 32-millimeter staves. Because timber breathes with summer humidity and winter heat, every tabletop rides on slotted brass figure-eight fasteners so the planks can expand and contract quietly without splitting.",
        ],
      },
      {
        heading: "Zero-VOC hardwax oil over plastic lacquer",
        paragraphs: [
          "Polyurethane seals wood behind a glossy plastic film that clouds and peels with sunlight. Instead, we hand-rub two coats of plant-based hardwax oil deep into the open grain. You feel real timber under your palms — matte, warm, and tactile.",
          "Better still, an oiled surface is endlessly renewable. Ten years from now, a red wine ring or child's pencil mark lifts away in five minutes with fine abrasive pad and a thimble of maintenance oil.",
        ],
      },
      {
        heading: "Proportion over ornament",
        paragraphs: [
          "Pieces stay relevant when their proportions carry the room without shouting. A chamfered tabletop edge, a gently splayed tapered leg, and quiet mortise-and-tenon joinery feel equally at home in a 1920s brick loft or a quiet new-build bungalow.",
        ],
      },
    ],
    takeaway:
      "Choose full-stave kiln-dried hardwood with an oiled finish whenever a piece anchors daily meals or work — it develops patina instead of wearing out.",
  },
  {
    slug: "choosing-boucle-linen-or-wool-weave",
    title: "Bouclé, linen, or wool weave? Choosing upholstery",
    topic: "Materials",
    readTime: "5 min read",
    publishedAt: "September 28, 2026",
    excerpt:
      "A plain-language guide to the three natural textiles we upholster with, and how each weave lives with kids, pets, and afternoon sunlight.",
    coverImage: "/images/journal-fabrics.jpg",
    author: "Maren Lindqvist",
    authorRole: "Textile & Colour Director",
    sections: [
      {
        heading: "Looped bouclé: sculptural warmth",
        paragraphs: [
          "Bouclé is spun from looped yarns that catch daylight like fresh plaster. Its rich visual depth softens clean architectural frames — which is why we pair ivory and warm sand bouclé with our curved Linnea lounge chair and Milo pouf.",
          "Our heavy commercial-grade bouclé rates over 65,000 double rubs, resists pilling, and hides everyday lint effortlessly. If you share the sofa with curious cat claws, however, a tighter flat weave is usually the calmer choice.",
        ],
      },
      {
        heading: "Heavy Belgian flax linen: relaxed and breathable",
        paragraphs: [
          "Woven at 540 grams per square meter, upholstery-grade flax linen breathes in August heat and warms quickly in January. Its subtle slubbed texture relaxes softly over time, lending sofas and platform beds an effortless, lived-in drape.",
          "All NOREN HOME linen cushion covers feature concealed YKK brass zippers so individual seat casings can be spot-cleaned or professionally pressed whenever life happens.",
        ],
      },
      {
        heading: "Tailored wool-blend weave: crisp structure",
        paragraphs: [
          "For high-traffic family rooms, tightly twisted wool-cotton weave is nearly indestructible. Natural lanolin fibers repel light moisture long enough to blot away coffee drips, while keeping tailored sofa arms razor-sharp year after year.",
        ],
      },
    ],
    takeaway:
      "Pick tight wool-linen weave for active family sofas, heavy flax linen for breathable bedrooms, and tactile bouclé for sculptural accent chairs.",
  },
  {
    slug: "five-ways-to-quiet-a-compact-living-room",
    title: "Five ways to quiet a compact living room",
    topic: "Styling",
    readTime: "4 min read",
    publishedAt: "September 10, 2026",
    excerpt:
      "Fewer, better-scaled pieces, slender legs you can see beneath, and one warm overhead dome lamp — five practical shifts that help a small room breathe.",
    coverImage: "/images/atelier-living.jpg",
    author: "Toby Nakamura",
    authorRole: "Interior Architecture Lead",
    sections: [
      {
        heading: "Lift silhouettes off the floor",
        paragraphs: [
          "When a sofa or sideboard sits flush on the carpet, your eye reads the furniture as a heavy wall. Choosing pieces elevated on slender oak or matte steel legs lets light and flooring flow continuously underneath, instantly making a 12-by-14-foot room feel twenty percent wider.",
        ],
      },
      {
        heading: "Edit down to three honest materials",
        paragraphs: [
          "Visual clutter rarely comes from too few shelves — it comes from too many competing finishes. Anchor a compact room around one primary wood species (like oiled white oak), one pale woven textile, and a single grounding dark accent such as a matte black dome pendant.",
        ],
      },
      {
        heading: "Swap oversized coffee tables for nested side tables",
        paragraphs: [
          "A massive rectangular coffee table locks circulation into awkward detours. Pairing a sculpted travertine side table beside the sofa arm with a lightweight two-tier oak table preserves open floor space for stretching out on a textured wool rug.",
        ],
      },
    ],
    takeaway:
      "Leave at least 30 inches of clean walkway around seating, elevate primary pieces on slim legs, and layer one warm pendant with one floor lamp.",
  },
  {
    slug: "how-to-care-for-oiled-oak-and-walnut",
    title: "How to care for oiled oak and walnut",
    topic: "Care",
    readTime: "5 min read",
    publishedAt: "August 22, 2026",
    excerpt:
      "Simple weekly habits and a once-a-year ten-minute oil refresh that keep solid oak and American walnut dining tables glowing for decades.",
    coverImage: "/images/about-room.jpg",
    author: "Henrik Solberg",
    authorRole: "Head of Millwork, Minneapolis",
    sections: [
      {
        heading: "Daily wipe-downs: warm water only",
        paragraphs: [
          "Skip silicone sprays and ammonia glass cleaners — both strip natural oils and leave streaky residue. After dinner, wipe oak and walnut surfaces with a softly wrung cotton cloth dampened in lukewarm water, then buff dry along the direction of the wood grain.",
        ],
      },
      {
        heading: "Mind direct radiators and dry winter air",
        paragraphs: [
          "Solid wood thrives in the same 40% to 55% relative humidity that feels comfortable to people. Keeping dining tables and sideboards a foot away from direct heating vents prevents seasonal hairline checks and preserves flush drawer alignment.",
        ],
      },
      {
        heading: "The annual ten-minute refresh",
        paragraphs: [
          "Once each autumn, wipe a whisper-thin coat of food-safe hardwax maintenance oil across high-touch tabletops using a lint-free cloth. Wait fifteen minutes, buff off every trace of excess, and let the grain rest overnight. By morning, the timber looks newly planed.",
        ],
      },
    ],
    takeaway:
      "Lukewarm damp cotton daily, coasters under hot stoneware, and one thin coat of hardwax oil each autumn keep solid wood radiant for life.",
  },
];

export function getJournalBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
