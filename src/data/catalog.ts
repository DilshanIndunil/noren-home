export type CategorySlug =
  | "living"
  | "dining"
  | "bedroom"
  | "lighting"
  | "storage"
  | "decor";

export interface ProductFinish {
  name: string;
  hex: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  badge?: "Bestseller" | "New" | "Sale" | "Limited";
  bestseller?: boolean;
  freshPick?: boolean;
  freshPickTall?: boolean;
  freshPickImage?: string;
  image: string;
  hoverImage: string;
  gallery: string[];
  shortSpec: string;
  summary: string;
  description: string;
  finishes: ProductFinish[];
  options: string[];
  dimensions: {
    width: string;
    depth: string;
    height: string;
    seatHeight?: string;
    weight: string;
    doorwayClearance: string;
  };
  materials: string;
  care: string;
  leadTime: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  count: number;
  description: string;
  image: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "living",
    name: "Living",
    count: 4,
    description:
      "Deep tailored sofas, curved bouclé lounge chairs, and solid-wood side tables built for unhurried evenings.",
    image: "/images/atelier-living.jpg",
  },
  {
    slug: "dining",
    name: "Dining",
    count: 3,
    description:
      "Kiln-dried walnut and white oak tables paired with sculpted bentwood chairs for lingering dinners.",
    image: "/images/cat-dining.jpg",
  },
  {
    slug: "bedroom",
    name: "Bedroom",
    count: 3,
    description:
      "Low-profile upholstered frames, rounded oak nightstands, and tactile poufs for the quietest room in the house.",
    image: "/images/atelier-bedroom.jpg",
  },
  {
    slug: "lighting",
    name: "Lighting",
    count: 3,
    description:
      "Matte spun-steel domes and hand-blown glass globes calibrated to cast warm, glare-free pools of evening light.",
    image: "/images/cat-lighting.jpg",
  },
  {
    slug: "storage",
    name: "Storage",
    count: 3,
    description:
      "Fluted white oak credenzas, woven cane cabinets, and open timber shelving that keep daily clutter out of sight.",
    image: "/images/cat-storage.jpg",
  },
  {
    slug: "decor",
    name: "Decor",
    count: 4,
    description:
      "Wheel-thrown matte ceramics, lathe-turned birch bowls, brushed brass plant stands, and archival studio prints.",
    image: "/images/cat-decor.jpg",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "soren-three-seat-sofa",
    name: "Soren Three-Seat Sofa",
    category: "living",
    categoryLabel: "Living",
    price: 1940,
    compareAtPrice: 2340,
    badge: "Bestseller",
    bestseller: true,
    image: "/images/prod-sofa.jpg",
    hoverImage: "/images/shop-look-room.jpg",
    gallery: [
      "/images/prod-sofa.jpg",
      "/images/shop-look-room.jpg",
      "/images/atelier-living.jpg",
      "/images/journal-fabrics.jpg",
    ],
    shortSpec: "Textured linen weave, white oak legs",
    summary:
      "A generous three-seat silhouette with crisp track arms, high-resilience pocket-coil cushions, and tapered solid white oak legs.",
    description:
      "Designed in our Minneapolis studio to balance deep lounging comfort with tailored posture. The Soren pairs a kiln-dried solid hardwood frame and Pirelli webbing suspension with removable heavy-weave linen-wool covers that resist pilling and relax gracefully over years of daily use.",
    finishes: [
      { name: "Pebble Grey", hex: "#BDBAB4" },
      { name: "Warm Oat", hex: "#E4DDD1" },
      { name: "Charcoal Wool", hex: "#433E3A" },
    ],
    options: ["84 in", "96 in"],
    dimensions: {
      width: '84" / 96"',
      depth: '36.5"',
      height: '32"',
      seatHeight: '17.5"',
      weight: "148 lbs",
      doorwayClearance: '30" minimum with legs detached',
    },
    materials:
      "FSC-certified kiln-dried white oak legs and internal hardwood frame; 540 gsm Belgian linen-wool blend (70,000 Martindale rubs); feather-wrapped high-density foam core.",
    care: "Vacuum weekly with a soft upholstery brush. Blot spills immediately with a clean damp white cloth; zip-off cushion casings are dry-clean friendly.",
    leadTime: "In stock — ships within 5–7 business days",
  },
  {
    slug: "linnea-lounge-chair",
    name: "Linnea Bouclé Lounge Chair",
    category: "living",
    categoryLabel: "Living",
    price: 720,
    badge: "New",
    bestseller: true,
    image: "/images/hero-chair.jpg",
    hoverImage: "/images/about-room.jpg",
    gallery: [
      "/images/hero-chair.jpg",
      "/images/about-room.jpg",
      "/images/shop-look-room.jpg",
      "/images/promo-nook.jpg",
    ],
    shortSpec: "Ivory bouclé, powder-coated steel",
    summary:
      "An enveloping curved barrel silhouette upholstered in tactile ivory bouclé, lifted on slender matte-black angled legs.",
    description:
      "The Linnea brings sculptural softness to reading corners and living rooms alike without overwhelming smaller footprints. Its continuous bent-ply shell cradles the shoulders, while a plush removable seat cushion maintains crisp geometry year after year.",
    finishes: [
      { name: "Ivory Bouclé", hex: "#EBE5DA" },
      { name: "Warm Sand", hex: "#D6CBB8" },
      { name: "Espresso Felt", hex: "#3D352E" },
    ],
    options: ["Standard", "Wide"],
    dimensions: {
      width: '31.5"',
      depth: '30.5"',
      height: '30"',
      seatHeight: '17"',
      weight: "42 lbs",
      doorwayClearance: '26" minimum',
    },
    materials:
      "Curved birch plywood shell wrapped in multi-density polyurethane foam; heavy looped wool-cotton bouclé (65,000 rubs); matte powder-coated tubular steel legs.",
    care: "Brush gently with a soft bristle garment brush to lift bouclé loops. Spot-clean with lukewarm water and mild neutral soap.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "kalmar-two-tier-table",
    name: "Kalmar Two-Tier Side Table",
    category: "living",
    categoryLabel: "Living",
    price: 265,
    compareAtPrice: 315,
    badge: "Sale",
    bestseller: true,
    image: "/images/prod-side-table.jpg",
    hoverImage: "/images/atelier-living.jpg",
    gallery: [
      "/images/prod-side-table.jpg",
      "/images/atelier-living.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Solid white oak, matte oil finish",
    summary:
      "A crisp round two-tier side table in solid North American white oak with a lower reading shelf and softly splayed legs.",
    description:
      "Milled from continuous solid white oak staves and joined with recessed mortises, the Kalmar keeps morning coffee within reach on top while tucking books and magazines neatly onto its recessed lower shelf.",
    finishes: [
      { name: "Natural White Oak", hex: "#C7A782" },
      { name: "Smoked Walnut", hex: "#6B4E39" },
    ],
    options: ["18 in", "22 in"],
    dimensions: {
      width: '18" / 22" dia',
      depth: '18" / 22" dia',
      height: '21.5"',
      weight: "19 lbs",
      doorwayClearance: '20" minimum',
    },
    materials:
      "100% FSC-certified solid North American white oak or black walnut finished in zero-VOC plant-based hardwax oil.",
    care: "Wipe with a lightly dampened cotton cloth along the grain and dry immediately. Refresh annually with clear maintenance oil.",
    leadTime: "In stock — ships within 2–4 business days",
  },
  {
    slug: "alva-carved-side-table",
    name: "Alva Carved Stone Side Table",
    category: "living",
    categoryLabel: "Living",
    price: 560,
    badge: "Limited",
    bestseller: true,
    image: "/images/prod-stone-table.jpg",
    hoverImage: "/images/shop-look-room.jpg",
    gallery: [
      "/images/prod-stone-table.jpg",
      "/images/shop-look-room.jpg",
      "/images/atelier-living.jpg",
    ],
    shortSpec: "Honed travertine & white marble",
    summary:
      "An organic hand-carved limestone plinth pierced with sculptural cutouts and topped with a honed vein-cut marble disc.",
    description:
      "Each Alva side table is carved individually from porous cream travertine and paired with a lightly chamfered honed marble tabletop, bringing quiet architectural mass alongside upholstered seating.",
    finishes: [
      { name: "Travertine & Marble", hex: "#E6DFD3" },
      { name: "Chalk Limestone", hex: "#F0ECE4" },
    ],
    options: ["16 in"],
    dimensions: {
      width: '16.5" dia',
      depth: '16.5" dia',
      height: '19.5"',
      weight: "58 lbs",
      doorwayClearance: '20" minimum',
    },
    materials:
      "Hand-carved solid travertine base sealed with breathable matte stone sealer; honed natural marble top with recessed protective cork pads.",
    care: "Use coasters beneath acidic drinks and hot ceramics. Dust with a dry microfiber cloth and wipe with pH-neutral stone cleaner.",
    leadTime: "Small batch — ships within 5–7 business days",
  },
  {
    slug: "linden-round-dining-table",
    name: "Linden Fluted Dining Table",
    category: "dining",
    categoryLabel: "Dining",
    price: 1490,
    badge: "Bestseller",
    bestseller: true,
    image: "/images/prod-dining-table.jpg",
    hoverImage: "/images/offer-dining.jpg",
    gallery: [
      "/images/prod-dining-table.jpg",
      "/images/offer-dining.jpg",
      "/images/pick-chair.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Solid oiled walnut, fluted column",
    summary:
      "A round architectural dining table anchored by a solid vertically fluted drum pedestal that leaves generous legroom for every chair.",
    description:
      "Round tables invite easier conversation. Crafted from 32-millimeter solid timber planks atop a weighted fluted cylinder column, the Linden anchors dining spaces cleanly without awkward corner legs getting in the way.",
    finishes: [
      { name: "Oiled Walnut", hex: "#76533A" },
      { name: "Natural White Oak", hex: "#C8A983" },
    ],
    options: ["48 in (4-seat)", "60 in (6-seat)"],
    dimensions: {
      width: '48" / 60" dia',
      depth: '48" / 60" dia',
      height: '30"',
      weight: "136 lbs",
      doorwayClearance: '32" minimum (ships in 2 cartons)',
    },
    materials:
      "Solid American black walnut or white oak tabletop with chamfered underside profile; individually milled solid timber flutes around weighted core.",
    care: "Wipe with lukewarm damp cotton cloth after meals. Use trivets under hot dishes and oil once a year.",
    leadTime: "In stock — white-glove delivery included",
  },
  {
    slug: "freja-dining-chair",
    name: "Freja Bentwood Dining Chair",
    category: "dining",
    categoryLabel: "Dining",
    price: 340,
    compareAtPrice: 390,
    badge: "Sale",
    freshPick: true,
    freshPickTall: false,
    image: "/images/pick-chair.jpg",
    hoverImage: "/images/offer-dining.jpg",
    gallery: [
      "/images/pick-chair.jpg",
      "/images/offer-dining.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Ebonized solid ash, wool seat",
    summary:
      "A sculptural architectural dining chair in matte ebonized ash with an angled wraparound backrest and tailored cushioned seat.",
    description:
      "Lightweight enough to pull effortlessly around the table yet braced with traditional wedged joinery, the Freja wraps cleanly around the lower back for hours of unhurried dinner conversation.",
    finishes: [
      { name: "Ebonized Ash", hex: "#23201E" },
      { name: "Natural White Oak", hex: "#C7A782" },
    ],
    options: ["Single", "Set of 2"],
    dimensions: {
      width: '21"',
      depth: '20.5"',
      height: '30.5"',
      seatHeight: '18"',
      weight: "14 lbs",
      doorwayClearance: '24" minimum',
    },
    materials:
      "Solid steam-bent ash frame with low-sheen open-grain stain; subtle padded seat upholstered in charcoal wool-blend weave.",
    care: "Dust with a soft dry cloth. Spot-clean seat upholstery with a damp cloth.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "torp-sculpted-stool",
    name: "Torp Sculpted Counter Stool",
    category: "dining",
    categoryLabel: "Dining",
    price: 410,
    badge: "New",
    bestseller: true,
    image: "/images/prod-stool.jpg",
    hoverImage: "/images/offer-dining.jpg",
    gallery: [
      "/images/prod-stool.jpg",
      "/images/offer-dining.jpg",
      "/images/pick-chair.jpg",
    ],
    shortSpec: "Charred solid ash, organic arch",
    summary:
      "A carved monolithic counter and bar stool shaped from solid charred ash with an ergonomic saddle seat and continuous arched legs.",
    description:
      "Inspired by hand-carved Nordic workshop stools, the Torp softens kitchen islands with fluid curves and subtle open-pore charcoal grain that wears gracefully underfoot.",
    finishes: [
      { name: "Charred Ash", hex: "#1F1D1B" },
      { name: "Natural Beech", hex: "#D2B794" },
    ],
    options: ["26 in Counter", "30 in Bar"],
    dimensions: {
      width: '17.5"',
      depth: '15.5"',
      height: '26" / 30"',
      seatHeight: '26" / 30"',
      weight: "18 lbs",
      doorwayClearance: '20" minimum',
    },
    materials:
      "CNC-rough-shaped and hand-sanded solid ash timber finished in deep charcoal matte stain and matte hardwax protective oil.",
    care: "Wipe with a lightly damp cloth and buff dry. Felt floor glides included.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "verona-linen-bed",
    name: "Verona Upholstered Platform Bed",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 1740,
    compareAtPrice: 2050,
    badge: "Bestseller",
    bestseller: true,
    image: "/images/prod-bed.jpg",
    hoverImage: "/images/atelier-bedroom.jpg",
    gallery: [
      "/images/prod-bed.jpg",
      "/images/atelier-bedroom.jpg",
      "/images/about-room.jpg",
      "/images/pick-nightstand.jpg",
    ],
    shortSpec: "Heavy flax linen, silent oak slats",
    summary:
      "A serene low-profile platform bed upholstered head-to-foot in breathable Belgian flax linen with a softly padded headboard.",
    description:
      "Designed for reading before sleep without needing a stack of extra pillows. The Verona pairs a gently pitched upholstered headboard with whisper-quiet recessed solid oak slats — no box spring required.",
    finishes: [
      { name: "Warm Flax Linen", hex: "#DCD3C4" },
      { name: "Stone Twill", hex: "#B9B4AC" },
      { name: "Ivory Bouclé", hex: "#EBE5DA" },
    ],
    options: ["Queen", "King"],
    dimensions: {
      width: '66" / 82"',
      depth: '86.5"',
      height: '38.5"',
      weight: "162 lbs",
      doorwayClearance: '26" minimum (ships flat-packed)',
    },
    materials:
      "Kiln-dried solid hardwood rails wrapped in foam and 540 gsm Belgian flax linen; silent felt-lined white oak slat roll.",
    care: "Vacuum periodically with soft brush attachment. Spot-clean linen gently using cold water and mild castile soap.",
    leadTime: "In stock — white-glove delivery included",
  },
  {
    slug: "birke-oak-nightstand",
    name: "Birke Rounded Oak Nightstand",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 440,
    freshPick: true,
    freshPickTall: true,
    image: "/images/pick-nightstand.jpg",
    hoverImage: "/images/atelier-bedroom.jpg",
    gallery: [
      "/images/pick-nightstand.jpg",
      "/images/atelier-bedroom.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Solid white oak, soft-close drawers",
    summary:
      "A gently radiused three-drawer bedside cabinet milled in solid white oak with turned wood knobs and whisper-quiet undermount glides.",
    description:
      "Softened outer corners make the Birke easy to navigate in dim bedrooms while three full-extension dovetail drawers swallow books, chargers, and bedside essentials cleanly.",
    finishes: [
      { name: "Natural White Oak", hex: "#C8A983" },
      { name: "Oiled Walnut", hex: "#76533A" },
    ],
    options: ["22 in"],
    dimensions: {
      width: '22"',
      depth: '17"',
      height: '23.5"',
      weight: "52 lbs",
      doorwayClearance: '22" minimum',
    },
    materials:
      "Solid white oak casework with continuous mitered radius corners, English dovetail drawer boxes, and soft-close steel runners.",
    care: "Wipe with a lightly dampened cotton cloth and dry promptly.",
    leadTime: "In stock — ships within 4–6 business days",
  },
  {
    slug: "milo-boucle-pouf",
    name: "Milo Bouclé Ottoman Pouf",
    category: "bedroom",
    categoryLabel: "Bedroom",
    price: 225,
    freshPick: true,
    freshPickTall: false,
    image: "/images/pick-pouf.jpg",
    hoverImage: "/images/about-room.jpg",
    gallery: [
      "/images/pick-pouf.jpg",
      "/images/about-room.jpg",
      "/images/atelier-bedroom.jpg",
    ],
    shortSpec: "Cream bouclé, crossed walnut base",
    summary:
      "A round cushioned cream bouclé ottoman resting on an architectural interlocked solid walnut cross base.",
    description:
      "Light enough to drift from the foot of the bed to beside a lounge chair, the Milo serves effortlessly as a footrest, extra seat, or casual tray perch.",
    finishes: [
      { name: "Cream Bouclé / Walnut", hex: "#EAE4D8" },
      { name: "Warm Oat / Oak", hex: "#D6CBB8" },
    ],
    options: ["20 in"],
    dimensions: {
      width: '20" dia',
      depth: '20" dia',
      height: '16.5"',
      seatHeight: '16.5"',
      weight: "16 lbs",
      doorwayClearance: '22" minimum',
    },
    materials:
      "High-resilience layered foam cushion in wool-cotton looped bouclé; solid half-lap joined walnut or white oak base.",
    care: "Brush bouclé lightly with a dry upholstery brush; wipe wood legs with a dry microfiber cloth.",
    leadTime: "In stock — ships within 2–4 business days",
  },
  {
    slug: "sola-dome-pendant",
    name: "Sola Matte Dome Pendant",
    category: "lighting",
    categoryLabel: "Lighting",
    price: 195,
    freshPick: true,
    freshPickTall: true,
    freshPickImage: "/images/cat-dining.jpg",
    image: "/images/prod-pendant.jpg",
    hoverImage: "/images/shop-look-room.jpg",
    gallery: [
      "/images/prod-pendant.jpg",
      "/images/hero-pendants.jpg",
      "/images/shop-look-room.jpg",
    ],
    shortSpec: "Spun steel, brushed brass interior",
    summary:
      "A clean hemispherical spun-steel pendant finished in matte obsidian on the outside and warm brushed brass inside.",
    description:
      "Engineered to cast an intimate, glare-free pool of golden light over dining tables, islands, or reading chairs. Includes a 72-inch fabric-wrapped cord and matching matte canopy.",
    finishes: [
      { name: "Matte Obsidian / Brass", hex: "#201E1D" },
      { name: "Warm Chalk / Brass", hex: "#EDE9E1" },
    ],
    options: ["14 in", "18 in"],
    dimensions: {
      width: '14" / 18" dia',
      depth: '14" / 18" dia',
      height: '9.5" shade',
      weight: "7.5 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "Heavy-gauge spun steel shade with matte powder coat exterior and warm brushed brass interior reflector; UL-listed E26 dimmer-compatible socket.",
    care: "Switch off power and dust with a soft dry microfiber cloth.",
    leadTime: "In stock — ships within 2–3 business days",
  },
  {
    slug: "vesper-glass-chandelier",
    name: "Vesper Brass Globe Chandelier",
    category: "lighting",
    categoryLabel: "Lighting",
    price: 660,
    badge: "New",
    bestseller: true,
    image: "/images/prod-chandelier.jpg",
    hoverImage: "/images/cat-lighting.jpg",
    gallery: [
      "/images/prod-chandelier.jpg",
      "/images/cat-lighting.jpg",
      "/images/offer-dining.jpg",
    ],
    shortSpec: "Aged solid brass, clear glass globes",
    summary:
      "A sculptural branching chandelier in satin aged brass with six mouth-blown clear glass globes that diffuse soft ambient light.",
    description:
      "Balanced like a quiet architectural mobile overhead, the Vesper anchors dining rooms and tall foyers with unlacquered brass stems that deepen naturally over time.",
    finishes: [
      { name: "Aged Brass / Clear", hex: "#B5975E" },
      { name: "Bronzed Brass / Milk", hex: "#594A39" },
    ],
    options: ["6-Globe", "8-Globe"],
    dimensions: {
      width: '34" span',
      depth: '34" span',
      height: '22"–46" adjustable',
      weight: "14 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "Solid machined brass downrods and joints; mouth-blown borosilicate glass globes; compatible with warm 2700K LED dimmer bulbs (included).",
    care: "Wipe glass globes with a lint-free glass cloth; dust brass gently without harsh polishes.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "kora-pendant-trio",
    name: "Kora Dome Pendant Trio",
    category: "lighting",
    categoryLabel: "Lighting",
    price: 315,
    freshPick: true,
    freshPickTall: false,
    freshPickImage: "/images/cat-lighting.jpg",
    image: "/images/hero-pendants.jpg",
    hoverImage: "/images/cat-lighting.jpg",
    gallery: [
      "/images/hero-pendants.jpg",
      "/images/prod-pendant.jpg",
      "/images/cat-lighting.jpg",
    ],
    shortSpec: "Three staggered spun-steel domes",
    summary:
      "A coordinated cluster of three matte-black brass-lined pendant domes suspended from a single minimalist ceiling canopy.",
    description:
      "Pre-wired for effortless single-junction installation, the Kora trio lets you adjust each drop height individually to sculpt warmth over stairwell landings, breakfast nooks, or bedside corners.",
    finishes: [
      { name: "Matte Black / Brass", hex: "#201E1D" },
      { name: "Antique Brass", hex: "#A88B53" },
    ],
    options: ["3-Light Cluster"],
    dimensions: {
      width: '22" cluster',
      depth: '22" cluster',
      height: 'Up to 84" drop',
      weight: "13 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "Three spun matte-black shades with brushed brass lining, fabric-braided cords, and matte ceiling canopy.",
    care: "Dust with a soft dry cloth with power switched off.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "oslo-fluted-sideboard",
    name: "Oslo Fluted Oak Sideboard",
    category: "storage",
    categoryLabel: "Storage",
    price: 1580,
    badge: "Bestseller",
    freshPick: true,
    freshPickTall: true,
    image: "/images/cat-storage.jpg",
    hoverImage: "/images/atelier-living.jpg",
    gallery: [
      "/images/cat-storage.jpg",
      "/images/atelier-living.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Solid white oak, slatted sliding doors",
    summary:
      "A low architectural credenza fronted with continuous vertical oak slats, recessed plank legs, and adjustable interior shelves.",
    description:
      "Designed for dining rooms and media spaces alike, the Oslo hides tableware, audio gear, and cables behind rhythmic solid-wood tambour slats with integrated rear ventilation ports.",
    finishes: [
      { name: "Natural White Oak", hex: "#C8A983" },
      { name: "Oiled Walnut", hex: "#76533A" },
    ],
    options: ["64 in", "78 in"],
    dimensions: {
      width: '64" / 78"',
      depth: '18.5"',
      height: '30"',
      weight: "142 lbs",
      doorwayClearance: '24" minimum',
    },
    materials:
      "FSC-certified solid white oak slats, frame, and recessed base; soft-close concealed European hinges and solid brass shelf pins.",
    care: "Wipe along the wood grain with a barely damp cotton cloth; avoid abrasive sprays.",
    leadTime: "In stock — white-glove delivery included",
  },
  {
    slug: "viken-cane-cabinet",
    name: "Viken Arched Cane Cabinet",
    category: "storage",
    categoryLabel: "Storage",
    price: 1220,
    freshPick: true,
    freshPickTall: false,
    image: "/images/prod-cane-cabinet.jpg",
    hoverImage: "/images/cat-storage.jpg",
    gallery: [
      "/images/prod-cane-cabinet.jpg",
      "/images/cat-storage.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "White oak & hand-woven rattan cane",
    summary:
      "A tall softly arched solid white oak cabinet with breathable woven natural cane doors and four deep interior shelves.",
    description:
      "The Viken balances visual airiness with generous storage capacity. Hand-woven octagonal rattan webbing filters daylight softly while housing linens, stoneware, or books cleanly.",
    finishes: [
      { name: "Natural Oak & Cane", hex: "#CEB38D" },
      { name: "Black Ash & Cane", hex: "#2A2624" },
    ],
    options: ["38 in"],
    dimensions: {
      width: '38"',
      depth: '16.5"',
      height: '68"',
      weight: "118 lbs",
      doorwayClearance: '22" minimum',
    },
    materials:
      "Solid white oak frame, natural Indonesian rattan cane webbing, brushed brass pulls, and included anti-tip wall anchor.",
    care: "Vacuum cane doors gently with a soft brush attachment; wipe oak frame with a dry cloth.",
    leadTime: "In stock — white-glove delivery included",
  },
  {
    slug: "stille-ladder-shelf",
    name: "Stille Leaning Ladder Shelf",
    category: "storage",
    categoryLabel: "Storage",
    price: 360,
    freshPick: true,
    freshPickTall: true,
    image: "/images/cat-decor.jpg",
    hoverImage: "/images/cat-storage.jpg",
    gallery: [
      "/images/cat-decor.jpg",
      "/images/cat-storage.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Solid white oak wall-leaning shelves",
    summary:
      "An airy five-tier solid white oak open bookshelf that anchors cleanly to the wall to display books, pottery, and plants.",
    description:
      "Graduated shelf depths from top to bottom keep compact walls feeling open and balanced while securely supporting heavy art monographs and stoneware vessels.",
    finishes: [
      { name: "Natural White Oak", hex: "#C8A983" },
      { name: "Oiled Walnut", hex: "#76533A" },
    ],
    options: ["30 in"],
    dimensions: {
      width: '30"',
      depth: '15"',
      height: '72"',
      weight: "38 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "100% solid kiln-dried white oak rails and beveled shelves with concealed brass wall-mounting bracket.",
    care: "Dust with a dry microfiber cloth.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "tierra-ribbed-vases",
    name: "Tierra Ribbed Ceramic Vase Set",
    category: "decor",
    categoryLabel: "Decor",
    price: 135,
    image: "/images/prod-vases.jpg",
    hoverImage: "/images/shop-look-room.jpg",
    gallery: [
      "/images/prod-vases.jpg",
      "/images/shop-look-room.jpg",
      "/images/cat-decor.jpg",
    ],
    shortSpec: "Wheel-thrown matte stoneware, set of 3",
    summary:
      "A harmonious trio of hand-fluted stoneware vessels in muted sage, warm sand, and soft terracotta clay, glazed watertight inside.",
    description:
      "Thrown in small runs by Midwest ceramicists, each Tierra vase reveals subtle tactile ridges outside and a clear waterproof glaze within for fresh branches or dried stems.",
    finishes: [
      { name: "Sage / Sand / Clay", hex: "#9AA18F" },
      { name: "All Warm Chalk", hex: "#EAE5DC" },
    ],
    options: ["Set of 3"],
    dimensions: {
      width: '4"–5.5" dia',
      depth: '4"–5.5" dia',
      height: '6" / 8.5" / 10.5"',
      weight: "6.5 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "High-fired speckled stoneware clay with raw unglazed exterior slip and clear interior glaze.",
    care: "Hand wash gently in warm water with mild soap.",
    leadTime: "In stock — ships within 2–3 business days",
  },
  {
    slug: "bjork-turned-bowls",
    name: "Björk Turned Birch Bowls",
    category: "decor",
    categoryLabel: "Decor",
    price: 74,
    freshPick: true,
    freshPickTall: false,
    image: "/images/cat-decor.jpg",
    hoverImage: "/images/journal-wood.jpg",
    gallery: [
      "/images/cat-decor.jpg",
      "/images/journal-wood.jpg",
    ],
    shortSpec: "Lathe-turned solid birch, nested trio",
    summary:
      "Three nesting solid birch bowls lathe-turned from single blocks of timber and rubbed with food-safe beeswax oil.",
    description:
      "Equally suited to serving fruit at the dining table or gathering keys on an entry sideboard, every Björk trio celebrates smooth continuous end-grain warmth.",
    finishes: [
      { name: "Natural Birch", hex: "#DFC8A6" },
      { name: "Smoked Ash", hex: "#6B5B4E" },
    ],
    options: ["Nested Set of 3"],
    dimensions: {
      width: '6" / 8" / 10" dia',
      depth: '6" / 8" / 10" dia',
      height: '3"–4.5"',
      weight: "3.2 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "Solid northern birch hand-turned and finished in raw linseed oil and beeswax.",
    care: "Wipe with a damp cloth; never soak or place in dishwasher.",
    leadTime: "In stock — ships within 2–3 business days",
  },
  {
    slug: "atelier-ochre-print",
    name: "Atelier Ochre Framed Print",
    category: "decor",
    categoryLabel: "Decor",
    price: 210,
    freshPick: true,
    freshPickTall: true,
    image: "/images/prod-decor-print.jpg",
    hoverImage: "/images/shop-look-room.jpg",
    gallery: [
      "/images/prod-decor-print.jpg",
      "/images/shop-look-room.jpg",
    ],
    shortSpec: "Archival cotton rag, solid oak frame",
    summary:
      "A calm geometric study in burnt sienna, ochre, and sand printed on 310 gsm cotton rag paper and framed in solid white oak.",
    description:
      "Printed in archival pigment inks with wide gallery matting beneath anti-glare acrylic glazing, ready to hang horizontally or vertically.",
    finishes: [
      { name: "Solid White Oak", hex: "#C8A983" },
      { name: "Oiled Walnut", hex: "#76533A" },
    ],
    options: ["20 × 28 in", "24 × 36 in"],
    dimensions: {
      width: '20" / 24"',
      depth: '1.25"',
      height: '28" / 36"',
      weight: "9 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "310 gsm archival cotton rag paper, FSC solid oak gallery molding, UV-filtering matte acrylic.",
    care: "Dust with a dry microfiber cloth.",
    leadTime: "In stock — ships within 3–5 business days",
  },
  {
    slug: "brass-pillar-stand",
    name: "Noren Brushed Brass Plant Stand",
    category: "decor",
    categoryLabel: "Decor",
    price: 165,
    image: "/images/cat-lighting.jpg",
    hoverImage: "/images/prod-decor-print.jpg",
    gallery: [
      "/images/cat-lighting.jpg",
      "/images/prod-decor-print.jpg",
    ],
    shortSpec: "Brushed solid brass, removable vessel",
    summary:
      "A slender architectural plant stand in brushed brass that lifts indoor greenery cleanly toward natural window light.",
    description:
      "Built with brazed brass rod legs and a spun removable watertight cylinder vessel, the stand pairs effortlessly beside lounge chairs and timber sideboards.",
    finishes: [
      { name: "Brushed Brass", hex: "#B5975E" },
      { name: "Matte Black", hex: "#201E1D" },
    ],
    options: ["24 in Tall"],
    dimensions: {
      width: '11" dia',
      depth: '11" dia',
      height: '24"',
      weight: "8 lbs",
      doorwayClearance: "Standard parcel delivery",
    },
    materials:
      "Brazed brushed brass frame with protective felt footpads and powder-coated steel inner planter pot.",
    care: "Wipe gently with a soft dry cloth.",
    leadTime: "In stock — ships within 2–4 business days",
  },
];

export interface LookHotspot {
  id: string;
  productSlug: string;
  xPercent: number;
  yPercent: number;
  cardPlacement: "right" | "left" | "below";
}

export const SHOP_THE_LOOK_HOTSPOTS: LookHotspot[] = [
  {
    id: "hs-pendant",
    productSlug: "sola-dome-pendant",
    xPercent: 22.7,
    yPercent: 30,
    cardPlacement: "right",
  },
  {
    id: "hs-print",
    productSlug: "atelier-ochre-print",
    xPercent: 40.5,
    yPercent: 36,
    cardPlacement: "right",
  },
  {
    id: "hs-sofa",
    productSlug: "soren-three-seat-sofa",
    xPercent: 38.5,
    yPercent: 71,
    cardPlacement: "right",
  },
  {
    id: "hs-vases",
    productSlug: "tierra-ribbed-vases",
    xPercent: 67.2,
    yPercent: 61,
    cardPlacement: "left",
  },
  {
    id: "hs-table",
    productSlug: "alva-carved-side-table",
    xPercent: 67.2,
    yPercent: 77,
    cardPlacement: "left",
  },
  {
    id: "hs-chair",
    productSlug: "linnea-lounge-chair",
    xPercent: 82.5,
    yPercent: 73,
    cardPlacement: "left",
  },
];

export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(cat: string | null): Product[] {
  if (!cat || cat === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === cat.toLowerCase());
}

export function getBestsellers(): Product[] {
  return PRODUCTS.filter((p) => p.bestseller).slice(0, 8);
}

export function getFreshPicks(): Product[] {
  return PRODUCTS.filter((p) => p.freshPick);
}
