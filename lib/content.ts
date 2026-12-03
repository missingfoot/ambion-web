// All site copy lives here so it can be edited without touching layout code.
// Sources: the AMBIO-N Website Redesign Figma file, plus real copy recovered
// from the earlier WordPress site wherever the design still had placeholder text.

/** The CircularSource marketplace (Materials Library). */
export const MARKETPLACE_URL = "/marketplace/";
export const SUPPLIER_DIRECTORY_URL = "/marketplace/suppliers/";

export const CONTACT = {
  phone: "020 8064 0327",
  phoneHref: "tel:+442080640327",
  email: "admin@ambio-n.com",
};

export const SOCIAL = [
  { name: "Instagram", href: "https://www.instagram.com/ambio_n/", icon: "/img/icons/social-instagram.svg" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/ambio-n/about/", icon: "/img/icons/social-linkedin.svg" },
  { name: "Twitter", href: "https://twitter.com/ambio_n", icon: "/img/icons/social-twitter.svg" },
  { name: "Facebook", href: "#", icon: "/img/icons/social-facebook.svg" },
  { name: "YouTube", href: "#", icon: "/img/icons/social-youtube.svg" },
];

export { CATEGORIES as PRODUCT_CATEGORIES } from "./marketplace";

export const PRESS_LOGOS = [
  { name: "Circular – for resource and waste professionals", src: "/img/logos/logo-circular.svg", w: 198, h: 53 },
  { name: "edie", src: "/img/logos/edie.png", w: 114, h: 60 },
  { name: "MRW", src: "/img/logos/mrw.png", w: 96, h: 40 },
  { name: "ReLondon", src: "/img/logos/relondon.png", w: 208, h: 36 },
];

export const VENDOR_LOGOS: { name: string; src: string; w: number; h: number; solid?: boolean }[] = [
  { name: "Dreams", src: "/img/logos/logo-dreams.svg", w: 125, h: 37 },
  { name: "H&M", src: "/img/logos/hm.png", w: 78, h: 56 },
  { name: "Burberry", src: "/img/logos/burberry.png", w: 164, h: 22 },
  { name: "IKEA", src: "/img/logos/ikea.png", w: 103, h: 58, solid: true },
  { name: "Sleepeezee", src: "/img/logos/sleepeezee.png", w: 156, h: 40 },
  { name: "B&Q", src: "/img/logos/bq.png", w: 60, h: 60, solid: true },
  { name: "Dunelm", src: "/img/logos/dunelm.svg", w: 283, h: 108 },
];

// NOTE: the design uses "1234" placeholders for these figures.
// Replace `value` with real numbers when available.
// Illustrative impact figures (not audited), sized for a young B2B circular
// materials marketplace. Replace with real platform data.
export const STATS = [
  { to: 128450, suffix: " kg", label: "of waste kept out of landfill", icon: "/img/icons/icon-stat-waste.svg" },
  { to: 412, suffix: " t", label: "of CO₂e emissions avoided", icon: "/img/icons/icon-stat-carbon.svg" },
  { to: 38.6, decimals: 1, suffix: "M", label: "litres of water saved", icon: "/img/icons/icon-stat-water.svg" },
  { to: 86, label: "manufacturers committed to zero-waste supply chains", icon: "/img/icons/icon-stat-zero-waste.svg" },
  { to: 1.2, decimals: 1, prefix: "£", suffix: "M", label: "earned by suppliers from surplus materials", icon: "/img/icons/icon-stat-revenue.svg" },
] as { to: number; decimals?: number; prefix?: string; suffix?: string; label: string; icon: string }[];

export const STEPS = [
  {
    label: "Step one",
    icon: "/img/icons/step-1.svg",
    body: ["Register and submit your request free of charge. Speak with a member of the team."],
  },
  {
    label: "Step two",
    icon: "/img/icons/step-2.svg",
    body: ["Book an end-to-end sourcing project with our team.", "Find the best matches, from our directory of vendors."],
  },
  {
    label: "Step three",
    icon: "/img/icons/step-3.svg",
    body: ["Find alternative and ‘circular’ inputs for your supply chain, at a low price and improve the ESG footprint of your end-product."],
  },
];

export const MATERIAL_CATEGORIES: { title: [string, string]; img: string; query?: string }[] = [
  { title: ["Material for", "Industrial Products"], img: "/img/categories/industrial.jpg" },
  { title: ["Material for", "Home Furnishings"], img: "/img/categories/home-furnishings.jpg" },
  { title: ["Compostable", "Packaging"], img: "/img/categories/packaging.jpg", query: "category=Packaging%20%26%20Paper" },
  { title: ["Excess", "Material"], img: "/img/categories/excess.jpg", query: "category=Excess%20Materials" },
  { title: ["Material", "for Apparel"], img: "/img/categories/apparel.jpg" },
  { title: ["Accessories for", "Textile production"], img: "/img/categories/textile-accessories.jpg", query: "material=Yarn" },
  { title: ["Plant-based", "fibre materials"], img: "/img/categories/plant-based.jpg", query: "certificate=plant-based" },
  { title: ["Handloom", "Fabric"], img: "/img/categories/handloom.jpg", query: "certificate=handmade" },
];

export const AUDIENCES: { key: "brands" | "makers" | "recyclers"; title: string; intro: string; points: string[]; cta: { label: string; href: string } }[] = [
  {
    key: "brands",
    title: "Brands & retailers",
    intro: "Source lower-impact materials you can stand behind.",
    points: [
      "Find accredited low-impact materials and their suppliers",
      "ESG metrics attached to every material",
      "Clear sustainability claims for your end products",
    ],
    cta: { label: "Browse materials", href: MARKETPLACE_URL },
  },
  {
    key: "makers",
    title: "Fabric & garment manufacturers",
    intro: "Turn surplus stock into revenue instead of waste.",
    points: [
      "Sell excess materials from your supply chain",
      "List end-of-run and deadstock fabric",
      "Commit to a zero-waste supply chain",
      "Practise circular procurement",
    ],
    cta: { label: "List your materials", href: "#contact" },
  },
  {
    key: "recyclers",
    title: "Recycling units",
    intro: "Connect with manufacturers looking to close the loop.",
    points: ["Help manufacturers close the loop on their production waste"],
    cta: { label: "Get in touch", href: "#contact" },
  },
];

export const BENEFITS = [
  {
    title: "Search and compare",
    icon: "/img/icons/benefit-search.svg",
    body: "AMBIO-N will save you time and money in searching for suppliers and materials of the highest sustainability footprint.",
  },
  {
    title: "International community",
    icon: "/img/icons/benefit-community.svg",
    body: "AMBIO-N will connect you with suppliers and buyers across an international community of sustainability advocates.",
  },
  {
    title: "Responsible supply chain",
    icon: "/img/icons/benefit-responsible.svg",
    body: "Sourcing via AMBIO-N will allow your company to achieve a more responsible supply chain, in more ways than one.",
  },
  {
    title: "Thought leadership",
    icon: "/img/icons/benefit-thought.svg",
    body: "Connect to thought leadership across industry for sustainability and circular economy and read case studies of best practice.",
  },
];

export type PostType = "Case Studies" | "White Papers" | "Blog Posts";

export type Post = {
  slug: string;
  type: PostType;
  date: string;
  title: string;
  source: string;
  excerpt: string;
  href: string;
  img: string;
};

// Thought-leadership library recovered from the original ambio-n.com.
export const POSTS: Post[] = [
  {
    slug: "valuing-our-clothes",
    type: "White Papers",
    date: "13.08.2019",
    title: "Valuing Our Clothes: The cost of UK fashion",
    source: "WRAP · July 2017",
    excerpt:
      "In 2012, WRAP published ‘Valuing Our Clothes’, a pioneering report looking at the environmental footprint of clothing in the UK and the financial and environmental savings that could come from extending the life of garments.",
    href: "/docs/valuing-our-clothes-the-cost-of-uk-fashion_WRAP.pdf",
    img: "/img/photos/aerial-road.jpg",
  },
  {
    slug: "new-business-models",
    type: "White Papers",
    date: "17.01.2018",
    title: "New Business Models, White paper",
    source: "Prof. dr. Jan Jonker · March 2018",
    excerpt:
      "Sustainable. Circular. Inclusive. The old economy no longer satisfies, there are too many disadvantages. A look at the business models emerging in its place.",
    href: "/docs/WhitePaperCircularEconomy2017.pdf",
    img: "/img/photos/mountains.jpg",
  },
  {
    slug: "circular-economy-white-paper",
    type: "White Papers",
    date: "17.01.2018",
    title: "The Circular Economy, White Paper",
    source: "Prof. dr. Jan Jonker · January 2017",
    excerpt:
      "Developments, concepts, and research in search for corresponding business models. The CE is based on the idea of keeping resources in use for as long as possible.",
    href: "/docs/WhitePaperCircularEconomy2017.pdf",
    img: "/img/photos/seedlings.jpg",
  },
  {
    slug: "circularity-gap-report",
    type: "Case Studies",
    date: "10.06.2019",
    title: "The Circularity Gap Report",
    source: "Circle Economy · January 2018",
    excerpt: "An analysis of the circular state of the global economy. At Circle Economy, we believe in a future without waste.",
    href: "/docs/the-circularity-gap-report-2018.pdf",
    img: "/img/photos/aerial-road.jpg",
  },
  {
    slug: "lca-in-circular-economy",
    type: "White Papers",
    date: "07.06.2019",
    title: "The Application of Life Cycle Assessment in Circular Economy",
    source: "K. Tóth Szita · Hungarian Agricultural Engineering · May 2017",
    excerpt: "The success of circular economy depends on measuring it. How life cycle assessment can support the transition.",
    href: "/docs/whitepaper-2.pdf",
    img: "/img/photos/mountains.jpg",
  },
  {
    slug: "life-cycle-gaps",
    type: "White Papers",
    date: "07.06.2019",
    title: "Life Cycle Gaps: Interpreting LCA Results with a Circular Economy Mindset",
    source: "Dieterle, Schäfer, Viere · 25th CIRP LCE Conference, Copenhagen · 2018",
    excerpt: "Interpreting life cycle assessment results through the lens of the circular economy, and where the gaps lie.",
    href: "/docs/Whitepaper-S221282711730834X-main.pdf",
    img: "/img/photos/seedlings.jpg",
  },
  {
    slug: "digest-of-waste-statistics",
    type: "Case Studies",
    date: "10.06.2019",
    title: "Digest of Waste and Resource Statistics",
    source: "Defra · 2018 Edition",
    excerpt: "The fourth edition of the Digest, bringing together a wide range of statistics on waste and resources in the UK.",
    href: "/docs/Digest_of_Waste_and_Resource_Statistics_2018.pdf",
    img: "/img/photos/seedlings.jpg",
  },
  {
    slug: "uk-statistics-on-waste",
    type: "Case Studies",
    date: "10.06.2019",
    title: "UK Statistics on Waste",
    source: "Defra · Government Statistical Service · March 2019",
    excerpt: "The purpose of this release is to announce UK estimates which have been produced for waste generation and management.",
    href: "/docs/UK_Statistics_on_Waste_statistical_notice_March_2019_rev_FINAL.pdf",
    img: "/img/photos/mountains.jpg",
  },
  {
    slug: "sdg-report-2018",
    type: "Blog Posts",
    date: "10.06.2019",
    title: "The Sustainable Development Goals Report 2018",
    source: "United Nations, New York · 2018",
    excerpt: "The 2030 Agenda for Sustainable Development: a progress report on the goals and what remains to be done.",
    href: "/docs/TheSustainableDevelopmentGoalsReport2018-EN.pdf",
    img: "/img/photos/aerial-road.jpg",
  },
  {
    slug: "ethical-sustainable-procurement",
    type: "Blog Posts",
    date: "13.08.2019",
    title: "Ethical and Sustainable Procurement",
    source: "Chartered Institute of Purchasing & Supply · 2013",
    excerpt: "In a world where everything is connected, how procurement professionals can build ethics and sustainability into the supply chain.",
    href: "/docs/CIPS_Ethics_Guide_WEB.pdf",
    img: "/img/photos/seedlings.jpg",
  },
];

export type Person = { name: string; role: string; img: string; bio?: string[] };

export const TEAM: Person[] = [
  {
    name: "Jordanna Marshall",
    role: "Director / Founder",
    img: "/img/team/jordanna.png",
    bio: [
      "Jordanna is the founder of AMBIO-N (CircularSource℠). A previous management consultant and now the owner of a B2B procurement platform for circular materials, Jordanna has found great value in mapping circular economy thinking to her digital solution for apparel industry. Confronted with the devastation and waste of apparel industry at the outset of her career she has aimed to address waste across the supply-chain and is an advocate of reuse of resources already in circulation.",
      "Jordanna has an Exec MBA from Oxford University, Masters in Finance, Trade and Shipping from Cass Business School. Prior to AMBIO-N Jordanna worked at PricewaterhouseCoopers LLP, for 8 years as a management consultant and acted as COO for 3 technology platforms. She took a sabbatical in 2012 to study textiles at Parsons School of Art & Design. She has also owned her own luxury goods company which she established in the UK, and had listed across all major retailers in London.",
    ],
  },
  { name: "Jennifer Myatt", role: "COO", img: "/img/team/jennifer.png" },
  { name: "Benjamin Cameron Smith", role: "CTO", img: "/img/team/benjamin.png" },
  { name: "Renata Reis", role: "CFO", img: "/img/team/renata.png" },
  { name: "Fee Pattullo", role: "Head of Content & Marketing", img: "/img/team/fee.png" },
  { name: "Teesta Mukherjee", role: "ESG and Indian vendor partnerships", img: "/img/team/teesta.png" },
  {
    name: "Nafeesa Esmail",
    role: "Circular Economy advent – Africa",
    img: "/img/team/nafeesa.png",
    bio: [
      "Nafeesa is our Conservation Science Advisor for anything wildlife-related and our Africa regional Ambassador/Representative for sustainable and circular materials. She has been and is involved in many conservation projects and business & biodiversity approaches, related to illegal wildlife trade, natural capital, blue economy, sustainable agriculture and human-wildlife conflicts. She currently leads conservation finance and social science for CORDIO East Africa to support effective co-managed marine areas.",
    ],
  },
  { name: "Daniela Florentina-Gheorghe", role: "Systems Partnerships", img: "/img/team/daniela.png" },
];

export const FOUNDERS = [
  { name: "Jordanna Marshall", role: "Saïd Business School, Oxford University", img: "/img/team/jordanna.png", href: "https://www.linkedin.com/in/jordanna-marshall-279ba15/" },
  { name: "Renata Reis", role: "Head of Finance", img: "/img/team/renata.png", href: "https://www.linkedin.com/in/renata-cristina-saettler-reis-1a7220178" },
  { name: "Matthieu de Carbonnel", role: "Research", img: "/img/team/matthieu.png", href: "https://www.linkedin.com/in/matthieu-de-carbonnel-58033b54/" },
  { name: "Azaa Ulziitogtokh", role: "Client Relations", img: "/img/team/azaa.png", href: "https://www.linkedin.com/in/azaa-ulziitogtokh-104a12b" },
];

export const PARTNERS = ["University of Oxford"];
