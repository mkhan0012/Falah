export const siteConfig = {
  name: "Vyoma Media",
  shortName: "Vyoma",
  descriptor: "MEDIA",
  tagline: "GROWTH YOU OWN. NOT GROWTH YOU RENT.",
  campaignTagline: "Be found. Be trusted. Be chosen.",
  discoveryHook: "Your customer just Googled you. What did they find?",
  supportingCopy:
    "We build your brand, your website and your Google ranking, so enquiries keep coming without paying for ads every month.",
  positioning: "Branding · Web Design · Technology · Organic Growth",
  location: "Hyderabad, India",
  established: "2025",
  url: "https://vyomamedia.co.in",
  ogImage: "https://vyomamedia.co.in/og-image.jpg",
  contact: {
    email: "info@vyomamedia.co.in",
    phone: "+91 70084 72069",
    phoneDisplay: "+91 70084 72069",
    whatsapp: "917008472069",
    whatsappMessage:
      "Hi Vyoma Media, I'd like to discuss a project for our brand.",
    address: "Hyderabad, Telangana, India",
    workingHours: "Mon – Fri: 9:30 AM – 6:30 PM IST",
    availability: "Strategy consultations by appointment in Hyderabad or online",
  },
  // Official social profiles (add founderLinkedin if separate from company page)
  socials: {
    linkedin: "https://www.linkedin.com/company/vyomamedia/",
    founderLinkedin: "",
    twitter: "https://x.com/VyomaMediaHQ",
    instagram: "https://www.instagram.com/vyoma.media/",
  },
  // Populate official registration details once confirmed by Zain
  business: {
    registeredName: "Vyoma Media",
    registrationLabel: "", // e.g. "Udyam / MSME" or "GSTIN"
    registrationNumber: "",
    streetAddress: "",
    areaAddress: "Hyderabad, Telangana, India",
    googleBusinessUrl: "",
  },
  // Founder details (populate bio sentence once provided by Zain)
  founder: {
    name: "Zain",
    role: "Founder, Vyoma Media",
    photo: "/images/founder.jpg",
    bioBackground: "", // One sentence on Zain's background across healthcare, real estate and trade
  },
  // Cofounder details
  cofounder: {
    name: "Moshin Khan",
    role: "Co-Founder, Vyoma Media",
    photo: "/images/moshin-khan.jpg",
    linkedin: "",
    tagline: "WEB ARCHITECTURE · TECHNICAL SEO · ORGANIC SYSTEMS",
    summary:
      "Hi, I'm Moshin Khan, Co-Founder of Vyoma Media in Hyderabad. I oversee web engineering, technical SEO, and search strategy—making sure every brand we shape is backed by a fast website that ranks on Google and brings enquiries.",
    story: [
      "I co-founded Vyoma Media with Zain after seeing the same pattern across growing businesses in India: teams paid one vendor for a logo, another for a slow template website, and an agency for monthly ads—yet still disappeared when customers searched for them on Google.",
      "Instead of separating creative direction from engineering, we built Vyoma Media so brand positioning, Next.js development, and search visibility are planned together from day one. Every layout, page speed decision, and service page is structured around how real buyers search, compare, and decide to enquire.",
      "From healthcare clinics and real estate developers to industrial manufacturers, I work hands-on from the first research call through launch—so you keep full ownership of your website, your content, and an organic presence that compounds over time.",
    ],
  },
  // Real Google PageSpeed Insights metrics (mobile) — from live report on 7 Dec 2026
  pageSpeed: {
    reportUrl: "https://pagespeed.web.dev/analysis/https-vyomamedia-co-in/frt1h4ayo1rcagsbiugmdo?form_factor=mobile",
    screenshotPath: "/images/pagespeed-mobile.png",
    testedOn: "7 Dec 2026",
    performanceScore: 77,
    accessibilityScore: 96,
    bestPracticesScore: 100,
    seoScore: 100,
    lcp: "5.2 s",
    fcp: "1.4 s",
    cls: "0",
    tbt: "10 ms",
    speedIndex: "5.0 s",
  },
  colors: {
    brandNavy: "#02103D",
    brandGold: "#FEB005",
    brandBlue: "#1A73E8",
    deepAtmosphere: "#0B1736",
    skySlate: "#7899B0",
    cloudWhite: "#F1F3F1",
    mistBlue: "#DCE6EB",
    warmSand: "#FEB005",
    graphite: "#30383D",
  },
  growthSystem: [
    {
      id: "strategy",
      step: "01",
      name: "STRATEGY",
      headline: "Research, Positioning & Market Understanding",
      description:
        "We look at what your customers already search for, find the one clear idea that separates you from competitors, and map how buyers actually choose before design begins.",
      deliverables: [
        "Market & Audience Research",
        "Category Positioning",
        "Finding what your customers search for",
        "How you compare with your competitors",
      ],
    },
    {
      id: "brand",
      step: "02",
      name: "BRAND",
      headline: "Identity, Messaging & Visual Direction",
      description:
        "We turn your positioning into a clear visual identity, readable typography, art direction, and a voice that earns trust across your website, brochures, and sales materials.",
      deliverables: [
        "Visual Identity Systems",
        "Tone of Voice & Messaging",
        "Brand Guidelines",
        "Collateral & Packaging",
      ],
    },
    {
      id: "digital",
      step: "03",
      name: "DIGITAL",
      headline: "Websites, User Experience & Enquiry Paths",
      description:
        "We build fast websites on Next.js with a CMS your team can update easily, structured so visitors find answers quickly and turn into enquiries.",
      deliverables: [
        "Custom Next.js Websites",
        "Clear UI & User Journeys",
        "Enquiry Flow Optimization",
        "Fast Mobile Performance",
      ],
    },
    {
      id: "visibility",
      step: "04",
      name: "VISIBILITY",
      headline: "SEO, Google Maps & AI Search Presence",
      description:
        "We build long-term search visibility across Google, local maps, and AI answer tools so buyers find your business organically without paying for every click.",
      deliverables: [
        "Technical & Local SEO",
        "AI Search Readiness",
        "Helpful Buyer Guides",
        "Google Business Profile Setup",
      ],
    },
    {
      id: "growth",
      step: "05",
      name: "GROWTH",
      headline: "Measurement, Enquiries & Continuous Improvement",
      description:
        "We set up clean enquiry tracking so you can see which pages and search terms bring real business, cut what is not working, and put more into what is.",
      deliverables: [
        "Enquiry & Source Tracking",
        "Conversion Analytics",
        "Quarterly Search Reviews",
        "Steady Enquiry Growth",
      ],
    },
  ],
  services: {
    strategy: [
      { name: "Brand Positioning", href: "/services/branding", desc: "The core commercial idea that sets you apart." },
      { name: "Tone of Voice", href: "/services/branding", desc: "Clear, human language people trust." },
      { name: "Digital Strategy", href: "/services/solutions/geo", desc: "Finding what your customers search for and where to focus." },
      { name: "Market Research", href: "/services/solutions/content-marketing", desc: "How you compare with your competitors." },
    ],
    design: [
      { name: "Visual Identity", href: "/services/branding", desc: "Logo, typography, colours, and design systems." },
      { name: "Art Direction", href: "/services/branding", desc: "A consistent look across web and print." },
      { name: "UI/UX Design", href: "/services/web-development", desc: "Clear, straightforward customer journeys." },
      { name: "Web Design", href: "/services/web-development", desc: "Clean, readable websites built around buyer questions." },
    ],
    technology: [
      { name: "Frontend Development", href: "/services/web-development", desc: "Modern Next.js, React, and TypeScript builds." },
      { name: "Headless CMS", href: "/services/web-development", desc: "Flexible content tools your team can update anytime." },
      { name: "Web Performance", href: "/services/web-development", desc: "Fast load times tuned for Google Core Web Vitals." },
      { name: "Technical SEO", href: "/services/seo", desc: "Clean site structure, schema, and search indexing." },
    ],
    growth: [
      { name: "Content Strategy", href: "/services/solutions/content-marketing", desc: "Practical guides built around real buyer searches." },
      { name: "Organic Search", href: "/services/seo", desc: "Long-term Google rankings that keep bringing enquiries." },
      { name: "Local SEO", href: "/services/seo", desc: "Stronger visibility in Hyderabad local map results." },
      { name: "Personal Branding", href: "/services/personal-branding", desc: "Clear positioning for founders, doctors, and specialists." },
      { name: "Developer Marketing", href: "/services/digital-marketing", desc: "Clear product marketing for software tools and platforms." },
    ],
  },
  industries: [
    { name: "Healthcare & Clinics", href: "/industries/healthcare", desc: "Clear, compliant patient discovery and booking." },
    { name: "Real Estate & Property", href: "/industries/real-estate", desc: "Architectural storytelling aligned with RERA norms." },
    { name: "Industrial and B2B", href: "/industries/manufacturing", desc: "Technical credibility for procurement teams." },
    { name: "Consumer Brands", href: "/services/branding", desc: "Distinctive brand recall and repeat customers." },
    { name: "Political & Public Interest", href: "/contact", desc: "Clear, compliant public communication." },
    { name: "Film and Entertainment", href: "/contact", desc: "Release campaigns, poster direction, and search presence." },
  ],
};
