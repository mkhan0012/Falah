"use client";

import Image from "next/image";
import { CheckCircle2, ArrowUpRight, Quote } from "lucide-react";
import TransitionLink from "@/components/ui/TransitionLink";
import BeforeAfterSlider from "@/components/ui/BeforeAfterSlider";
import InteractiveDeviceShowcase from "@/components/ui/InteractiveDeviceShowcase";
import { projects } from "@/data/projects";

export default function VyomaProjectSpotlight() {
  const bharat = projects.find((p) => p.slug === "bharat-hydraulics") || projects[0];

  return (
    <section className="relative py-24 sm:py-32 bg-white border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] border border-[#7899B0]/30 text-xs font-mono uppercase tracking-widest text-[#172B3A] font-semibold shadow-xs">
            <span>CLIENT WORK SPOTLIGHT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
            Bharat Hydraulics. <br />
            <span className="text-[#3B5B72]">FROM WORKSHOP TO CLEAR DIGITAL PRESENCE.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#30383D] leading-relaxed font-sans">
            How an established hydraulic manufacturing and engineering business organized its workshop capabilities into a clear, searchable website built around how buyers enquire.
          </p>
        </div>

        {/* Before & After Slider (only shown when real distinct before/after screenshots are provided) */}
        {bharat.beforeAfter && (
          <div className="mb-14">
            <div className="flex items-center justify-between pb-3 mb-2">
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#172B3A] flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D3A56C]" />
                BEFORE &amp; AFTER COMPARISON
              </span>
              <span className="text-[11px] font-mono text-[#3B5B72] uppercase font-bold hidden sm:inline">
                Drag slider left or right
              </span>
            </div>
            <BeforeAfterSlider
              beforeImage={bharat.beforeAfter.beforeImage}
              afterImage={bharat.beforeAfter.afterImage}
              beforeLabel="BEFORE"
              afterLabel="AFTER"
              beforeMetrics={bharat.beforeAfter.beforeCaption || ""}
              afterMetrics={bharat.beforeAfter.afterCaption || ""}
            />
          </div>
        )}

        {/* The Spotlight Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Column: Challenge & What We Built */}
          <div className="lg:col-span-7 space-y-8 flex flex-col justify-between">
            <div className="rounded-3xl bg-[#F8FAFC] border border-[#7899B0]/25 p-8 space-y-4 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#7899B0]/20">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#172B3A]">
                  THE PROBLEM
                </span>
                <span className="text-xs font-mono text-[#3B5B72] font-semibold">INDUSTRIAL B2B</span>
              </div>
              <h3 className="text-xl font-display font-bold text-[#172B3A]">
                Strong physical manufacturing, but hard to evaluate online.
              </h3>
              <p className="text-sm sm:text-base text-[#30383D] leading-relaxed">
                Industrial buyers and plant engineers search online for hydraulic cylinder specs, repair tolerances, and custom power packs. Without an organized website, the business relied mostly on word-of-mouth referrals.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F8FAFC] border border-[#7899B0]/25 p-8 space-y-6 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#7899B0]/20">
                <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#172B3A]">
                  WHAT WE BUILT
                </span>
                <span className="text-xs font-mono text-[#3B5B72] font-bold">SCOPE</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#DCE6EB]/40 border border-[#7899B0]/20">
                  <CheckCircle2 size={18} className="text-[#172B3A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#172B3A]">
                      Structured Product &amp; Service Pages
                    </h4>
                    <p className="text-xs sm:text-sm text-[#30383D] mt-0.5 leading-relaxed">
                      Organized hydraulic equipment and repair capabilities into clear pages matched to what procurement engineers actually search for.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#DCE6EB]/40 border border-[#7899B0]/20">
                  <CheckCircle2 size={18} className="text-[#172B3A] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[#172B3A]">
                      Direct Quote &amp; WhatsApp Enquiry Flow
                    </h4>
                    <p className="text-xs sm:text-sm text-[#30383D] mt-0.5 leading-relaxed">
                      Added straightforward RFQ forms and WhatsApp contact buttons so urgent repair enquiries reach the workshop right away.
                    </p>
                  </div>
                </div>
              </div>

              {/* Verified Results & Source (shown only when confirmed date range & source are present) */}
              {bharat.results && (
                <div className="pt-4 border-t border-[#7899B0]/20 space-y-2">
                  <div className="flex flex-wrap gap-6">
                    {bharat.results.metrics.map((m) => (
                      <div key={m.label}>
                        <span className="text-xl font-display font-bold text-[#172B3A] block">
                          {m.value}
                        </span>
                        <span className="text-xs font-mono text-[#3B5B72]">{m.label}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs font-mono text-[#30383D]/75">
                    Source: {bharat.results.source}, {bharat.results.dateRange}
                  </p>
                </div>
              )}

              {/* Client Quote (shown only when real quote is supplied) */}
              {bharat.clientQuote && (
                <div className="p-5 rounded-2xl bg-[#F1F3F1] border border-[#7899B0]/25 space-y-2">
                  <Quote size={16} className="text-[#D3A56C]" />
                  <p className="text-sm text-[#172B3A] italic leading-relaxed">
                    &ldquo;{bharat.clientQuote.quote}&rdquo;
                  </p>
                  <p className="text-xs font-mono text-[#3B5B72] font-semibold">
                    — {bharat.clientQuote.author}, {bharat.clientQuote.role}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Live Link & Screenshot */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#172B3A] text-[#F1F3F1] border border-[#7899B0]/30 p-8 sm:p-10 shadow-xl">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-[#7899B0]/25">
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#D3A56C] font-bold">
                  CLIENT WEBSITE
                </span>
                <span className="text-xs font-mono text-[#DCE6EB]">INDUSTRIAL B2B</span>
              </div>

              <div>
                <h3 className="text-3xl font-display font-black text-white uppercase tracking-tight">
                  BHARAT HYDRAULICS
                </h3>
                <p className="text-sm font-mono text-[#93B2C8] mt-1">
                  Hydraulic Cylinders · Power Packs · Precision Spares
                </p>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#7899B0]/25 bg-black">
                <Image
                  src={bharat.heroImage}
                  alt="Bharat Hydraulics website preview"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-white/5 border border-[#7899B0]/20 text-xs text-[#DCE6EB] space-y-1">
                  <span className="text-[#93B2C8] font-mono block text-[10px] uppercase font-bold">WORK DELIVERED:</span>
                  <p className="font-semibold text-white">
                    Strategy · Next.js Website · Technical SEO · Enquiry Flow
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-[#7899B0]/20 text-xs text-[#DCE6EB] space-y-1">
                  <span className="text-[#93B2C8] font-mono block text-[10px] uppercase font-bold">LIVE WEBSITE:</span>
                  <a
                    href="https://www.bharathydraulics.site/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-white hover:text-[#D3A56C] transition-colors flex items-center gap-1.5"
                  >
                    <span>bharathydraulics.site ↗</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8 mt-6 border-t border-[#7899B0]/25 space-y-3">
              <TransitionLink
                href="/work/bharat-hydraulics"
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#7899B0] text-[#172B3A] font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-all shadow-md group"
              >
                <span>READ CASE STUDY</span>
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </TransitionLink>

              <a
                href="https://www.bharathydraulics.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-[#7899B0]/25 text-[#DCE6EB] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>OPEN LIVE WEBSITE ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Desktop & Mobile Device Previews (Task 5: honest labeling for Concept Projects) */}
        <div className="mb-14 pt-14 border-t border-[#7899B0]/25">
          <div className="max-w-3xl mb-8 space-y-2">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B5B72] font-bold block">
              SELECTED PROJECTS &amp; CONCEPTS
            </span>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-[#172B3A] tracking-tight">
              Desktop &amp; Mobile Previews.
            </h3>
            <p className="text-sm sm:text-base text-[#30383D] leading-relaxed font-sans">
              Switch between our client work and sector concept projects below to preview how each site looks on desktop and mobile.
            </p>
          </div>

          <InteractiveDeviceShowcase />
        </div>

        {/* Other Projects Preview Bar */}
        <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#7899B0]/25 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B5B72] font-bold">
              CLIENT WORK &amp; CONCEPT DEMOS
            </span>
            <p className="font-display font-bold text-base sm:text-lg text-[#172B3A]">
              Bharat Hydraulics (Client Project) · Novazen (Concept Project) · Velora (Concept Project)
            </p>
          </div>
          <TransitionLink
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172B3A] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#20394c] transition-colors shrink-0"
          >
            <span>VIEW ALL WORK</span>
            <ArrowUpRight size={14} />
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
