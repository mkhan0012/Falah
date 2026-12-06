export interface Project {
  slug: string;
  name: string;
  client: string;
  category: string;
  website: string;
  description: string;
  thesis: string;
  coreStory: string;
  services: string[];
  heroImage: string;
  gallery: string[];
  strategy?: string;
  isConcept?: boolean;
  // Populate verified results & quote once confirmed by Zain
  results?: {
    metrics: { label: string; value: string }[];
    dateRange: string;
    source: string;
  };
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    beforeCaption?: string;
    afterCaption?: string;
  };
  clientQuote?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const projects: Project[] = [
  {
    slug: "bharat-hydraulics",
    name: "Bharat Hydraulics",
    client: "BHARAT HYDRAULICS",
    category: "Industrial / Manufacturing",
    website: "https://www.bharathydraulics.site/",
    description: "Organizing an industrial manufacturer's product catalogue and enquiry flow into a clear, searchable website.",
    thesis: "FROM WORKSHOP → DIGITAL SYSTEM",
    coreStory:
      "Built around how industrial buyers and plant engineers search for hydraulic cylinders, power packs, and repair services.",
    services: ["Strategy", "Website", "SEO", "Digital Presence"],
    heroImage: "/images/mockups/bharat.jpg",
    gallery: [
      "/images/mockups/bharat.jpg",
      "/images/mockups/bharat-mobile.jpg",
    ],
    isConcept: false,
    // Populate once Zain sends verified Search Console date range, source, quote & before screenshot:
    // results: {
    //   metrics: [
    //     { label: "Inbound RFPs", value: "+340%" },
    //     { label: "Google Search", value: "#1 Rank" },
    //   ],
    //   dateRange: "Month to Month 2026",
    //   source: "Google Search Console",
    // },
    // clientQuote: {
    //   quote: "...",
    //   author: "...",
    //   role: "...",
    // },
  },
  {
    slug: "novazen",
    name: "Novazen",
    client: "NOVAZEN",
    category: "Pharmaceutical / Healthcare",
    website: "https://novazen.vercel.app/",
    description: "A concept website exploring clean product information and trust-focused design for a pharmaceutical brand.",
    thesis: "FROM PRODUCT → TRUST",
    coreStory:
      "Concept work focused on presenting clinical information clearly with calm hierarchy and readable layouts.",
    services: ["Brand Experience", "Website", "Content Direction"],
    heroImage: "/images/mockups/novazen.jpg",
    gallery: [
      "/images/mockups/novazen.jpg",
      "/images/mockups/novazen-mobile.jpg",
    ],
    isConcept: true,
  },
  {
    slug: "velora",
    name: "Velora",
    client: "VELORA",
    category: "Real Estate / Luxury",
    website: "https://velora-alpha-eight.vercel.app/",
    description: "A concept website focused on clean architectural presentation and private viewing enquiries for real estate.",
    thesis: "FROM PROPERTY → DESIRE",
    coreStory:
      "Concept work built around calm visual presentation, floor-plan clarity, and straightforward private tour booking.",
    services: ["Digital Experience", "Website", "UI/UX", "Brand Presentation"],
    heroImage: "/images/mockups/velora.jpg",
    gallery: [
      "/images/mockups/velora.jpg",
      "/images/mockups/velora-mobile.jpg",
    ],
    isConcept: true,
  },
];
