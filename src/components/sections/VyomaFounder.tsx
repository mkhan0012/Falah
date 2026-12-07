"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function VyomaFounder() {
  const { founder, cofounder, socials, contact } = siteConfig;
  const linkedinUrl = socials.founderLinkedin || socials.linkedin;
  const cofounderLinkedinUrl = cofounder.linkedin || socials.linkedin;

  return (
    <section className="relative py-24 sm:py-32 bg-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCE6EB]/50 border border-[#7899B0]/30 text-xs font-mono uppercase tracking-widest text-[#172B3A] font-semibold">
            <span>HYDERABAD STUDIO</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
            Meet the founders
          </h2>

          <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
            You work directly with the founders—from brand strategy and design to Next.js engineering and Google search visibility.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Founder (Zain) */}
          <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 sm:p-10 shadow-sm flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative aspect-[4/5] w-28 sm:w-32 shrink-0 rounded-2xl overflow-hidden border border-neutral-800/15 bg-[#161616] shadow-md flex items-center justify-center">
                  {founder.photo ? (
                    <Image
                      src={founder.photo}
                      alt={`${founder.name} — ${founder.role}`}
                      fill
                      sizes="128px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-[#0B1736] border border-[#FEB005]/50 flex items-center justify-center text-2xl font-display font-extrabold text-[#FEB005]">
                      Z
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#3B5B72] font-bold">
                    {founder.role}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-[#172B3A]">
                    {founder.name}
                  </h3>
                  <p className="text-xs font-mono text-[#30383D]/75 uppercase tracking-wider">
                    BRAND STRATEGY · POSITIONING · CLIENT LEAD
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#30383D] leading-relaxed">
                <p>
                  Hi, I&apos;m Zain, founder of Vyoma Media in Hyderabad.
                  {founder.bioBackground ? ` ${founder.bioBackground}` : ""}{" "}
                  I work directly on every project, so you always talk to the person doing the work.
                </p>
                <p className="text-[#30383D]/85">
                  Whether we are shaping a brand identity, rebuilding a slow website on Next.js, or helping your business show up on Google, you get clear communication, practical advice, and work built to last.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              {linkedinUrl ? (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>
              ) : (
                <a
                  href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                    "Hi Zain, I met Vyoma Media and would like to connect."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <MessageSquare size={14} className="text-[#FEB005]" />
                  <span>Message Zain</span>
                </a>
              )}

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#DCE6EB]/40 border border-[#7899B0]/35 text-[#172B3A] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <Mail size={14} className="text-[#3B5B72]" />
                <span>{contact.email}</span>
              </a>
            </div>
          </div>

          {/* Card 2: Co-Founder (Moshin Khan) */}
          <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 sm:p-10 shadow-sm flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative aspect-[4/5] w-28 sm:w-32 shrink-0 rounded-2xl overflow-hidden border border-neutral-800/15 bg-[#161616] shadow-md">
                  <Image
                    src={cofounder.photo}
                    alt={`${cofounder.name} — ${cofounder.role}`}
                    fill
                    sizes="128px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#3B5B72] font-bold">
                    {cofounder.role}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-[#172B3A]">
                    {cofounder.name}
                  </h3>
                  <p className="text-xs font-mono text-[#30383D]/75 uppercase tracking-wider">
                    {cofounder.tagline}
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-[#30383D] leading-relaxed">
                <p>{cofounder.summary}</p>
                <p className="text-[#30383D]/85">{cofounder.story[0]}</p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/about#cofounder"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <span>Read Cofounder Story</span>
                <ArrowUpRight size={15} />
              </Link>

              {cofounderLinkedinUrl && (
                <a
                  href={cofounderLinkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#DCE6EB]/40 border border-[#7899B0]/35 text-[#172B3A] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} className="text-[#3B5B72]" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
