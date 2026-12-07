"use client";

import { useEffect, useRef } from "react";
import TransitionLink from "@/components/ui/TransitionLink";
import { ArrowUpRight, ArrowRight, Zap } from "lucide-react";
import LogoMark from "@/components/ui/LogoMark";
import gsap from "gsap";
import { siteConfig } from "@/config/site";

export default function VyomaHero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-visual-facet", {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: "power2.out",
        delay: 0.2,
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const hasVerifiedScore = siteConfig.pageSpeed.performanceScore !== null;

  return (
    <section
      ref={heroRef}
      className="relative pt-36 sm:pt-44 md:pt-48 pb-24 md:pb-32 bg-[#172B3A] text-[#F1F3F1] overflow-hidden font-sans border-b border-[#7899B0]/25 bg-noise"
    >
      {/* Architectural Coordinate Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25 horizon-grid-dark"
        aria-hidden="true"
      />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Top Header Location & Studio Line */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#7899B0]/25 mb-12 sm:mb-16">
          <div className="flex items-center gap-2.5 hero-stagger">
            <span className="inline-flex rounded-full h-2 w-2 bg-[#FEB005]" />
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#DCE6EB] font-semibold">
              HYDERABAD · INDIA · EST. 2025
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#93B2C8] hero-stagger">
            <span>Branding · Web Design · Tech · Organic Growth</span>
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Heading + Copy + CTAs */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#7899B0]/30 text-[#DCE6EB] text-xs font-mono font-bold tracking-widest uppercase shadow-inner hero-stagger">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FEB005]" />
                <span>BRANDING, WEB DESIGN &amp; SEO STUDIO · HYDERABAD</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-[5rem] font-display font-extrabold tracking-tight text-[#F1F3F1] leading-[1.02] hero-stagger">
                GROWTH YOU OWN. <br />
                <span className="text-[#93B2C8]">NOT GROWTH YOU RENT.</span>
              </h1>

              {/* Supporting Copy */}
              <p className="text-lg sm:text-xl md:text-2xl text-[#DCE6EB] leading-relaxed max-w-2xl font-sans hero-stagger">
                We build your brand, your website, and your Google ranking—so enquiries keep coming without paying for ads every month.
              </p>
            </div>

            {/* Plain-language Narrative */}
            <p className="text-sm sm:text-base text-[#93B2C8] max-w-xl leading-relaxed hero-stagger">
              Strategy, visual identity, custom Next.js development, and organic search visibility connected inside one senior-led Hyderabad studio.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5 hero-stagger">
              <TransitionLink
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-[#FEB005] text-[#0B1736] font-mono font-bold text-xs sm:text-sm tracking-wider uppercase transition-all shadow-[0_4px_25px_rgba(254,176,5,0.28)] hover:bg-white hover:shadow-[0_6px_30px_rgba(255,255,255,0.25)] group"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </TransitionLink>

              <TransitionLink
                href="/work"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 sm:py-4 rounded-full bg-white/5 hover:bg-white/10 border border-[#7899B0]/30 hover:border-[#F1F3F1] text-[#F1F3F1] font-mono font-semibold text-xs sm:text-sm tracking-wider uppercase transition-all group"
              >
                <span>EXPLORE OUR WORK</span>
                <ArrowRight
                  size={15}
                  className="text-[#93B2C8] group-hover:text-[#F1F3F1] group-hover:translate-x-1 transition-transform"
                />
              </TransitionLink>
            </div>

            {/* Speed Benchmark Badge — exact numbers from live Mobile PageSpeed Insights report */}
            <a
              href={siteConfig.pageSpeed.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-[#7899B0]/25 hover:border-[#FEB005]/50 text-[11px] font-mono text-[#DCE6EB] transition-colors hero-stagger"
            >
              <span className="text-[#FEB005] font-bold flex items-center gap-1.5">
                <Zap size={13} className="text-[#FEB005] fill-[#FEB005]/20" />
                {hasVerifiedScore
                  ? `PageSpeed Mobile: ${siteConfig.pageSpeed.performanceScore}/100`
                  : "Check Live Google PageSpeed"}
              </span>
              {hasVerifiedScore && (
                <>
                  <span className="text-[#93B2C8]">·</span>
                  <span>FCP {siteConfig.pageSpeed.fcp}</span>
                  <span className="text-[#93B2C8]">·</span>
                  <span>TBT {siteConfig.pageSpeed.tbt}</span>
                  <span className="text-[#93B2C8]">·</span>
                  <span>CLS {siteConfig.pageSpeed.cls}</span>
                </>
              )}
              <span className="text-[#93B2C8]">·</span>
              <span className="text-[#93B2C8] underline underline-offset-2">View Google Report ↗</span>
            </a>

            {/* Plain-Language Outcomes Strip */}
            <div className="pt-6 border-t border-[#7899B0]/20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-xl hero-stagger">
              <div>
                <div className="text-sm sm:text-base font-display font-bold text-[#F1F3F1]">
                  Results that stay
                </div>
                <div className="text-xs text-[#93B2C8] mt-0.5">
                  After you stop paying for ads
                </div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-display font-bold text-[#FEB005]">
                  Direct founder-led work
                </div>
                <div className="text-xs text-[#93B2C8] mt-0.5">
                  Talk to the founders doing the work
                </div>
              </div>
              <div>
                <div className="text-sm sm:text-base font-display font-bold text-[#93B2C8]">
                  Built in Hyderabad
                </div>
                <div className="text-xs text-[#93B2C8] mt-0.5">
                  English, Telugu, Hindi &amp; Urdu
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Identity Visual */}
          <div className="lg:col-span-5 hero-visual-facet">
            <div className="relative rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.02] border border-[#7899B0]/30 p-8 sm:p-10 backdrop-blur-md shadow-2xl overflow-hidden group">
              <div
                className="absolute inset-0 pointer-events-none opacity-30 bg-[linear-gradient(to_bottom,transparent_49%,rgba(120,153,176,0.3)_50%,transparent_51%)] bg-[size:100%_2rem]"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#7899B0]/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#02103D] border border-[#FEB005]/40 flex items-center justify-center shadow-lg shadow-black/40">
                      <LogoMark variant="light" className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-[#FEB005] uppercase font-bold tracking-widest block">
                        VYOMA MEDIA
                      </span>
                      <div className="font-display font-bold text-lg text-[#F1F3F1]">
                        BRAND · WEB · SEARCH
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#93B2C8]">HYDERABAD</span>
                </div>

                {/* Vector Horizon Composition */}
                <div className="py-6 flex flex-col items-center justify-center relative">
                  <div className="w-32 h-32 sm:w-40 sm:h-40 relative flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border border-[#FEB005]/20" />
                    <div className="absolute inset-3 rounded-full border border-dashed border-[#7899B0]/40" />
                    <div className="absolute inset-8 rounded-full bg-[#02103D] border border-[#FEB005]/50 shadow-[0_0_30px_rgba(254,176,5,0.2)] flex items-center justify-center">
                      <LogoMark variant="light" className="w-16 h-16 group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  </div>

                  <div className="w-full flex items-center gap-2 mt-6">
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#FEB005] to-transparent" />
                    <span className="text-[9px] font-mono tracking-widest text-[#FEB005] uppercase font-bold px-2 py-0.5 rounded bg-white/5 border border-[#FEB005]/30">
                      BE FOUND · BE TRUSTED · BE CHOSEN
                    </span>
                    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#FEB005] to-transparent" />
                  </div>
                </div>

                {/* Strategic Principle Statement */}
                <div className="p-4 rounded-2xl bg-[#02103D]/90 border border-[#FEB005]/20 space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-[#DCE6EB]">
                    <span className="font-bold text-[#F1F3F1]">FIRST IMPRESSIONS MATTER</span>
                    <span className="text-[#FEB005]">GOOGLE SEARCH</span>
                  </div>
                  <p className="text-xs text-[#DCE6EB] leading-relaxed">
                    &quot;Your customer just Googled you. What did they find?&quot; We build a clear brand identity, a fast website, and strong Google visibility so local buyers choose you.
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#93B2C8]">
                  <span>STRATEGY · BRAND · WEB · SEO</span>
                  <span className="text-[#FEB005] font-bold">LASTING BUSINESS VALUE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
