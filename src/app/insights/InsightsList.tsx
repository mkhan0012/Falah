"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Search } from "lucide-react";
import clsx from "clsx";
import EmptyState from "@/components/ui/EmptyState";
import { siteConfig } from "@/config/site";

type Insight = {
  slug: string;
  title: string;
  category: string;
  date: string;
  author?: string;
  heroImage?: string;
  readingTime?: string;
  excerpt?: string;
};

export default function InsightsList({ insights }: { insights: Insight[] }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = ["ALL", "STRATEGY", "DESIGN", "SEO", "PERSONAL BRANDING"];

  const filteredInsights = insights.filter((insight) => {
    const query = search.toLowerCase().trim();
    const matchesSearch =
      !query ||
      insight.title.toLowerCase().includes(query) ||
      insight.category.toLowerCase().includes(query) ||
      (insight.excerpt && insight.excerpt.toLowerCase().includes(query));
    const matchesCategory =
      activeCategory === "ALL" ||
      insight.category.toUpperCase() === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const showFeatured =
    activeCategory === "ALL" &&
    search.trim() === "" &&
    filteredInsights.length > 1;
  const featuredInsight = showFeatured ? filteredInsights[0] : null;
  const gridInsights = showFeatured
    ? filteredInsights.slice(1)
    : filteredInsights;

  const authorAvatar = siteConfig.founder.photo;

  return (
    <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px]">
      {/* Search & Filter Toolbar */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-6 mb-12 pb-8 border-b border-mist-blue">
        <div className="flex flex-wrap gap-2 sm:gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={clsx(
                "text-xs font-mono tracking-wider uppercase px-4 py-2 rounded-full border transition-all cursor-pointer",
                activeCategory === cat
                  ? "bg-deep-atmosphere text-white border-deep-atmosphere font-bold shadow-xs"
                  : "bg-white text-graphite/80 border-mist-blue hover:border-sky-slate/50 hover:text-deep-atmosphere"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-graphite/50"
          />
          <input
            type="text"
            placeholder="Search articles, topics..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-mist-blue rounded-full pl-11 pr-4 py-2.5 font-sans text-xs text-deep-atmosphere placeholder-graphite/40 focus:outline-none focus:border-sky-slate shadow-xs transition-colors"
          />
        </div>
      </div>

      {/* Featured Lead Article */}
      {featuredInsight && (
        <Link
          href={`/insights/${featuredInsight.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-3xl bg-white border border-mist-blue hover:border-sky-slate/60 p-6 sm:p-8 lg:p-10 mb-12 shadow-sm hover:shadow-[0_18px_48px_rgba(23,43,58,0.08)] transition-all"
        >
          <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cloud-white border border-mist-blue">
            <Image
              src={featuredInsight.heroImage || "/images/mockups/bharat.jpg"}
              alt={featuredInsight.title}
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              priority
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-wider">
              <span className="px-3 py-1 rounded-full bg-deep-atmosphere text-white font-bold">
                FEATURED · {featuredInsight.category}
              </span>
              {featuredInsight.readingTime && (
                <span className="inline-flex items-center gap-1 text-graphite/70">
                  <Clock size={12} />
                  {featuredInsight.readingTime}
                </span>
              )}
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-deep-atmosphere group-hover:text-[#1A73E8] transition-colors leading-[1.12]">
              {featuredInsight.title}
            </h2>

            {featuredInsight.excerpt && (
              <p className="text-sm sm:text-base text-graphite/80 leading-relaxed">
                {featuredInsight.excerpt}
              </p>
            )}

            <div className="pt-4 border-t border-mist-blue flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                {authorAvatar && (
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-mist-blue bg-[#161616] shrink-0">
                    <Image
                      src={authorAvatar}
                      alt={featuredInsight.author || "Zain"}
                      fill
                      sizes="32px"
                      className="object-cover object-top"
                    />
                  </div>
                )}
                <div className="text-xs font-mono text-graphite/75">
                  <span className="font-bold text-deep-atmosphere">
                    {featuredInsight.author || "Zain"}
                  </span>{" "}
                  · {featuredInsight.date}
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-deep-atmosphere group-hover:text-[#1A73E8] transition-colors">
                <span>Read Guide</span>
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Grid or Empty State */}
      {gridInsights.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {gridInsights.map((insight) => (
            <Link
              key={insight.slug}
              href={`/insights/${insight.slug}`}
              className="group rounded-3xl bg-white border border-mist-blue p-6 hover:border-sky-slate/60 shadow-xs hover:shadow-[0_12px_36px_rgba(23,43,58,0.08)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-cloud-white mb-6 border border-mist-blue">
                  <Image
                    src={insight.heroImage || "/images/mockups/bharat.jpg"}
                    alt={insight.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-atmosphere/25 via-transparent to-transparent opacity-40" />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono text-graphite/65 mb-3 uppercase tracking-wider">
                  <span className="px-2.5 py-0.5 rounded-full bg-mist-blue/50 text-deep-atmosphere font-bold">
                    {insight.category}
                  </span>
                  {insight.readingTime && (
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} />
                      {insight.readingTime}
                    </span>
                  )}
                  <span>·</span>
                  <span>{insight.date}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-bold text-deep-atmosphere group-hover:text-[#1A73E8] transition-colors leading-snug mb-3">
                  {insight.title}
                </h3>

                {insight.excerpt && (
                  <p className="text-sm text-graphite/80 leading-relaxed line-clamp-3 mb-5">
                    {insight.excerpt}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-mist-blue flex items-center justify-between text-xs font-mono text-graphite/70 group-hover:text-deep-atmosphere transition-colors">
                <div className="flex items-center gap-2">
                  {authorAvatar && (
                    <div className="relative w-6 h-6 rounded-full overflow-hidden border border-mist-blue bg-[#161616] shrink-0">
                      <Image
                        src={authorAvatar}
                        alt={insight.author || "Zain"}
                        fill
                        sizes="24px"
                        className="object-cover object-top"
                      />
                    </div>
                  )}
                  <span>By {insight.author || "Zain"}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold">
                  READ ARTICLE
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-sky-slate group-hover:text-[#1A73E8] transition-transform"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No insights match your query"
          description="Try broadening your search term or exploring a different category filter above."
          onReset={() => {
            setSearch("");
            setActiveCategory("ALL");
          }}
          suggestions={["SEO", "Strategy", "Design", "Personal Branding"]}
          onSelectSuggestion={(sug) => {
            setSearch(sug);
          }}
        />
      )}
    </div>
  );
}
