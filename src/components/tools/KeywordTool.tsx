"use client";

import { useState, useEffect } from "react";
import { Search, AlertCircle, CheckCircle2, ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import EmptyState from "@/components/ui/EmptyState";

type IntentStage = "Commercial & Local" | "Comparison & Cost" | "Problem & AI Questions";

interface KeywordIdea {
  keyword: string;
  stage: IntentStage;
  recommendedPage: string;
}

const buildKeywordPlan = (query: string, location: string): KeywordIdea[] | null => {
  const clean = query.trim().toLowerCase();
  if (!clean || clean === "noresults" || clean === "empty") {
    return null;
  }

  const city = location.trim() || "Hyderabad";

  return [
    { keyword: `${clean} in ${city}`, stage: "Commercial & Local", recommendedPage: "Local landing / service page" },
    { keyword: `best ${clean} company ${city}`, stage: "Commercial & Local", recommendedPage: "Case study & service overview" },
    { keyword: `${clean} services India`, stage: "Commercial & Local", recommendedPage: "Core offering page" },
    { keyword: `hire ${clean} agency`, stage: "Commercial & Local", recommendedPage: "Service + contact CTA page" },

    { keyword: `${clean} cost in ${city}`, stage: "Comparison & Cost", recommendedPage: "Pricing factors & FAQ section" },
    { keyword: `${clean} vs in-house team`, stage: "Comparison & Cost", recommendedPage: "Comparison guide" },
    { keyword: `how to choose a ${clean} partner`, stage: "Comparison & Cost", recommendedPage: "Buyer checklist article" },
    { keyword: `${clean} deliverables and timeline`, stage: "Comparison & Cost", recommendedPage: "Process & scope breakdown" },

    { keyword: `how does ${clean} work`, stage: "Problem & AI Questions", recommendedPage: "Educational guide (FAQ schema)" },
    { keyword: `common ${clean} mistakes`, stage: "Problem & AI Questions", recommendedPage: "Diagnostic blog article" },
    { keyword: `what results to expect from ${clean}`, stage: "Problem & AI Questions", recommendedPage: "Honest expectation guide" },
    { keyword: `${clean} checklist before starting`, stage: "Problem & AI Questions", recommendedPage: "Download / prep checklist" },
  ];
};

export default function KeywordTool() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("Hyderabad");
  const [activeStage, setActiveStage] = useState<"ALL" | IntentStage>("ALL");
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [ideas, setIdeas] = useState<KeywordIdea[] | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    if (!q || q.trim().length < 2) return;

    const frameId = window.requestAnimationFrame(() => {
      setQuery(q);
      setHasSearched(true);
      setIdeas(buildKeywordPlan(q, "Hyderabad"));
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const runPlanner = (targetQuery: string, targetLocation: string) => {
    const trimmed = targetQuery.trim();
    if (!trimmed) {
      setErrorMsg("Please enter a service, product, or industry keyword to map query ideas.");
      return;
    }
    if (trimmed.length < 2) {
      setErrorMsg("Please enter at least 2 characters.");
      return;
    }

    setErrorMsg(null);
    setHasSearched(true);
    setActiveStage("ALL");
    setIdeas(buildKeywordPlan(trimmed, targetLocation));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    runPlanner(query, location);
  };

  const filteredIdeas = ideas
    ? activeStage === "ALL"
      ? ideas
      : ideas.filter((item) => item.stage === activeStage)
    : [];

  const handleCopyAll = async () => {
    if (!filteredIdeas.length) return;
    const text = filteredIdeas
      .map((item) => `${item.keyword} [${item.stage}] -> ${item.recommendedPage}`)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted browsers
    }
  };

  const getStageColor = (stage: IntentStage) => {
    if (stage === "Commercial & Local") return "text-emerald-800 bg-emerald-50 border-emerald-200";
    if (stage === "Comparison & Cost") return "text-sky-slate bg-mist-blue/40 border-sky-slate/30";
    return "text-amber-800 bg-amber-50 border-amber-200";
  };

  return (
    <section className="relative py-24 md:py-32 bg-cloud-white text-deep-atmosphere min-h-screen overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1360px] relative z-10">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-14 md:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-sky-slate/30 text-xs font-mono text-sky-slate mb-6 uppercase tracking-widest font-semibold shadow-xs">
            FREE KEYWORD &amp; INTENT PLANNER
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-deep-atmosphere mb-6 leading-[1.05] uppercase">
            Map Buyer Search <span className="text-sky-slate">Intent &amp; Topics.</span>
          </h1>

          <p className="text-base sm:text-lg text-graphite/80 max-w-2xl mx-auto leading-relaxed">
            Enter a service or product category and target city to organize commercial, comparison, and question-based search queries across your website pages.
          </p>
        </div>

        {/* Limitations & Transparency Notice */}
        <div className="max-w-3xl mx-auto mb-8 rounded-2xl bg-white border border-mist-blue p-4 sm:p-5 text-xs font-sans text-graphite/80 leading-relaxed shadow-xs">
          <strong className="text-deep-atmosphere">Data Scope Note:</strong> This free planner generates structured query patterns instantaneously without connecting to Google Ads Keyword Planner or a paid clickstream API—so exact monthly search volume, difficulty scores, and CPC bids are intentionally omitted rather than estimated randomly. For verified regional search volumes, combine these queries with Google Keyword Planner or Google Search Console.
        </div>

        {/* Search Input Bar */}
        <div className="max-w-3xl mx-auto mb-14">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="keyword-seed-input" className="sr-only">
                Seed keyword or industry
              </label>
              <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2 text-graphite/50" />
              <input
                id="keyword-seed-input"
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter a service or product (e.g., industrial hydraulics, dental clinic)"
                className="w-full bg-white border border-mist-blue hover:border-sky-slate/50 focus:border-sky-slate focus:ring-2 focus:ring-sky-slate/20 rounded-full py-4 pl-14 pr-6 text-base text-deep-atmosphere placeholder-graphite/40 outline-none transition-all shadow-xs"
              />
            </div>

            <div className="sm:w-44">
              <label htmlFor="keyword-city-input" className="sr-only">
                Target city or region
              </label>
              <input
                id="keyword-city-input"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City (Hyderabad)"
                className="w-full bg-white border border-mist-blue hover:border-sky-slate/50 focus:border-sky-slate focus:ring-2 focus:ring-sky-slate/20 rounded-full py-4 px-5 text-base text-deep-atmosphere placeholder-graphite/40 outline-none transition-all shadow-xs"
              />
            </div>

            <button
              type="submit"
              className="shrink-0 bg-deep-atmosphere hover:bg-sky-slate text-white font-mono font-bold text-xs uppercase tracking-widest px-8 py-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              GENERATE PLAN ↗
            </button>
          </form>

          {errorMsg && (
            <div className="mt-4 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-mono flex items-center gap-2">
              <AlertCircle size={16} className="shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {hasSearched && ideas && (
            <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono flex items-center gap-2">
              <CheckCircle2 size={16} className="shrink-0" />
              <span>Generated {ideas.length} buyer-stage query templates for &ldquo;{query.trim()}&rdquo; ({location.trim() || "Hyderabad"}).</span>
            </div>
          )}

          {/* Quick Suggestion Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <span className="text-xs font-mono text-graphite/60">Examples:</span>
            {["industrial hydraulics", "orthopedic clinic", "next.js web design", "luxury real estate"].map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setQuery(chip);
                  runPlanner(chip, location);
                }}
                className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white hover:bg-deep-atmosphere text-graphite hover:text-white border border-mist-blue shadow-xs transition-colors cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Results Area */}
        {hasSearched && (
          <div className="max-w-4xl mx-auto">
            {ideas ? (
              <div className="space-y-8">
                {/* Filter & Copy Controls */}
                <div className="rounded-3xl bg-white border border-mist-blue overflow-hidden shadow-xs">
                  <div className="p-6 border-b border-mist-blue flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="font-display font-bold text-lg text-deep-atmosphere">
                        Structured Query Map for &ldquo;{query.trim()}&rdquo;
                      </h2>
                      <p className="text-xs font-sans text-graphite/70 mt-0.5">
                        Grouped by funnel intent and suggested target page type.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyAll}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-mist-blue bg-cloud-white hover:border-sky-slate text-xs font-mono font-bold text-deep-atmosphere transition-colors cursor-pointer self-start sm:self-auto"
                    >
                      {copied ? <Check size={14} className="text-emerald-700" /> : <Copy size={14} />}
                      <span>{copied ? "COPIED" : "COPY LIST"}</span>
                    </button>
                  </div>

                  {/* Stage Filters */}
                  <div className="px-6 py-4 bg-cloud-white/60 border-b border-mist-blue flex flex-wrap gap-2">
                    {(["ALL", "Commercial & Local", "Comparison & Cost", "Problem & AI Questions"] as const).map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setActiveStage(stage)}
                        className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                          activeStage === stage
                            ? "bg-deep-atmosphere text-white border-deep-atmosphere font-bold"
                            : "bg-white text-graphite/80 border-mist-blue hover:border-sky-slate"
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>

                  <div className="divide-y divide-mist-blue">
                    {filteredIdeas.map((item, i) => (
                      <div
                        key={i}
                        className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:bg-cloud-white/60 transition-colors"
                      >
                        <div className="space-y-1">
                          <div className="text-base font-sans font-semibold text-deep-atmosphere">
                            {item.keyword}
                          </div>
                          <div className="text-xs font-mono text-graphite/70">
                            Suggested page: {item.recommendedPage}
                          </div>
                        </div>

                        <span className={`px-3 py-1 text-xs font-mono font-semibold rounded-full border shrink-0 ${getStageColor(item.stage)}`}>
                          {item.stage}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Next Step CTA */}
                <div className="rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-deep-atmosphere">
                      Need real Google Search Console &amp; volume checks for your sector?
                    </h3>
                    <p className="text-sm text-graphite/80 max-w-xl">
                      Request an SEO review and we will check live keyword demand, your existing Search Console baseline, and technical index health.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="shrink-0 bg-deep-atmosphere hover:bg-sky-slate text-white font-mono font-bold text-xs uppercase px-7 py-4 rounded-full transition-all flex items-center gap-2 shadow-md tracking-wider"
                  >
                    REQUEST SEO REVIEW <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ) : (
              <EmptyState
                title={`No plan generated for "${query}"`}
                description="Enter a real product or service term (or choose an example below) to generate a grouped query structure."
                onReset={() => {
                  setQuery("");
                  setHasSearched(false);
                  setIdeas(null);
                }}
                onSelectSuggestion={(sug) => {
                  setQuery(sug);
                  runPlanner(sug, location);
                }}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
