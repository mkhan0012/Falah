"use client";

import { Home, TrendingUp, Award, Zap, Bot, XCircle, CheckCircle2, Users } from "lucide-react";
import TransitionLink from "@/components/ui/TransitionLink";

const compoundingPillars = [
  {
    number: "01",
    icon: TrendingUp,
    title: "Enquiries Without Paying Per Click",
    headline: "A page that ranks brings qualified enquiries month after month, with zero cost per click.",
    detail: "While competitors keep paying more for ads every quarter, your organic rankings bring in buyers looking for what you offer.",
  },
  {
    number: "02",
    icon: Award,
    title: "A Name People Trust",
    headline: "A brand people recognize gets chosen over cheaper competitors, because trust shortens every decision.",
    detail: "Clear positioning keeps you out of price wars. When buyers already trust how you present yourself, deals close faster.",
  },
  {
    number: "03",
    icon: Zap,
    title: "A Fast, Trackable Website",
    headline: "A fast, well-tracked website makes every marketing effort work harder.",
    detail: "Quick page loads and clean enquiry tracking help more visitors become real leads.",
  },
  {
    number: "04",
    icon: Bot,
    title: "Visibility in AI Search Tools",
    headline: "Search now includes AI answers alongside standard Google links.",
    detail: "Tools like ChatGPT, Perplexity, and Google AI Overviews pull from clear, well-structured websites. We organize your site so they can read and cite your business accurately.",
  },
];

const comparisonMatrix = [
  {
    metric: "Cost of Enquiries",
    rented: "Rises every quarter as ad costs go up.",
    owned: "Drops over time as organic search rankings grow.",
  },
  {
    metric: "When Budget Pauses",
    rented: "Traffic and leads drop to zero the day ads stop.",
    owned: "Your website and Google rankings keep bringing enquiries.",
  },
  {
    metric: "Website Speed & Build",
    rented: "Heavy templates that load slowly on mobile networks.",
    owned: "Clean, custom Next.js code built for fast mobile loading.",
  },
  {
    metric: "Long-Term Value",
    rented: "Pure monthly expense with nothing left behind.",
    owned: "Lasting business value: a stronger brand and search presence you own.",
  },
];

export default function VyomaWhyGrowthWins() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-5 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono uppercase tracking-widest text-[#172B3A] font-semibold shadow-sm">
            <span>WHY THIS APPROACH WORKS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
            Rented traffic stops. <br />
            <span className="text-[#3B5B72]">Owned visibility keeps working.</span>
          </h2>

          {/* Renting vs Buying Home Metaphor Callout */}
          <div className="p-6 rounded-2xl bg-white border border-[#7899B0]/30 flex items-start gap-4 shadow-sm">
            <div className="p-2.5 rounded-xl bg-[#DCE6EB] text-[#172B3A] shrink-0 mt-0.5 shadow-sm">
              <Home size={20} />
            </div>
            <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
              <strong className="text-[#172B3A] font-semibold">Think about renting versus buying a home.</strong> Rent is quick to start, and gone every month. Buying takes deliberate work up front, then builds lasting business value for years.
            </p>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-20">
          {compoundingPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.number}
                className="rounded-3xl bg-white border border-[#7899B0]/25 hover:border-[#172B3A] p-8 sm:p-10 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between shadow-sm hover:shadow-[0_12px_36px_rgba(23,43,58,0.08)]"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-[#DCE6EB]/60 border border-[#7899B0]/25 flex items-center justify-center text-[#172B3A] group-hover:bg-[#172B3A] group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-xs font-bold tracking-widest text-[#3B5B72]">
                      PILLAR {pillar.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-[#172B3A] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-base font-semibold text-[#30383D] leading-snug mb-3">
                      {pillar.headline}
                    </p>
                    <p className="text-sm text-[#30383D]/80 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#7899B0]/20 flex items-center justify-between text-xs font-mono text-[#3B5B72]">
                  <span>LASTING BUSINESS VALUE</span>
                  <span className="group-hover:text-[#172B3A] transition-colors font-bold">
                    {pillar.number} / 04
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Card */}
        <div className="mb-20 rounded-3xl bg-[#172B3A] text-[#F1F3F1] border border-[#7899B0]/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mb-10 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-[#D3A56C] font-bold block">
              SIDE-BY-SIDE COMPARISON
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
              Paid-Ad Dependency vs. Building Your Own Asset
            </h3>
            <p className="text-sm sm:text-base text-[#DCE6EB] leading-relaxed">
              Why relying only on monthly ad spend and template websites creates an ongoing cash drain, while a strong brand and search presence keep paying off.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-white/10">
                <XCircle size={18} className="text-red-400 shrink-0" />
                <span className="text-xs font-mono tracking-wider text-red-300 uppercase font-bold">
                  TYPICAL AGENCY (RENTED TRAFFIC)
                </span>
              </div>
              <ul className="space-y-4 text-xs sm:text-sm text-[#DCE6EB]/80 font-sans">
                {comparisonMatrix.map((item, idx) => (
                  <li key={idx} className="pb-3 border-b border-white/5 last:border-b-0 space-y-1">
                    <span className="text-[11px] font-mono text-[#93B2C8] uppercase block">
                      {item.metric}:
                    </span>
                    <p className="text-white/80">{item.rented}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-gradient-to-b from-[#7899B0]/20 to-[#172B3A] border border-[#7899B0]/40 p-6 sm:p-8 space-y-6 shadow-xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-[#7899B0]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-[#D3A56C] shrink-0" />
                  <span className="text-xs font-mono tracking-wider text-[#D3A56C] uppercase font-bold">
                    VYOMA APPROACH (RESULTS THAT STAY)
                  </span>
                </div>
              </div>
              <ul className="space-y-4 text-xs sm:text-sm text-white font-sans">
                {comparisonMatrix.map((item, idx) => (
                  <li key={idx} className="pb-3 border-b border-white/10 last:border-b-0 space-y-1">
                    <span className="text-[11px] font-mono text-[#D3A56C] uppercase block font-semibold">
                      {item.metric}:
                    </span>
                    <p className="text-[#F1F3F1] font-medium leading-relaxed">{item.owned}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Who We Work Best With (Task 3: clean, welcoming, zero fake scarcity) */}
        <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 sm:p-12 shadow-sm">
          <div className="max-w-3xl mb-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DCE6EB]/60 border border-[#7899B0]/30 text-xs font-mono uppercase tracking-wider text-[#172B3A] font-bold">
              <Users size={14} className="text-[#3B5B72]" />
              <span>OUR PARTNERSHIPS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#172B3A]">
              Who we work best with.
            </h3>
            <p className="text-sm sm:text-base text-[#30383D] leading-relaxed">
              We are a senior-led team that works directly with you. Because the people you meet are the people doing the work, we focus on clients who want steady, long-term results rather than quick vanity numbers.
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#DCE6EB]/30 border border-[#7899B0]/30 space-y-4">
            <div className="text-xs font-mono font-bold text-[#172B3A] uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 size={15} className="text-[#D3A56C]" />
              <span>Who we work with</span>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#30383D] list-disc pl-5 leading-relaxed">
              <li>Founders and business owners who want their brand to reflect the real quality of their work.</li>
              <li>Healthcare clinics, real estate developers, manufacturers, and B2B companies across Hyderabad and India.</li>
              <li>Teams ready to build a website and Google presence that keep bringing enquiries after ad spend stops.</li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-[#7899B0]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs font-mono text-[#3B5B72] font-semibold">
              Have a project in mind? Share a few details and we will reply within 1–2 business days.
            </p>
            <TransitionLink
              href="/request-proposal"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172B3A] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#20394c] transition-colors"
            >
              <span>REQUEST A PROPOSAL ↗</span>
            </TransitionLink>
          </div>
        </div>

      </div>
    </section>
  );
}
