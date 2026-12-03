// CircularSource marketplace data.
//
// Filter vocabularies (categories, certificates, materials, vendors) are taken
// verbatim from the "AMBIO-N Website Redesign" Figma file (Marketplace frames).
//
// PRODUCTS: names, quantities, prices, images and the SKU AM100201 come from
// the Figma designs. The category / certificate / material / vendor tags on
// each product are SAMPLE DATA so the filters can be demonstrated; replace
// them with the real catalogue export.

export type Certificate = {
  slug: string;
  name: string;
  icon: string;
  description: string;
};

export const CERTIFICATES: Certificate[] = [
  { slug: "circular", name: "Circular", icon: "/img/certificates/circular.svg", description: "Material kept in use: reused, re-purposed or designed to re-enter the loop." },
  { slug: "regenerated", name: "Regenerated", icon: "/img/certificates/regenerated.svg", description: "Fibres regenerated from waste streams back into usable material." },
  { slug: "handmade", name: "Handmade", icon: "/img/certificates/handmade.svg", description: "Produced by hand by artisan makers." },
  { slug: "natural-dyes", name: "Natural Dyes", icon: "/img/certificates/natural-dyes.svg", description: "Coloured using plant and mineral dyes." },
  { slug: "organic", name: "Organic", icon: "/img/certificates/organic.svg", description: "Grown without synthetic pesticides or fertilisers." },
  { slug: "plant-based", name: "Plant Based", icon: "/img/certificates/plant-based.svg", description: "Derived from plant sources rather than animal or fossil inputs." },
  { slug: "saved-from-landfill", name: "Saved from landfill", icon: "/img/certificates/saved-from-landfill.svg", description: "Excess, deadstock or waste material diverted from landfill." },
];

export const CATEGORIES = [
  "100% Pure",
  "Biofabricated",
  "Biomass Fibre Innovations",
  "Certified Materials from Nature",
  "Excess Materials",
  "Organic",
  "Packaging & Paper",
  "Recycled",
  "Regenerated Synthetic Waste",
];

export const MATERIALS = [
  "Cashmere", "Cotton", "Hemp", "Leather", "Linen", "Mixed Textiles", "Satin", "Selvedge", "Silk", "Wool", "Yarn",
  "African Cotton", "Agricultural Waste", "Algae", "Alpaca", "Apparel Packaging", "Apple Fiber", "Bags", "Bamboo",
  "Banana", "Bark", "Bio Designed Fabric", "Bio Peace Silk", "Bio Silk", "Biocane", "Cactus", "Cashmere & Wool Blend",
  "Castor", "Chiffon", "Coconut", "Collagen", "Condensed Waste", "Corn", "Cotton Yarn", "Crab Shell", "Crepe De Chine",
  "Crepe Georgette", "Crepe Stretch", "Crinkle Cotton", "Crinkle Georgette", "Cropping Waste", "Cups & Straws",
  "Cutlery", "Cutting", "Cutting Jhute", "Deli & Portion Pots", "Elastane", "Emana Microfiber", "Eucalyptus Fiber",
  "Fish", "Flax", "Georgette", "Grey Fabric", "Ingeo", "Intake Fabric", "Jersey", "Jute", "Kapok", "Kelp", "Lyocell",
  "Lyocell Silk", "Mango Leather", "Mesh", "Microbial Cellulose", "Milk", "Miscellaneous", "Mohair", "Muslin",
  "Mycelium", "Natural Pac & Fastpac", "Nettle", "Netweave", "Oko Pouches", "Organza", "Oyster", "Paper", "Paperboard",
  "Peace Silk", "Piece Ends", "Pineapple", "Plastic Waste Fiber", "Ramie", "Rhubarb Leather", "Sandwich & Salad Boxes",
  "Seacell", "Seaweed", "Slitting Waste", "Soy", "Spider Silk", "Tableware", "Takeaway Containers", "Textile Waste Fiber",
  "Twill", "Worsted",
];

export const VENDORS = [
  "Spintex", "Auko-Tex Group", "Bananatex®", "Maker Producer", "Veshin Factory", "CBF Tekstil", "Circular Systems",
  "Cocoon", "Deepmello", "Ecological Textiles", "ICTYOS", "John Spencer Textiles", "Kiddy Tex", "Kipas Textiles",
  "Manteco", "Organic Cotton Colours", "Olivenlender", "Recover", "Recyc Leather", "Weavabel", "Eco Cleo",
  "Foxpak Flexibles", "Ventile", "Anuprerna", "BioPak", "Deepak Handicrafts", "Evirocor", "Fashion&Net", "WomenWeave",
  "Mehera Shaw", "Toray Textiles Europe", "BecauseWeCare", "Notpla", "LACTIPS", "Lys Packaging", "Folklor suites",
  "Desserto", "Sonica Sarna Design", "Flocus", "ProTonlé", "Photoganic", "Beyond Leather", "Usha Yarns", "Anthyia",
  "Picasso Artifacts India", "Ian Mankin", "Vegan Textile", "Infinitdenim", "ARRAS", "iinouiio", "Pleated Portraits",
  "Suvetah", "Naresh Siju", "AMBIO-N (CircularSource)", "KG Fabriks", "Pigeon Wishes",
];

export type Product = {
  id: string;
  sku: string;
  name: string;
  /** Photo path; empty for generated sample products (rendered as a swatch). */
  img: string;
  /** Available quantity in kg. */
  qtyKg: number;
  /** Price per kg in GBP; null = "Enquire Within". */
  pricePerKg: number | null;
  minOrderKg: number;
  description: string;
  category: string;
  materials: string[];
  certificates: string[]; // certificate slugs
  vendor: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "recycled-hosiery-yarns",
    sku: "AM100200",
    name: "Recycled Hosiery Yarns 24s Ne (60/40 Cotton Polyester)",
    img: "/img/products/hosiery-yarns.jpg",
    qtyKg: 10000,
    pricePerKg: 1.85,
    minOrderKg: 100,
    description: "Recycled hosiery yarn, 24s Ne count, in a 60/40 cotton–polyester blend. Spun from post-industrial waste; available in a range of colours.",
    category: "Recycled",
    materials: ["Yarn", "Cotton Yarn", "Mixed Textiles"],
    certificates: ["circular", "regenerated", "saved-from-landfill"],
    vendor: "Spintex",
  },
  {
    id: "slitting-waste",
    sku: "AM100201",
    name: "Slitting Waste",
    img: "/img/products/slitting-waste.jpg",
    qtyKg: 999,
    pricePerKg: null,
    minOrderKg: 200,
    description: "Selvedge slitting waste from woven fabric production. Ideal for stuffing, felting, rug making and fibre recovery.",
    category: "Excess Materials",
    materials: ["Slitting Waste", "Selvedge", "Wool"],
    certificates: ["circular", "natural-dyes", "plant-based", "saved-from-landfill"],
    vendor: "John Spencer Textiles",
  },
  {
    id: "organic-cotton-yarn-spools",
    sku: "AM100202",
    name: "Organic cotton yarn spools (available in kilos)",
    img: "/img/products/organic-cotton-spools.jpg",
    qtyKg: 999,
    pricePerKg: 3.95,
    minOrderKg: 50,
    description: "End-of-run organic cotton yarn on spools, sold by the kilo.",
    category: "Organic",
    materials: ["Cotton", "Yarn", "Cotton Yarn"],
    certificates: ["organic", "plant-based", "saved-from-landfill"],
    vendor: "Organic Cotton Colours",
  },
  {
    id: "piece-ends",
    sku: "AM100203",
    name: "Piece ends",
    img: "/img/products/piece-ends.jpg",
    qtyKg: 999,
    pricePerKg: 3.95,
    minOrderKg: 50,
    description: "Mixed fabric piece ends from cutting rooms — perfect for small-batch production, sampling and patchwork.",
    category: "Excess Materials",
    materials: ["Piece Ends", "Mixed Textiles"],
    certificates: ["circular", "saved-from-landfill"],
    vendor: "AMBIO-N (CircularSource)",
  },
  {
    id: "excess-yarn",
    sku: "AM100204",
    name: "Yarn - Excess yarn due to go landfill",
    img: "/img/products/excess-yarn.jpg",
    qtyKg: 5000,
    pricePerKg: 4.8,
    minOrderKg: 100,
    description: "Excess yarn stock that would otherwise go to landfill. Mixed counts and colours available.",
    category: "Excess Materials",
    materials: ["Yarn", "Wool"],
    certificates: ["circular", "saved-from-landfill"],
    vendor: "Usha Yarns",
  },
  {
    id: "excess-wool-selvedge",
    sku: "AM100205",
    name: "Excess wool selvedge",
    img: "/img/products/wool-selvedge.jpg",
    qtyKg: 999,
    pricePerKg: 3.95,
    minOrderKg: 50,
    description: "Wool selvedge offcuts from weaving. Suitable for re-spinning, felting and insulation.",
    category: "Excess Materials",
    materials: ["Wool", "Selvedge"],
    certificates: ["circular", "natural-dyes", "saved-from-landfill"],
    vendor: "Manteco",
  },
  {
    id: "excess-yarn-worsted",
    sku: "AM100206",
    name: "Yarn - Excess yarn due to go landfill - Worsted",
    img: "/img/products/excess-yarn-worsted.jpg",
    qtyKg: 999,
    pricePerKg: 3.95,
    minOrderKg: 50,
    description: "Worsted excess yarn rescued from landfill, on cones.",
    category: "Excess Materials",
    materials: ["Yarn", "Worsted", "Wool"],
    certificates: ["circular", "handmade", "saved-from-landfill"],
    vendor: "Usha Yarns",
  },
  {
    id: "condensed-wool-waste",
    sku: "AM100207",
    name: "Condense wool waste",
    img: "/img/products/condensed-wool-waste.jpg",
    qtyKg: 999,
    pricePerKg: null,
    minOrderKg: 200,
    description: "Condenser wool waste from spinning — a raw material for recycled wool yarns and non-wovens.",
    category: "Regenerated Synthetic Waste",
    materials: ["Condensed Waste", "Wool", "Textile Waste Fiber"],
    certificates: ["regenerated", "saved-from-landfill"],
    vendor: "Recover",
  },
];

export const formatQty = (kg: number) => `${kg.toLocaleString("en-GB")} kg`;
export const formatPrice = (p: number | null) => (p == null ? "Enquire Within" : `£${p.toFixed(2)}/kg`);
export const formatGBP = (n: number) => `£${n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ------------------------------------------------------------------------- */
/* Generated sample catalogue                                                 */
/* ------------------------------------------------------------------------- */
// Deterministic (seeded) so the static export and the browser agree. Every
// category, certificate, material and vendor gets at least one product, so
// each filter option has something to match. Generated products have no
// photo: they render a pattern swatch (see components/market/Thumb.tsx).

export type Kind = "yarn" | "fabric" | "fibre" | "leather" | "pack" | "waste" | "paper";

const KIND: Record<string, Kind> = {};
const kinds: [Kind, string[]][] = [
  ["yarn", ["Yarn", "Cotton Yarn", "Worsted", "Cashmere & Wool Blend", "Mohair", "Alpaca"]],
  ["fabric", ["Satin", "Chiffon", "Crepe De Chine", "Crepe Georgette", "Crepe Stretch", "Crinkle Cotton", "Crinkle Georgette", "Georgette", "Grey Fabric", "Intake Fabric", "Jersey", "Mesh", "Muslin", "Organza", "Twill", "Netweave", "Bio Designed Fabric", "Linen", "Silk", "Peace Silk", "Bio Peace Silk", "Bio Silk", "Lyocell Silk", "Spider Silk", "Cotton", "African Cotton", "Cashmere", "Wool", "Hemp", "Ramie", "Elastane", "Emana Microfiber", "Seacell", "Lyocell", "Ingeo", "Microbial Cellulose"]],
  ["leather", ["Leather", "Mango Leather", "Rhubarb Leather", "Cactus", "Apple Fiber", "Pineapple", "Mycelium", "Collagen", "Fish", "Corn"]],
  ["pack", ["Apparel Packaging", "Bags", "Cups & Straws", "Cutlery", "Deli & Portion Pots", "Natural Pac & Fastpac", "Oko Pouches", "Sandwich & Salad Boxes", "Tableware", "Takeaway Containers", "Biocane"]],
  ["paper", ["Paper", "Paperboard"]],
  ["waste", ["Slitting Waste", "Selvedge", "Piece Ends", "Cutting", "Cutting Jhute", "Condensed Waste", "Mixed Textiles", "Miscellaneous", "Agricultural Waste", "Cropping Waste", "Plastic Waste Fiber", "Textile Waste Fiber", "Oyster", "Crab Shell"]],
];
kinds.forEach(([k, list]) => list.forEach((m) => (KIND[m] = k)));
export const kindOf = (material: string): Kind => KIND[material] ?? "fibre";

const FAMILIES: Record<string, string[]> = {
  "100% Pure": ["Cashmere", "Silk", "Linen", "Wool", "Alpaca", "Mohair", "Hemp", "Ramie", "Flax", "Cotton", "Jute", "Worsted"],
  Biofabricated: ["Mycelium", "Microbial Cellulose", "Spider Silk", "Collagen", "Bio Designed Fabric", "Bio Silk", "Algae", "Kelp"],
  "Biomass Fibre Innovations": ["Pineapple", "Banana", "Apple Fiber", "Cactus", "Mango Leather", "Rhubarb Leather", "Corn", "Coconut", "Castor", "Soy", "Milk", "Crab Shell", "Fish", "Nettle", "Kapok", "Seaweed", "Seacell", "Bamboo", "Eucalyptus Fiber", "Ingeo", "Oyster", "Bark", "Agricultural Waste", "Cropping Waste"],
  "Certified Materials from Nature": ["Linen", "Hemp", "Jute", "Ramie", "Lyocell", "Lyocell Silk", "Peace Silk", "Bio Peace Silk", "Muslin", "Eucalyptus Fiber", "Flax", "Leather"],
  "Excess Materials": ["Piece Ends", "Slitting Waste", "Selvedge", "Cutting", "Cutting Jhute", "Grey Fabric", "Intake Fabric", "Yarn", "Worsted", "Jersey", "Twill", "Chiffon", "Georgette", "Crepe De Chine", "Crepe Georgette", "Crepe Stretch", "Crinkle Georgette", "Organza", "Satin", "Mesh", "Mixed Textiles", "Miscellaneous", "Cashmere & Wool Blend", "Crinkle Cotton", "Leather", "Silk"],
  Organic: ["Cotton", "Cotton Yarn", "African Cotton", "Linen", "Hemp", "Muslin", "Jersey", "Twill", "Crinkle Cotton", "Wool"],
  "Packaging & Paper": ["Paper", "Paperboard", "Bags", "Apparel Packaging", "Cups & Straws", "Cutlery", "Deli & Portion Pots", "Natural Pac & Fastpac", "Oko Pouches", "Sandwich & Salad Boxes", "Tableware", "Takeaway Containers", "Biocane"],
  Recycled: ["Plastic Waste Fiber", "Textile Waste Fiber", "Cotton Yarn", "Yarn", "Emana Microfiber", "Mixed Textiles", "Leather", "Elastane", "Paper"],
  "Regenerated Synthetic Waste": ["Plastic Waste Fiber", "Condensed Waste", "Emana Microfiber", "Netweave", "Mesh", "Elastane", "Textile Waste Fiber"],
};

const BASE_CERTS: Record<string, string[]> = {
  "100% Pure": ["plant-based"],
  Biofabricated: ["regenerated"],
  "Biomass Fibre Innovations": ["plant-based", "circular"],
  "Certified Materials from Nature": ["organic", "plant-based"],
  "Excess Materials": ["saved-from-landfill", "circular"],
  Organic: ["organic"],
  "Packaging & Paper": ["plant-based"],
  Recycled: ["circular", "saved-from-landfill"],
  "Regenerated Synthetic Waste": ["regenerated", "saved-from-landfill"],
};

const PREFIX: Record<string, string[]> = {
  "100% Pure": ["100% Pure", "Pure", "Undyed pure"],
  Biofabricated: ["Biofabricated", "Lab-grown", "Bio-engineered"],
  "Biomass Fibre Innovations": ["Natural", "Bio-based", "By-product"],
  "Certified Materials from Nature": ["Certified", "Traceable", "Responsibly grown"],
  "Excess Materials": ["Deadstock", "Excess", "End-of-roll", "Surplus", "Mill-end"],
  Organic: ["Organic", "GOTS organic", "Undyed organic"],
  "Packaging & Paper": ["Compostable", "Home-compostable", "Plastic-free"],
  Recycled: ["Recycled", "Post-consumer recycled", "Post-industrial recycled"],
  "Regenerated Synthetic Waste": ["Regenerated", "Ocean-plastic regenerated", "Closed-loop"],
};

const SUFFIX: Record<Kind, string[]> = {
  yarn: ["yarn on cones", "yarn, Nm 2/28", "yarn, 24s Ne", "yarn hanks"],
  fabric: ["fabric, 120 gsm", "fabric, 180 gsm", "fabric rolls", "fabric, 150 cm width", "fabric, 240 gsm"],
  fibre: ["fibre", "staple fibre", "fibre bales", "fibre, combed top"],
  leather: ["leather alternative", "sheets, 1.2 mm", "hides", "material, 1.0 mm"],
  pack: ["", "(cases of 500)", "(cases of 1,000)", "range"],
  paper: ["stock, 300 gsm", "stock, 120 gsm", "sheets, A1"],
  waste: ["", "bales", "(sorted by colour)", "(mixed lots)"],
};

const PACK_VENDORS = ["BioPak", "Notpla", "LACTIPS", "Lys Packaging", "Foxpak Flexibles", "Flocus", "Evirocor", "BecauseWeCare"];

const COLOURS = ["Ecru", "Natural", "Indigo", "Charcoal", "Sage", "Rust", "Ochre", "Forest", "Sand", "Blush", "Navy", "Undyed"];

function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateSampleProducts(offset: number): Product[] {
  const r = rng(20211);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  // Fisher–Yates with the seeded generator: identical in Node and every browser
  // (Array.sort with a random comparator is engine-dependent).
  const shuffle = <T,>(a: T[]) => {
    const o = [...a];
    for (let i = o.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [o[i], o[j]] = [o[j], o[i]];
    }
    return o;
  };
  const sample = <T,>(a: T[], n: number) => shuffle(a).slice(0, n);
  const catsFor: Record<string, string[]> = {};
  Object.entries(FAMILIES).forEach(([c, ms]) => ms.forEach((m) => (catsFor[m] ||= []).push(c)));

  // One product per material (guarantees coverage), then extra random ones.
  const seeds: { material: string; category: string }[] = MATERIALS.map((m) => ({ material: m, category: catsFor[m] ? pick(catsFor[m]) : "Excess Materials" }));
  for (let i = 0; i < 70; i++) {
    const category = pick(CATEGORIES);
    seeds.push({ material: pick(FAMILIES[category]), category });
  }
  // Make sure every category appears plenty and the order is mixed.
  const mixed = shuffle(seeds);

  const textileVendors = VENDORS.filter((v) => !PACK_VENDORS.includes(v) && v !== "AMBIO-N (CircularSource)");
  let tv = 0;
  let pv = 0;
  const used = new Set<string>();

  return mixed.map(({ material, category }, i) => {
    const kind = kindOf(material);
    const packaging = category === "Packaging & Paper";
    const vendor = packaging ? PACK_VENDORS[pv++ % PACK_VENDORS.length] : textileVendors[tv++ % textileVendors.length];
    const colour = kind === "pack" || kind === "paper" ? "" : pick(COLOURS) + " ";
    let name = `${pick(PREFIX[category])} ${colour.toLowerCase()}${material.toLowerCase()} ${pick(SUFFIX[kind])}`.replace(/\b(fabric|fiber|fibre) (fabric|fibre)/i, "$1").replace(/\s+/g, " ").trim();
    name = name[0].toUpperCase() + name.slice(1);
    while (used.has(name)) name += " II";
    used.add(name);

    const related = (FAMILIES[category] ?? []).filter((m) => m !== material && kindOf(m) === kind);
    const materials = [material, ...sample(related, Math.floor(r() * 3))];
    const extras = sample(CERTIFICATES.map((c) => c.slug), Math.floor(r() * 3));
    if (kind === "yarn" || kind === "fabric") if (r() < 0.25) extras.push("handmade", "natural-dyes");
    const certificates = [...new Set([...BASE_CERTS[category], ...extras])].filter((c) => c !== "organic" || ["Organic", "Certified Materials from Nature", "100% Pure", "Biomass Fibre Innovations"].includes(category));

    const priceBase = { yarn: 3, fabric: 6, fibre: 2.5, leather: 18, pack: 4, paper: 1.6, waste: 0.9 }[kind];
    const pricePerKg = r() < 0.12 ? null : Math.round(priceBase * (0.5 + r() * 2) * 100) / 100;
    const qtyKg = pick([150, 250, 500, 750, 999, 1200, 2500, 5000, 8000, 10000, 20000]);
    const minOrderKg = Math.min(qtyKg, pick([10, 25, 50, 50, 100, 100, 200, 500]));
    const n = offset + i;

    return {
      id: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}-${n}`,
      sku: `AM${100200 + n}`,
      name,
      img: "",
      qtyKg,
      pricePerKg,
      minOrderKg,
      description: `${name} from ${vendor}. ${category === "Excess Materials" ? "Surplus stock rescued before it reached landfill. " : ""}Listed under ${category}; available from ${minOrderKg} kg, with ${qtyKg.toLocaleString("en-GB")} kg in stock. Sample listing generated for testing the catalogue.`,
      category,
      materials,
      certificates,
      vendor,
    };
  });
}

PRODUCTS.push(...generateSampleProducts(PRODUCTS.length));

// Sample products reuse the real material photos, spread out so the same photo
// never appears within six places of itself in the default order.
{
  const photos = [...new Set(PRODUCTS.map((p) => p.img).filter(Boolean))];
  const r = rng(4242);
  const recent: string[] = PRODUCTS.filter((p) => p.img).slice(-6).map((p) => p.img);
  for (const p of PRODUCTS) {
    if (p.img) continue;
    const options = photos.filter((ph) => !recent.includes(ph));
    p.img = options[Math.floor(r() * options.length)];
    recent.push(p.img);
    if (recent.length > 6) recent.shift();
  }
}
