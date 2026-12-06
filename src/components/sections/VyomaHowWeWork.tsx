"use client";

import { Compass, Palette, Network, CheckCircle2 } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Strategy First",
    subtitle: "We check real search demand, define positioning, and agree on lead quality.",
    icon: Compass,
    description:
      "We don’t guess. We study your market, how you compare with your competitors, and what people actually search for, so we know where demand already exists. We also agree on what a qualified enquiry means before any work begins.",
    outcomes: [
      "Finding what your customers search for",
      "How you compare with your competitors",
      "Clear enquiry goals agreed up front",
    ],
  },
  {
    step: "02",
    title: "Design Matters",
    subtitle: "Visual credibility matched to how your buyers decide.",
    icon: Palette,
    description:
      "People judge credibility in seconds, before reading a word. We design brand identities and websites that fit your industry: calm and clear for healthcare, aspirational for property, sharp for manufacturing, bold for film.",
    outcomes: [
      "Calm & clear design for healthcare",
      "Strong visual storytelling for real estate",
      "Clear technical layout for industrial B2B",
    ],
  },
  {
    step: "03",
    title: "Systems Over Tactics",
    subtitle: "Building assets that keep bringing enquiries over time.",
    icon: Network,
    description:
      "A viral post fades in a day. A strong Google presence, useful content, and a fast, trackable website keep working for years. We set up clear tracking so you always see what brings real enquiries.",
    outcomes: [
      "Long-term Google search visibility",
      "Fast mobile website performance",
      "Clear enquiry source tracking",
    ],
  },
];

export default function VyomaHowWeWork() {
  return (
    <section className="relative py-24 sm:py-32 bg-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono uppercase tracking-widest text-[#172B3A] font-semibold shadow-sm">
            <span>HOW WE WORK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
            Strategy first. Design that earns trust.{" "}
            <span className="text-[#3B5B72]">Systems that keep working.</span>
          </h2>

          <p className="text-base sm:text-lg text-[#30383D] leading-relaxed font-sans">
            We are a senior-led team that works directly with you. You talk directly to the people planning, designing, and building your project.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="rounded-3xl bg-white border border-[#7899B0]/25 hover:border-[#172B3A] p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 group shadow-sm hover:shadow-[0_12px_36px_rgba(23,43,58,0.08)]"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[#7899B0]/20">
                    <span className="text-2xl font-display font-black text-[#172B3A]">
                      {step.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#DCE6EB]/60 flex items-center justify-center text-[#172B3A] group-hover:bg-[#172B3A] group-hover:text-white transition-all duration-300">
                      <Icon size={22} />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-display font-bold text-[#172B3A] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm font-semibold text-[#3B5B72] mb-4">
                      {step.subtitle}
                    </p>
                    <p className="text-sm text-[#30383D] leading-relaxed font-sans">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-[#7899B0]/20 space-y-2.5">
                  <span className="text-[10px] font-mono tracking-widest text-[#3B5B72] uppercase font-bold block mb-1">
                    WHAT YOU GET
                  </span>
                  {step.outcomes.map((outcome) => (
                    <div key={outcome} className="flex items-center gap-2 text-xs text-[#30383D]">
                      <CheckCircle2 size={14} className="text-[#3B5B72] shrink-0" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
