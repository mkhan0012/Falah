import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import ServiceSelector from "@/components/sections/ServiceSelector";

export const metadata: Metadata = {
  title: "Digital Marketing Strategy & Attribution | VYOMA Media",
  description:
    "Structured search, paid campaign management, GA4 conversion tracking, and transparent reporting in Hyderabad—scoped around clear channels and measurable enquiries.",
  alternates: {
    canonical: "https://vyomamedia.co.in/services/digital-marketing",
  },
};

const situations = [
  "Are running ads or SEO without knowing which channels generate qualified enquiries",
  "Lack working GA4, Search Console, or form/WhatsApp conversion event tracking",
  "Need search and campaign coordination rather than disconnected freelance vendors",
  "Have unclear messaging across landing pages and sales follow-ups",
  "Want realistic testing phases instead of vague exponential growth promises",
];

const whatWeDo = [
  {
    title: "CHANNEL & CAMPAIGN SETUP",
    desc: "Audience, keyword, and placement setup across Google Search and social ad accounts alongside organic SEO priorities.",
  },
  {
    title: "LANDING PAGE & FUNNEL QA",
    desc: "Ensuring every campaign lands on a clear, fast page matched to the ad or search query instead of a generic homepage.",
  },
  {
    title: "CONVERSION & GA4 TRACKING",
    desc: "Tracking form submissions, proposal requests, phone clicks, and WhatsApp taps—while clearly noting cross-device attribution limits.",
  },
  {
    title: "TESTING & MONTHLY REPORTING",
    desc: "Phased execution: measurement baseline, creative/keyword testing, landing page learning, and monthly reporting on cost per enquiry.",
  },
];

const deliverables = [
  "Channel Mix Plan & Monthly Testing Roadmap",
  "Keyword, Audience & Negative-Match Setup (Where Ads Run)",
  "GA4, Search Console & Enquiry Conversion Event Setup",
  "Landing Page Copy & Creative Iteration Briefs",
  "Monthly Report: Spend, Enquiries, Cost per Lead & Next Actions",
];

const process = [
  {
    title: "MEASUREMENT",
    desc: "Audit analytics, fix broken conversion tags, and verify baseline traffic and enquiry counts first.",
  },
  {
    title: "TESTING",
    desc: "Launch structured keyword/audience tests and align landing page copy with buyer questions.",
  },
  {
    title: "LEARNING",
    desc: "Review early search terms, click-through behaviour, and enquiry quality after 30–60 days.",
  },
  {
    title: "OPTIMIZATION",
    desc: "Cut wasted spend or low-converting pages and double down on what actually produces conversations.",
  },
  {
    title: "SCALING",
    desc: "Expand working channels carefully—always depending on market competition, offer quality, and ad budget.",
  },
];

const measure = [
  "Qualified form, proposal, phone, and WhatsApp enquiries (verified in DebugView)",
  "Cost per enquiry and wasted spend cut from search term reports",
  "Branded vs. non-branded organic clicks in Google Search Console",
  "Note on limits: multi-touch offline closes still require CRM feedback from your sales team",
];

const faqs = [
  {
    q: "Do you manage paid advertising budgets directly?",
    a: "Ad spend is paid directly by you to Google or Meta so you always keep full account ownership. Our fee covers strategy, setup, landing page alignment, tracking, and ongoing optimization.",
  },
  {
    q: "Can you guarantee a specific ROI or growth timeline?",
    a: "No. Results depend on your offer, pricing, market competition, sales follow-up speed, and budget. We work in transparent testing and optimization phases rather than promising fixed outcomes.",
  },
  {
    q: "How is this service different from your standalone SEO work?",
    a: "Standalone SEO focuses on technical health, content clusters, and organic search. Digital Growth coordinates paid search/social testing, attribution setup, and landing page conversion alongside SEO.",
  },
  {
    q: "What do we need to provide to start?",
    a: "Access to Google Analytics, Search Console, any ad accounts, clarity on your margins/ideal enquiry, and regular feedback on which leads converted into real sales.",
  },
];

const flowNodes = ["MEASURE", "TEST", "LEARN", "SCALE"];

export default function DigitalMarketingServicePage() {
  return (
    <>
      <main className="min-h-screen bg-[#F1F3F1] pt-36 md:pt-44 pb-24 text-[#30383D] selection:bg-[#7899B0] selection:text-white overflow-hidden relative font-sans">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px]">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs font-mono font-medium tracking-widest text-[#3B5B72] hover:text-[#172B3A] transition-colors mb-12 uppercase"
          >
            <ArrowLeft size={16} /> Back to Services
          </Link>

          {/* Hero */}
          <div className="mb-20 md:mb-24 max-w-5xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7899B0]/30 text-[11px] font-mono text-[#172B3A] mb-6 uppercase tracking-widest font-semibold shadow-sm">
              <span>DISCIPLINE 04 · CHANNELS &amp; ATTRIBUTION</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[#172B3A] mb-6 uppercase leading-[1.02]">
              Digital Growth & Attribution<span className="text-[#3B5B72]">.</span>
            </h1>
            <p className="text-lg sm:text-2xl text-[#30383D] font-sans leading-relaxed max-w-3xl mb-10">
              Channel planning, landing page testing, and clear GA4 conversion tracking so you know what each rupee and hour actually brings in.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#172B3A] text-white px-8 py-4 font-mono text-xs font-bold hover:bg-[#20394c] transition-colors uppercase rounded-full group shadow-md"
              >
                COMMISSION A GROWTH ENGINE{" "}
                <ArrowUpRight
                  size={16}
                  className="text-[#93B2C8] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/digital-marketing-agency-hyderabad"
                className="inline-flex items-center gap-2 bg-white border border-[#7899B0]/30 text-[#172B3A] px-7 py-4 font-mono text-xs font-bold hover:border-[#172B3A] transition-colors uppercase rounded-full group shadow-xs"
              >
                <span>HYDERABAD LOCAL HUB →</span>
              </Link>
            </div>
          </div>

          {/* Strategic Visualization */}
          <div className="border-y border-[#7899B0]/20 py-8 mb-20 overflow-x-auto custom-scrollbar">
            <div className="min-w-max flex items-center gap-4 md:gap-8 justify-start lg:justify-center">
              <span className="text-xs font-mono font-semibold tracking-widest text-[#172B3A] uppercase mr-2 shrink-0">
                GROWTH PIPELINE:
              </span>
              {flowNodes.map((node, i) => (
                <div key={node} className="flex items-center gap-4 md:gap-8 shrink-0">
                  <div className="px-5 py-2.5 border border-[#7899B0]/25 rounded-full text-xs font-mono font-bold tracking-widest text-[#172B3A] bg-white shadow-xs">
                    {node}
                  </div>
                  {i !== flowNodes.length - 1 && (
                    <ArrowRight size={16} className="text-[#3B5B72]" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column */}
            <div className="lg:col-span-8 flex flex-col gap-16 md:gap-20">
              {/* Is this for you? */}
              <section className="bg-white rounded-3xl border border-[#7899B0]/25 p-8 sm:p-10 shadow-sm">
                <h2 className="text-xs font-mono font-bold tracking-widest text-[#3B5B72] mb-4 uppercase">
                  IS THIS FOR YOU?
                </h2>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#172B3A] mb-6 leading-tight">
                  This service is built for businesses that:
                </h3>
                <ul className="flex flex-col gap-4">
                  {situations.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-base sm:text-lg font-sans text-[#30383D] leading-relaxed"
                    >
                      <ChevronRight size={20} className="text-[#3B5B72] shrink-0 mt-1" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              {/* What we do */}
              <section>
                <h2 className="text-xs font-mono font-bold tracking-widest text-[#3B5B72] mb-4 uppercase">
                  CAPABILITIES DELIVERED
                </h2>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#172B3A] mb-8">
                  What We Build:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {whatWeDo.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl border border-[#7899B0]/25 p-6 sm:p-8 bg-white shadow-sm h-full flex flex-col justify-between"
                    >
                      <h4 className="text-base sm:text-lg font-display font-bold mb-3 text-[#172B3A] uppercase">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base text-[#30383D] font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* How it works */}
              <section className="bg-white rounded-3xl border border-[#7899B0]/25 p-8 sm:p-10 shadow-sm">
                <h2 className="text-xs font-mono font-bold tracking-widest text-[#3B5B72] mb-6 uppercase">
                  HOW WE WORK
                </h2>
                <div className="flex flex-col border-l-2 border-[#7899B0]/25 ml-2">
                  {process.map((step, i) => (
                    <div key={i} className="relative pl-6 sm:pl-8 pb-10 last:pb-0">
                      <div className="absolute left-[-9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-[#172B3A]" />
                      <span className="text-xs font-mono text-[#172B3A] font-bold tracking-widest uppercase mb-1 block">
                        0{i + 1} / {step.title}
                      </span>
                      <p className="text-base sm:text-lg font-sans text-[#30383D] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* FAQ */}
              <section className="bg-white rounded-3xl border border-[#7899B0]/25 p-8 sm:p-10 shadow-sm">
                <h2 className="text-xs font-mono font-bold tracking-widest text-[#3B5B72] mb-6 uppercase">
                  FREQUENTLY ASKED QUESTIONS
                </h2>
                <div className="flex flex-col gap-6">
                  {faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="border-b border-[#7899B0]/20 pb-6 last:border-0 last:pb-0"
                    >
                      <h4 className="text-base sm:text-lg font-display font-bold text-[#172B3A] mb-2">
                        {faq.q}
                      </h4>
                      <p className="text-sm sm:text-base text-[#30383D] font-sans leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column (Sticky) */}
            <div className="lg:col-span-4">
              <div className="sticky top-32 flex flex-col gap-6 w-full">
                <div className="bg-white border border-[#7899B0]/25 rounded-3xl p-6 sm:p-8 shadow-sm">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#172B3A] mb-6 uppercase">
                    WHAT YOU RECEIVE
                  </h3>
                  <ul className="flex flex-col gap-3.5">
                    {deliverables.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm font-sans text-[#172B3A] leading-relaxed"
                      >
                        <CheckCircle2 size={16} className="text-[#3B5B72] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#DCE6EB]/40 border border-[#7899B0]/25 rounded-3xl p-6 sm:p-8">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-[#172B3A] mb-4 uppercase">
                    WHAT WE MEASURE
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {measure.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm font-sans text-[#30383D] leading-relaxed"
                      >
                        <ChevronRight size={16} className="text-[#3B5B72] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-3xl bg-[#172B3A] text-white border border-[#7899B0]/30 shadow-md">
                  <div className="font-mono text-xs uppercase tracking-widest text-[#D3A56C] font-semibold mb-2">
                    CLOSED-LOOP REVENUE
                  </div>
                  <p className="text-xs text-[#DCE6EB] leading-relaxed mb-4">
                    Track every enquiry back to the page or search term that brought it, so you keep building results that stay after you stop paying for ads.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#93B2C8] hover:text-white transition-colors uppercase"
                  >
                    <span>START CONVERSATION ↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <ServiceSelector />
    </>
  );
}
