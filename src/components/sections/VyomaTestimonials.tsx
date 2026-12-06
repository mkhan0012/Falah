"use client";

import { ExternalLink, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export interface ClientReview {
  name: string;
  company: string;
  quote: string;
}

// Populate once Zain collects real Google Business Profile reviews (Task 8)
export const clientReviews: ClientReview[] = [];

export default function VyomaTestimonials() {
  if (clientReviews.length === 0) {
    return null;
  }

  return (
    <section className="relative py-24 sm:py-32 bg-[#F1F3F1] border-b border-[#7899B0]/25 overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#3B5B72] font-bold block">
              CLIENT REVIEWS
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
              What clients say
            </h2>
          </div>

          {siteConfig.business.googleBusinessUrl && (
            <a
              href={siteConfig.business.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#7899B0]/30 hover:border-[#172B3A] text-xs font-mono font-bold uppercase tracking-wider text-[#172B3A] transition-colors self-start md:self-auto"
            >
              <span>View Google Reviews</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {clientReviews.map((review) => (
            <div
              key={`${review.name}-${review.company}`}
              className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 flex flex-col justify-between shadow-sm space-y-6"
            >
              <div className="space-y-4">
                <Quote size={20} className="text-[#D3A56C]" />
                <p className="text-sm sm:text-base text-[#30383D] leading-relaxed font-sans">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-[#7899B0]/20">
                <p className="font-display font-bold text-base text-[#172B3A]">
                  {review.name}
                </p>
                <p className="text-xs font-mono text-[#3B5B72] uppercase">
                  {review.company}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
