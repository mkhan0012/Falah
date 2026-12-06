"use client";

import Image from "next/image";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function VyomaFounder() {
  const { founder, socials, contact } = siteConfig;
  const linkedinUrl = socials.founderLinkedin || socials.linkedin;

  return (
    <section className="relative py-24 sm:py-32 bg-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Founder Photo */}
            <div className="lg:col-span-4">
              <div className="relative aspect-square w-full max-w-[320px] mx-auto lg:mx-0 rounded-3xl overflow-hidden border border-[#7899B0]/30 bg-[#172B3A] shadow-md flex items-center justify-center">
                {founder.photo ? (
                  <Image
                    src={founder.photo}
                    alt={`${founder.name} — ${founder.role}`}
                    fill
                    sizes="(max-width: 1024px) 320px, 320px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-3">
                    <div className="w-20 h-20 rounded-full bg-[#0B1736] border border-[#FEB005]/50 flex items-center justify-center text-3xl font-display font-extrabold text-[#FEB005]">
                      Z
                    </div>
                    <div>
                      <p className="font-display font-bold text-lg text-[#F1F3F1]">
                        {founder.name}
                      </p>
                      <p className="text-xs font-mono text-[#93B2C8] uppercase tracking-wider">
                        {founder.role}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Plain Founder Intro + LinkedIn CTA */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCE6EB]/50 border border-[#7899B0]/30 text-xs font-mono uppercase tracking-widest text-[#172B3A] font-semibold">
                <span>HYDERABAD STUDIO</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
                Meet the founder
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-[#30383D] leading-relaxed max-w-2xl">
                <p>
                  Hi, I&apos;m Zain, founder of Vyoma Media in Hyderabad.
                  {founder.bioBackground ? ` ${founder.bioBackground}` : ""}{" "}
                  I work directly on every project, so you always talk to the person doing the work.
                </p>
                <p className="text-sm sm:text-base text-[#30383D]/85">
                  Whether we are shaping a brand identity, rebuilding a slow website on Next.js, or helping your business show up on Google, you get clear communication, practical advice, and work built to last.
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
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
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                  >
                    <MessageSquare size={14} className="text-[#FEB005]" />
                    <span>Message Zain on WhatsApp</span>
                  </a>
                )}

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#DCE6EB]/40 border border-[#7899B0]/35 text-[#172B3A] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <Mail size={14} className="text-[#3B5B72]" />
                  <span>{contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
