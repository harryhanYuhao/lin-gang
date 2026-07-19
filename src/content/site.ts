/**
 * Single source of truth for all site copy and structured data.
 *
 * Edit values here and they propagate across every page. This keeps the
 * marketing site consistent and makes future content updates trivial — no
 * need to hunt through components for a phone number or product spec.
 */

export const company = {
  name: "Lingang Packaging",
  legalName: "Wenzhou Lingang Packaging Co., Ltd.",
  legalNameZh: "温州临港包装有限公司",
  foundedYear: 2008,
  tagline: "Green Tech Packaging. Made to Create Value.",
  shortDescription:
    "A national high-tech manufacturer of molded-pulp packaging, corrugated cartons, and color boxes — engineered for brands that ship worldwide.",
  longDescription:
    "Founded in 2008 in Yueqing, Zhejiang, Lingang Packaging is a comprehensive packaging enterprise integrating design, manufacturing, and service. We specialize in molded-pulp (pulp-molded) products, corrugated cartons, and color boxes, equipped with intelligent corrugated-board production lines, high-precision water-based printing, and automated pulp-molding lines — backed by an in-house testing and sampling center.",
  vision: "To become China's green-tech packaging leader.",
  mission: "Let packaging create value.",
  coreValues: [
    "Customer first",
    "Continuous innovation",
    "Shared success",
    "Integrity & ownership",
    "Efficient & focused",
  ],
  operatingPhilosophy: "Customer first · Quality first · Service beyond expectation.",
} as const;

export const contact = {
  // TODO(sales): replace with the verified overseas sales inbox.
  email: "sales@lingangpack.com",
  phone: "+86-577-61227999",
  mobile: "+86-16257255777",
  contactPerson: "Pan Min (Ms.)",
  addressLines: ["Hongnan Road, Yueqing Bay Port Area", "Yueqing City, Zhejiang Province, China 325600"],
  addressFull:
    "Hongnan Road, Yueqing Bay Port Area, Yueqing City, Zhejiang Province, China",
  // Embeddable Google Maps iframe src for the port area.
  mapEmbedSrc:
    "https://www.google.com/maps?q=Yueqing+Bay+Port+Area,+Yueqing,+Zhejiang,+China&output=embed",
} as const;

export const stats: { value: string; label: string }[] = [
  { value: "2008", label: "Established" },
  { value: "30+", label: "National patents" },
  { value: "16+", label: "Years of manufacturing" },
  { value: "100K+", label: "m² production capacity" },
];

export type BusinessLine = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
};

export const businessLines: BusinessLine[] = [
  {
    slug: "molded-pulp",
    name: "Molded Pulp Packaging",
    tagline: "Plastic-free, 100% biodegradable",
    description:
      "Recycled-fiber pulp trays that protect fragile goods in transit and return to the earth at end of life — the sustainable alternative to EPS foam and plastic inserts.",
    highlights: [
      "Made from 100% recycled paper fiber",
      "Biodegradable & home-compostable",
      "Custom-molded to your product geometry",
      "Shock-absorbing cushioning for fragile items",
    ],
  },
  {
    slug: "corrugated-cartons",
    name: "Corrugated Cartons & Color Boxes",
    tagline: "Smart printing, structural strength",
    description:
      "From shipping cartons to retail-ready color boxes, our intelligent corrugated line and high-precision water-based printing deliver consistent quality at industrial scale.",
    highlights: [
      "Intelligent corrugated-board production line",
      "High-precision water-based (flexo) printing",
      "Offset-laminated color boxes for retail",
      "In-house structural sampling & testing",
    ],
  },
];

export type Product = {
  slug: string;
  name: string;
  category: "Molded Pulp" | "Cartons";
  summary: string;
  description: string;
  applications: string[];
  features: string[];
  image: string;
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: "electronic-pulp-trays",
    name: "Electronic Pulp Trays",
    category: "Molded Pulp",
    summary: "Anti-static cushioning trays for consumer electronics.",
    description:
      "Precision-molded trays designed to cradle smartphones, accessories, and small electronics during shipping — a sustainable drop-in replacement for plastic blisters.",
    applications: ["Smartphones & accessories", "Consumer electronics", "Chargers & cables", "Small appliances"],
    features: ["Snug custom fit", "Recyclable fiber", "Drop-test cushioning"],
    image: "/images/products/electronic-pulp-trays.jpeg",
    featured: true,
  },
  {
    slug: "industrial-pulp-trays",
    name: "Industrial Pulp Trays",
    category: "Molded Pulp",
    summary: "Heavy-duty molded cushions for industrial components.",
    description:
      "High-stack molded trays engineered for industrial parts, hardware, and automotive components — built to absorb vibration and shock across long-haul logistics.",
    applications: ["Automotive parts", "Hardware & tools", "Industrial components", "Machinery spares"],
    features: ["High load capacity", "Stack-ready design", "Vibration damping"],
    image: "/images/products/industrial-pulp-trays.jpeg",
    featured: true,
  },
  {
    slug: "bottle-pulp-trays",
    name: "Bottle Pulp Trays",
    category: "Molded Pulp",
    summary: "Protective cell trays for wine, spirits, and glass bottles.",
    description:
      "Cell-style pulp trays that lock bottles in place and absorb impact — protecting glass throughout distribution while presenting a premium, eco-conscious unboxing.",
    applications: ["Wine & spirits", "Glass beverage bottles", "Olive oil & vinegar", "Cosmetic bottles"],
    features: ["Secure bottle cradles", "Impact-absorbing cells", "Premium retail finish"],
    image: "/images/products/bottle-pulp-trays.jpeg",
    featured: true,
  },
  {
    slug: "daily-use-pulp-trays",
    name: "Daily-Use Pulp Trays",
    category: "Molded Pulp",
    summary: "Eco trays for household, cosmetic, and consumer goods.",
    description:
      "Versatile molded trays for fast-moving consumer goods — a clean, biodegradable presentation layer for cosmetics, household products, and packaged foods.",
    applications: ["Cosmetics & personal care", "Household goods", "Packaged foods", "Health products"],
    features: ["Smooth molded finish", "Food-safe fiber option", "Branding-ready surface"],
    image: "/images/products/daily-use-pulp-trays.jpeg",
    featured: true,
  },
  {
    slug: "gift-box-pulp-trays",
    name: "Gift Box Pulp Trays",
    category: "Molded Pulp",
    summary: "Premium fitted inserts for gift and luxury packaging.",
    description:
      "Tailored molded inserts that present premium gifts with a refined tactile finish — combining protective cushioning with an upscale unboxing experience.",
    applications: ["Premium gift sets", "Luxury goods", "Promotional kits", "Seasonal bundles"],
    features: ["Custom-fitted geometry", "Refined tactile finish", "Brand-color options"],
    image: "/images/products/gift-box-pulp-trays.jpeg",
  },
  {
    slug: "footwear-apparel",
    name: "Footwear & Apparel Packaging",
    category: "Molded Pulp",
    summary: "Sustainable shoe trees, inserts, and apparel packaging.",
    description:
      "Pulp-molded shoe supports and inserts that replace plastic and foam — keeping footwear in shape through shipping while reinforcing a brand's sustainability story.",
    applications: ["Footwear shoe trees", "Apparel inserts", "Fashion accessories", "Retail packaging"],
    features: ["Form-holding support", "Foam replacement", "Recyclable fiber"],
    image: "/images/products/footwear-apparel.png",
  },
  {
    slug: "beverage-liquor",
    name: "Beverage & Liquor Packaging",
    category: "Molded Pulp",
    summary: "Outer cartons and trays for beverage distribution.",
    description:
      "Molded trays and outer packaging built for beverage multipacks — protecting primary containers and streamlining shelf-ready and distribution formats.",
    applications: ["Beverage multipacks", "Spirits & liquor", "RTD drinks", "Specialty beverages"],
    features: ["Multipack ready", "Distribution-grade strength", "Retail-shelf formats"],
    image: "/images/products/beverage-liquor.png",
  },
  {
    slug: "corrugated-cartons",
    name: "Corrugated Cartons",
    category: "Cartons",
    summary: "Shipping and retail cartons at industrial scale.",
    description:
      "Corrugated shipping cartons, mailer boxes, and retail-ready packaging produced on our intelligent corrugated line — combining structural integrity with crisp, consistent printing.",
    applications: ["E-commerce shipping", "Retail-ready packaging", "Mailer boxes", "Bulk transport"],
    features: ["Smart corrugated line", "Consistent print quality", "Custom die-cut shapes"],
    image: "/images/products/corrugated-cartons.jpg",
    featured: true,
  },
];

export type Capability = {
  title: string;
  description: string;
  icon: "factory" | "printing" | "leaf" | "shield-check" | "beaker" | "award";
};

export const capabilities: Capability[] = [
  {
    title: "Intelligent Corrugated Line",
    description:
      "A front-line intelligent corrugated-board production line delivering consistent board strength and flatness at industrial throughput.",
    icon: "factory",
  },
  {
    title: "High-Precision Water-Based Printing",
    description:
      "Eco-friendly water-based (flexo) printing equipment for sharp, repeatable graphics with low environmental impact.",
    icon: "printing",
  },
  {
    title: "Automated Pulp-Molding Line",
    description:
      "Fully automated molded-pulp production lines producing biodegradable trays with stable quality and high-volume capacity.",
    icon: "leaf",
  },
  {
    title: "ISO 9001 / ISO 14001 Certified",
    description:
      "Dual-certified quality and environmental management systems governing every production stage.",
    icon: "shield-check",
  },
  {
    title: "In-House Testing & Sampling",
    description:
      "Dedicated testing and prototyping centers for board, pulp, and cartons — enabling fast, accurate pre-production samples.",
    icon: "beaker",
  },
  {
    title: "30+ Patents · High-Tech Enterprise",
    description:
      "Recognized as a National High-Tech Enterprise with more than 30 national patents in packaging technology.",
    icon: "award",
  },
];

export const certifications = [
  { name: "ISO 9001 Quality Management", image: "/images/certs/cert-1.jpg" },
  { name: "ISO 14001 Environmental Management", image: "/images/certs/cert-2.jpg" },
  { name: "National High-Tech Enterprise", image: "/images/certs/cert-3.jpg" },
  { name: "Honors & Credentials", image: "/images/certs/cert-4.jpg" },
];

export const clients = [
  "CHINT Group",
  "Delixi Group",
  "Supor",
  "Uni-President",
];

export const coreValueDetails: string[] = [
  "Customer first — we earn trust by solving real problems, not pushing products.",
  "Continuous innovation — every patent and process improvement starts with curiosity.",
  "Shared success — we grow when our customers, suppliers, and team grow.",
  "Integrity & ownership — we say what we mean and stand behind our work.",
  "Efficient & focused — disciplined execution keeps lead times short and quality high.",
];

export const milestones: { year: string; title: string; description: string }[] = [
  {
    year: "2008",
    title: "Founded",
    description: "Wenzhou Lingang Packaging established in Yueqing, Zhejiang.",
  },
  {
    year: "2010s",
    title: "Certified & Patented",
    description: "Achieved ISO 9001 / ISO 14001 certification and National High-Tech Enterprise status.",
  },
  {
    year: "Today",
    title: "Smart Manufacturing",
    description: "Operating intelligent corrugated and automated pulp-molding lines serving leading brands.",
  },
  {
    year: "Next",
    title: "Going Global",
    description: "Extending molded-pulp and packaging solutions to overseas B2B customers worldwide.",
  },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Products", href: "/products/" },
  { label: "Capabilities", href: "/capabilities/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const site = {
  url: "https://www.lingangpack.com",
  title: "Lingang Packaging | Molded Pulp & Corrugated Carton Manufacturer",
  description:
    "Lingang Packaging is a Chinese manufacturer of molded-pulp packaging, corrugated cartons, and color boxes. ISO 9001/14001 certified. 30+ patents. Serving global B2B brands.",
  ogImage: "/images/og/og-default.jpg",
} as const;
