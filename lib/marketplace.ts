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

export const formatQty = (kg: number) => `${kg.toLocaleString("en-GB")} kilos`;
export const formatPrice = (p: number | null) => (p == null ? "Enquire Within" : `£${p.toFixed(2)}/kilo`);
