"use client";

import Image from "next/image";
import { Zap, ExternalLink, CheckCircle2 } from "lucide-react";
import TransitionLink from "@/components/ui/TransitionLink";
import { siteConfig } from "@/config/site";

export default function VyomaSpeedTelemetry() {
  const { pageSpeed } = siteConfig;
  const score = pageSpeed.performanceScore ?? 0;

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const metrics = [
    {
      label: "FCP · First Contentful Paint",
      value: pageSpeed.fcp,
      status: "GOOD",
      note: "Time until the first text and visual elements appear on screen.",
    },
    {
      label: "TBT · Total Blocking Time",
      value: pageSpeed.tbt,
      status: "GOOD",
      note: "Measures how quickly the page responds to taps and clicks without lag.",
    },
    {
      label: "CLS · Cumulative Layout Shift",
      value: pageSpeed.cls,
      status: "GOOD",
      note: "Zero layout jumping while the page loads on mobile.",
    },
    {
      label: "LCP · Largest Contentful Paint",
      value: pageSpeed.lcp,
      status: "MOBILE LAB",
      note: "Measured on Google PageSpeed Insights throttled mobile profile.",
    },
  ];

  return (
    <section
      id="speed-audit"
      className="relative py-24 sm:py-32 bg-[#172B3A] text-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#F1F3F1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#7899B0]/30 text-xs font-mono uppercase tracking-[0.2em] text-[#DCE6EB] shadow-sm">
            <Zap size={13} className="text-[#D3A56C]" />
            <span>GOOGLE PAGESPEED INSIGHTS · MOBILE REPORT</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-[#F1F3F1] leading-[1.05] uppercase">
            Real Speed Numbers. <br />
            <span className="text-[#93B2C8]">Open for Anyone to Check.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#DCE6EB] leading-relaxed max-w-2xl font-sans">
            Instead of quoting made-up speed figures, here are the actual numbers from Google PageSpeed Insights on our live homepage (mobile test, {pageSpeed.testedOn}).
          </p>
        </div>

        {/* Report Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Score Circle + Screenshot + Link */}
          <div className="lg:col-span-5 rounded-3xl bg-white/5 border border-[#7899B0]/25 p-8 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="text-xs font-mono font-bold tracking-widest uppercase text-[#93B2C8]">
                MOBILE PERFORMANCE
              </span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-bold bg-[#D3A56C]/20 text-[#D3A56C] border border-[#D3A56C]/30">
                TESTED {pageSpeed.testedOn}
              </span>
            </div>

            {/* Radial Gauge */}
            <div className="py-4 flex flex-col items-center justify-center relative">
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 128 128">
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke="rgba(255, 255, 255, 0.1)"
                    strokeWidth="10"
                    fill="transparent"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r={radius}
                    stroke="#D3A56C"
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display font-black text-5xl leading-none text-white">
                    {score}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#93B2C8] mt-1">
                    OUT OF 100
                  </span>
                </div>
              </div>

              {/* Category Scores Strip */}
              <div className="mt-6 grid grid-cols-3 gap-3 w-full text-center">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-lg font-mono font-bold text-white">{pageSpeed.accessibilityScore}</div>
                  <div className="text-[10px] font-mono text-[#93B2C8]">Accessibility</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-lg font-mono font-bold text-white">{pageSpeed.bestPracticesScore}</div>
                  <div className="text-[10px] font-mono text-[#93B2C8]">Best Practices</div>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                  <div className="text-lg font-mono font-bold text-white">{pageSpeed.seoScore}</div>
                  <div className="text-[10px] font-mono text-[#93B2C8]">SEO</div>
                </div>
              </div>
            </div>

            {/* Small Report Screenshot + Direct Link */}
            {pageSpeed.screenshotPath && (
              <a
                href={pageSpeed.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-2xl overflow-hidden border border-white/15 bg-white hover:border-[#D3A56C] transition-colors group"
              >
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={pageSpeed.screenshotPath}
                    alt="Google PageSpeed Insights mobile report screenshot for vyomamedia.co.in"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="px-4 py-2.5 bg-[#0B1736] text-[11px] font-mono text-[#DCE6EB] flex items-center justify-between">
                  <span>Open full Google PageSpeed report</span>
                  <ExternalLink size={13} className="text-[#D3A56C] group-hover:translate-x-0.5 transition-transform" />
                </div>
              </a>
            )}
          </div>

          {/* Right Column: Core Web Vitals Metrics + CTA */}
          <div className="lg:col-span-7 space-y-4 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-6 rounded-2xl bg-white/5 border border-[#7899B0]/25 backdrop-blur-xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#93B2C8]">
                      {m.label}
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded font-bold bg-[#D3A56C]/20 text-[#D3A56C] shrink-0">
                      {m.status}
                    </span>
                  </div>
                  <div className="text-3xl font-display font-black text-white">
                    {m.value}
                  </div>
                  <p className="text-xs text-[#DCE6EB]/80 leading-relaxed font-sans">
                    {m.note}
                  </p>
                </div>
              ))}
            </div>

            {/* Speed Index & Report Link Bar */}
            <div className="p-6 rounded-2xl bg-white/5 border border-[#7899B0]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono">
              <div className="flex items-center gap-6">
                <div>
                  <span className="text-[#93B2C8] uppercase block text-[10px]">SPEED INDEX (MOBILE)</span>
                  <span className="text-white font-bold text-sm">{pageSpeed.speedIndex}</span>
                </div>
                <div className="h-6 w-[1px] bg-white/10" />
                <div>
                  <span className="text-[#93B2C8] uppercase block text-[10px]">SEO &amp; BEST PRACTICES</span>
                  <span className="text-[#D3A56C] font-bold text-sm flex items-center gap-1">
                    <CheckCircle2 size={13} /> {pageSpeed.seoScore}/100 &amp; {pageSpeed.bestPracticesScore}/100
                  </span>
                </div>
              </div>

              <a
                href={pageSpeed.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D3A56C] hover:text-white underline underline-offset-4"
              >
                <span>See live PageSpeed report</span>
                <ExternalLink size={12} />
              </a>
            </div>

            {/* Direct CTA Link */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 border border-[#7899B0]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  Want to see how your current website scores on mobile?
                </h3>
                <p className="text-xs font-sans text-[#DCE6EB] mt-0.5">
                  Send us your link and we will share a straightforward speed and search check within 24 hours.
                </p>
              </div>

              <TransitionLink
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7899B0] text-[#172B3A] font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-all shadow-md shrink-0"
              >
                <span>REQUEST FREE SPEED AUDIT</span>
                <Zap size={13} />
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
