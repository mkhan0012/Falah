import { Metadata } from "next";
import Link from "next/link";
import { 
  ArrowUpRight, 
  BrainCircuit, 
  MapPin, 
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Zap,
  BarChart3
} from "lucide-react";
import SelectedWork from "@/components/sections/SelectedWork";
import VyomaFaq from "@/components/sections/VyomaFaq";
import { digitalMarketingFaqs } from "@/data/faqs";
import { 
  generateLocalBusinessSchema, 
  generateBreadcrumbSchema,
  generateFaqSchema 
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Digital Marketing Agency in Hyderabad | Organic Growth & Attribution | VYOMA Media",
  description:
    "VYOMA Media is a digital marketing agency in Hyderabad focused on organic search, brand attribution, and conversion-focused websites across HITEC City & Gachibowli.",
  keywords: [
    "digital marketing agency hyderabad",
    "digital marketing company in hyderabad",
    "best digital marketing agency in hyderabad",
    "digital marketing agency in madhapur",
    "digital marketing company HITEC city",
    "B2B digital marketing agency hyderabad",
    "organic growth marketing hyderabad",
    "digital marketing services gachibowli",
    "performance marketing agency hyderabad",
    "Generative Engine Optimization Hyderabad",
  ],
  alternates: {
    canonical: "https://vyomamedia.co.in/digital-marketing-agency-hyderabad",
  },
  openGraph: {
    title: "Digital Marketing Agency in Hyderabad | VYOMA Media",
    description:
      "Stop relying solely on paid ads. We build organic digital marketing, fast Next.js websites, and AI search discoverability for Hyderabad businesses.",
    url: "https://vyomamedia.co.in/digital-marketing-agency-hyderabad",
    siteName: "Vyoma Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function DigitalMarketingAgencyHyderabad() {
  const localSchema = generateLocalBusinessSchema({
    title: "VYOMA Media — Digital Marketing Agency in Hyderabad",
    description:
      "Digital marketing agency in Hyderabad delivering steady organic search visibility, fast Next.js websites, and Generative Engine Optimization (GEO).",
    url: "https://vyomamedia.co.in/digital-marketing-agency-hyderabad",
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Digital Marketing Agency Hyderabad", url: "/digital-marketing-agency-hyderabad" },
  ]);

  const faqSchema = generateFaqSchema(digitalMarketingFaqs);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Full-Funnel Digital Marketing & Owned Growth Systems in Hyderabad",
    serviceType: "Digital Marketing Services",
    provider: {
      "@type": "LocalBusiness",
      name: "VYOMA Media",
      url: "https://vyomamedia.co.in",
      telephone: "+917008472069",
    },
    areaServed: [
      { "@type": "City", name: "Hyderabad" },
      { "@type": "AdministrativeArea", name: "HITEC City" },
      { "@type": "AdministrativeArea", name: "Gachibowli" },
      { "@type": "AdministrativeArea", name: "Madhapur" },
      { "@type": "AdministrativeArea", name: "Financial District" },
      { "@type": "AdministrativeArea", name: "Jubilee Hills" },
      { "@type": "AdministrativeArea", name: "Banjara Hills" },
      { "@type": "AdministrativeArea", name: "Kokapet" },
      { "@type": "AdministrativeArea", name: "Telangana" },
    ],
    description:
      "Full-funnel digital marketing for Hyderabad businesses: Technical SEO, Generative Engine Optimization (GEO), high-conversion web development, brand positioning, and closed-loop enquiry tracking.",
  };

  const hyderabadHubs = [
    {
      area: "HITEC City & Madhapur",
      desc: "B2B SaaS, cloud platforms, and IT services marketing built to capture high-intent commercial searches and buyer enquiries.",
    },
    {
      area: "Financial District & Gachibowli",
      desc: "Commercial growth systems for wealth management, global capability centres (GCCs), consulting firms, and modern offices.",
    },
    {
      area: "Jubilee Hills & Banjara Hills",
      desc: "Local customer acquisition for luxury real estate, healthcare clinics, multi-speciality hospital networks, and consumer brands.",
    },
    {
      area: "Kokapet, Neopolis & Nanakramguda",
      desc: "Lead generation and editorial brand storytelling for residential towers and commercial property developers.",
    },
  ];

  const pillars = [
    {
      num: "01",
      icon: TrendingUp,
      title: "Consistent Organic SEO",
      desc: "Search traffic without paying per click. We build organized topic clusters and clean technical SEO so buyers find you on Google month after month.",
    },
    {
      num: "02",
      icon: BrainCircuit,
      title: "Generative Engine Optimization (GEO)",
      desc: "When decision-makers ask ChatGPT, Perplexity, or Gemini for recommended vendors in Hyderabad, structured facts and clear schema help AI tools cite your company accurately.",
    },
    {
      num: "03",
      icon: Zap,
      title: "High-Conversion Websites",
      desc: "Traffic without conversion wastes budget. We build fast Next.js websites tuned for Core Web Vitals that turn visitors into qualified enquiries.",
    },
    {
      num: "04",
      icon: BarChart3,
      title: "Clear Enquiry Tracking",
      desc: "No fluff metrics or inflated impressions. We track qualified enquiries, cost per lead, and real enquiry sources across your site.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="min-h-screen bg-[#F1F3F1] pt-36 md:pt-44 pb-20 text-[#172B3A] selection:bg-[#7899B0] selection:text-white overflow-hidden relative font-sans">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
          
          {/* Breadcrumb Navigation Bar */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-mono text-[#3B5B72]">
              <li>
                <Link href="/" className="hover:text-[#172B3A] transition-colors">
                  HOME
                </Link>
              </li>
              <li>/</li>
              <li className="text-[#172B3A] font-bold">DIGITAL MARKETING AGENCY HYDERABAD</li>
            </ol>
          </nav>

          {/* Hero Section */}
          <div className="mb-20 md:mb-28 max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#172B3A] mb-6 uppercase tracking-widest font-semibold shadow-xs">
              <span>HYDERABAD · INDIA · DIGITAL MARKETING &amp; ORGANIC GROWTH</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[#172B3A] mb-8 uppercase leading-[0.98]">
              Digital Marketing Agency in Hyderabad<span className="text-[#3B5B72]">.</span>
            </h1>

            <p className="text-lg sm:text-2xl text-[#30383D] font-sans leading-relaxed mb-10 max-w-3xl">
              Stop relying entirely on rented paid ads. We build steady organic search, clear brand attribution, and conversion-focused Next.js websites that become long-term assets for Hyderabad businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#172B3A] text-white px-8 py-4 rounded-full font-mono text-xs md:text-sm font-bold hover:bg-[#7899B0] transition-all uppercase shadow-md group tracking-wider"
              >
                <span>REQUEST GROWTH AUDIT</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/keyword-tool"
                className="inline-flex items-center gap-2 bg-white border border-[#7899B0]/30 text-[#172B3A] px-7 py-4 rounded-full font-mono text-xs md:text-sm font-bold hover:border-[#172B3A] transition-all uppercase shadow-xs group tracking-wider"
              >
                <span>OPEN KEYWORD PLANNER</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform text-[#3B5B72]" />
              </Link>
            </div>
          </div>

          {/* Quick Scope Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-white border border-[#7899B0]/25 shadow-xs mb-20">
            <div className="p-4 border-r border-[#7899B0]/15 last:border-none">
              <div className="text-2xl sm:text-3xl font-display font-black text-[#172B3A]">SEO + ADS</div>
              <div className="text-xs font-mono uppercase text-[#3B5B72] tracking-wider mt-1">Aligned Channel Testing</div>
            </div>
            <div className="p-4 md:border-r border-[#7899B0]/15">
              <div className="text-2xl sm:text-3xl font-display font-black text-[#D3A56C]">GA4 + GSC</div>
              <div className="text-xs font-mono uppercase text-[#3B5B72] tracking-wider mt-1">Verified Conversion Events</div>
            </div>
            <div className="p-4 border-r border-[#7899B0]/15 last:border-none">
              <div className="text-2xl sm:text-3xl font-display font-black text-[#172B3A]">HYDERABAD</div>
              <div className="text-xs font-mono uppercase text-[#3B5B72] tracking-wider mt-1">Remote &amp; By-Appointment</div>
            </div>
            <div className="p-4">
              <div className="text-2xl sm:text-3xl font-display font-black text-[#172B3A]">OWNED</div>
              <div className="text-xs font-mono uppercase text-[#3B5B72] tracking-wider mt-1">Client Ad Accounts &amp; Assets</div>
            </div>
          </div>

          {/* The Rented Treadmill vs. Owned Growth Paradigm */}
          <div className="border-t border-[#7899B0]/25 pt-16 pb-20">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#3B5B72] uppercase tracking-wider mb-4">
                THE COMMERCIAL AUDIT
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#172B3A] tracking-tight mb-4">
                Why Hyderabad Businesses Escape The Rented Ad Treadmill.
              </h2>
              <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
                Most digital marketing agencies in Hyderabad act as media brokers—charging you a monthly retainer simply to burn your cash on Google and Meta Ads. When the budget stops, your traffic disappears. We build owned acquisition engines that compound in enterprise valuation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Typical Agency Card */}
              <div className="rounded-3xl bg-white/70 border border-[#7899B0]/25 p-8 shadow-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172B3A]/5 text-[#30383D] text-[11px] font-mono font-bold uppercase tracking-wider mb-6">
                  Typical Digital Agency (Rented Traffic)
                </div>
                <ul className="space-y-4 text-sm text-[#30383D]">
                  <li className="flex items-start gap-3">
                    <span className="text-[#D3A56C] font-mono font-bold mt-0.5">✕</span>
                    <div>
                      <strong className="text-[#172B3A] block">Ongoing Ad Spend Dependency:</strong>
                      Customer acquisition cost (CAC) rises as bidding competition increases in Hyderabad.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#D3A56C] font-mono font-bold mt-0.5">✕</span>
                    <div>
                      <strong className="text-[#172B3A] block">Zero Residual Equity:</strong>
                      The moment you pause ad payments, lead flow drops immediately.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#D3A56C] font-mono font-bold mt-0.5">✕</span>
                    <div>
                      <strong className="text-[#172B3A] block">Clicks Over Real Pipeline:</strong>
                      Monthly reports filled with impressions and clicks that rarely translate into qualified enquiries.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#D3A56C] font-mono font-bold mt-0.5">✕</span>
                    <div>
                      <strong className="text-[#172B3A] block">Bloated Page Templates:</strong>
                      Sending paid traffic to heavy sites stuffed with plugins that struggle on mobile connections.
                    </div>
                  </li>
                </ul>
              </div>

              {/* The VYOMA Owned System Card */}
              <div className="rounded-3xl bg-[#172B3A] text-white border border-[#172B3A] p-8 shadow-md flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D3A56C] text-[11px] font-mono font-bold uppercase tracking-wider mb-6">
                    The VYOMA System (Owned Growth)
                  </div>
                  <ul className="space-y-4 text-sm text-[#DCE6EB]">
                    <li className="flex items-start gap-3">
                      <ShieldCheck size={18} className="text-[#D3A56C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block">Owned Organic Asset Value:</strong>
                        Top-ranking search pages continue delivering qualified B2B leads month after month without per-click ad spend.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ShieldCheck size={18} className="text-[#D3A56C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block">Lower Blended Acquisition Cost:</strong>
                        As organic search rankings grow, overall customer acquisition cost improves over time.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ShieldCheck size={18} className="text-[#D3A56C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block">Generative Engine Optimization (GEO):</strong>
                        Clear citations and brand mentions when buyers ask ChatGPT, Perplexity, and Gemini for recommendations.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <ShieldCheck size={18} className="text-[#D3A56C] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-white block">Fast Next.js Mobile Experience:</strong>
                        Lightweight pages tuned for Core Web Vitals so visitors act instead of bouncing.
                      </div>
                    </li>
                  </ul>
                </div>
                <div className="pt-6 border-t border-white/10 mt-6">
                  <span className="text-xs font-mono text-[#93B2C8] uppercase tracking-wider block">
                    CONTRACTED OWNERSHIP: Final client deliverables transfer on completion per your SOW.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* The 4 Core Growth Pillars */}
          <div className="border-t border-[#7899B0]/25 pt-16 pb-20">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#3B5B72] uppercase tracking-wider mb-4">
                OUR METHODOLOGY
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#172B3A] tracking-tight mb-4">
                Our 4-Pillar Digital Marketing Approach.
              </h2>
              <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
                We combine technical SEO, AI search readiness, clear brand positioning, and fast web development into one coordinated system.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar) => {
                const IconComponent = pillar.icon;
                return (
                  <div key={pillar.num} className="p-7 rounded-3xl bg-white border border-[#7899B0]/25 shadow-xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-mono font-bold text-[#D3A56C] uppercase tracking-widest">
                          PILLAR {pillar.num}
                        </span>
                        <div className="w-8 h-8 rounded-lg bg-[#F1F3F1] flex items-center justify-center text-[#172B3A]">
                          <IconComponent size={16} />
                        </div>
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#172B3A] mb-3 leading-snug">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#30383D] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Hyderabad Commercial Corridors */}
          <div className="border-t border-[#7899B0]/25 pt-16 pb-20">
            <div className="max-w-3xl mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#3B5B72] uppercase tracking-wider mb-4">
                <MapPin size={12} className="text-[#D3A56C]" />
                HYDERABAD REGIONAL FOOTPRINT
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#172B3A] tracking-tight mb-4">
                Targeting High-Density Commercial Hubs.
              </h2>
              <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
                Whether you are a B2B technology firm in HITEC City or an ultra-luxury developer in Kokapet, we engineer custom commercial search funnels tailored to how Hyderabad buyers search and transact.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {hyderabadHubs.map((hub) => (
                <div key={hub.area} className="p-8 rounded-3xl bg-white border border-[#7899B0]/25 shadow-xs">
                  <h3 className="text-xl font-display font-bold text-[#172B3A] mb-2 flex items-center gap-2">
                    <MapPin size={16} className="text-[#3B5B72]" />
                    <span>{hub.area}</span>
                  </h3>
                  <p className="text-sm text-[#30383D] leading-relaxed">
                    {hub.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Cross-Service Linking Matrix */}
          <div className="border-t border-[#7899B0]/25 pt-16 pb-12">
            <div className="p-8 sm:p-12 rounded-3xl bg-[#172B3A] text-[#F1F3F1] border border-[#7899B0]/30 shadow-lg">
              <div className="max-w-2xl mb-8">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#D3A56C] block mb-2">
                  THE CONNECTED SYSTEM
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white mb-3">
                  Digital Marketing Multiplies When Connected to Code & Brand.
                </h3>
                <p className="text-sm sm:text-base text-[#DCE6EB] leading-relaxed">
                  Explore how our web design, SEO, and brand positioning teams work together alongside your digital marketing campaigns.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Link
                  href="/seo-agency-hyderabad"
                  className="p-6 rounded-2xl bg-white/5 border border-[#7899B0]/30 hover:bg-white/10 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-display font-bold text-base text-white group-hover:text-[#D3A56C] transition-colors mb-1">
                      SEO Agency Hyderabad →
                    </h4>
                    <p className="text-xs text-[#DCE6EB] font-sans">
                      Dominate Google rankings, local map packs, and AI search engines.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <ArrowUpRight size={18} className="text-[#93B2C8] group-hover:text-white transition-colors" />
                  </div>
                </Link>

                <Link
                  href="/web-design-company-hyderabad"
                  className="p-6 rounded-2xl bg-white/5 border border-[#7899B0]/30 hover:bg-white/10 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-display font-bold text-base text-white group-hover:text-[#D3A56C] transition-colors mb-1">
                      Web Design Hyderabad →
                    </h4>
                    <p className="text-xs text-[#DCE6EB] font-sans">
                      Fast custom Next.js websites built for conversion.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <ArrowUpRight size={18} className="text-[#93B2C8] group-hover:text-white transition-colors" />
                  </div>
                </Link>

                <Link
                  href="/branding-studio-hyderabad"
                  className="p-6 rounded-2xl bg-white/5 border border-[#7899B0]/30 hover:bg-white/10 transition-all group flex flex-col justify-between"
                >
                  <div>
                    <h4 className="font-display font-bold text-base text-white group-hover:text-[#D3A56C] transition-colors mb-1">
                      Branding Studio Hyderabad →
                    </h4>
                    <p className="text-xs text-[#DCE6EB] font-sans">
                      Category positioning and visual identities that command authority.
                    </p>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <ArrowUpRight size={18} className="text-[#93B2C8] group-hover:text-white transition-colors" />
                  </div>
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>

      <SelectedWork limit={2} />
      
      <VyomaFaq 
        items={digitalMarketingFaqs}
        badge="DIGITAL MARKETING FAQs · HYDERABAD"
        headline={
          <>
            Digital Marketing in Hyderabad. <br />
            <span className="text-[#3B5B72]">Direct Answers on ROI, Ad Spend & Systems.</span>
          </>
        }
        description="Frequently asked questions about our owned digital marketing methodology, customer acquisition cost reduction, and generative AI search citations."
      />
    </>
  );
}