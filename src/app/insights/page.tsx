import { Metadata } from "next";
import { insights } from "@/data/insights";
import InsightsList from "./InsightsList";

export const metadata: Metadata = {
  title: "Insights & Strategy | Vyoma Media",
  description: "Perspectives on brand positioning, conversion-focused websites, Generative Engine Optimization, and digital growth from Vyoma Media.",
  alternates: {
    canonical: "https://vyomamedia.co.in/insights",
  },
};

export default function InsightsPage() {
  return (
    <main className="pt-36 md:pt-44 pb-32 min-h-screen bg-cloud-white text-deep-atmosphere selection:bg-sky-slate selection:text-white relative overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-slate/30 text-[11px] font-mono text-sky-slate mb-6 uppercase tracking-widest font-semibold shadow-xs">
          <span>PERSPECTIVES</span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-8 uppercase text-deep-atmosphere leading-[0.95]">
          THINKING &<br />
          INSIGHTS<span className="text-sky-slate">.</span>
        </h1>
        
        <p className="text-lg sm:text-2xl text-graphite/80 max-w-3xl font-sans leading-relaxed">
          Practical guides on brand positioning, conversion-focused Next.js development, and building long-term organic search visibility.
        </p>
      </div>

      <div className="relative z-10">
        <InsightsList insights={insights} />
      </div>
    </main>
  );
}
