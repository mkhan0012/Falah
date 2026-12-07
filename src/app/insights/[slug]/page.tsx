import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  ListOrdered,
  Sparkles,
} from "lucide-react";
import { insights } from "@/data/insights";
import { siteConfig } from "@/config/site";
import InsightReadingProgress from "@/components/ui/InsightReadingProgress";

type Props = {
  params: Promise<{ slug: string }>;
};

type TocItem = {
  id: string;
  label: string;
};

function decodeBasicEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function prepareInsightContent(html: string): {
  processedHtml: string;
  toc: TocItem[];
} {
  const toc: TocItem[] = [];
  let index = 0;

  const processedHtml = html.replace(
    /<h3>([\s\S]*?)<\/h3>/gi,
    (_match, inner: string) => {
      index += 1;
      const plain = decodeBasicEntities(inner.replace(/<[^>]*>/g, "")).trim();
      const slugBase = plain
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const id = slugBase ? `${slugBase}-${index}` : `section-${index}`;
      toc.push({ id, label: plain });
      return `<h3 id="${id}">${inner}</h3>`;
    }
  );

  return { processedHtml, toc };
}

export async function generateStaticParams() {
  return insights.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) return {};

  return {
    title: `${insight.title} | Vyoma Media`,
    description:
      insight.excerpt ||
      `${insight.title} — positioning insights, SEO notes, and web strategy from Vyoma Media Hyderabad.`,
    alternates: {
      canonical: `https://vyomamedia.co.in/insights/${slug}`,
    },
    openGraph: {
      title: `${insight.title} | Vyoma Media`,
      description: insight.excerpt,
      type: "article",
      images: insight.heroImage ? [{ url: insight.heroImage }] : undefined,
    },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);

  if (!insight) {
    notFound();
  }

  const { processedHtml, toc } = prepareInsightContent(insight.content);
  const relatedInsights = insights.filter((i) => i.slug !== slug).slice(0, 3);
  const { founder } = siteConfig;

  return (
    <main className="bg-[#F1F3F1] text-[#0B1736] min-h-screen pt-32 md:pt-40 pb-28 selection:bg-[#7899B0] selection:text-white relative font-sans">
      <InsightReadingProgress />

      {/* Editorial Header & Hero */}
      <header className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] relative z-10 mb-12">
        <div className="max-w-4xl">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold tracking-widest text-[#3B5B72] hover:text-[#0B1736] transition-colors mb-8 uppercase group"
          >
            <ArrowLeft
              size={15}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span>Back to All Insights</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#0B1736] text-white text-[11px] font-mono font-bold uppercase tracking-wider">
              {insight.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#30383D]">
              <Clock size={12} className="text-[#3B5B72]" />
              {insight.readingTime}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#7899B0]/30 text-xs font-mono text-[#30383D]">
              <Calendar size={12} className="text-[#3B5B72]" />
              {insight.date}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[3.35rem] font-display font-extrabold tracking-tight text-[#0B1736] leading-[1.08] mb-8">
            {insight.title}
          </h1>

          {/* Author Byline Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#7899B0]/25">
            <div className="flex items-center gap-3.5">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#7899B0]/40 bg-[#161616] shrink-0">
                {founder.photo ? (
                  <Image
                    src={founder.photo}
                    alt={insight.author}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm font-display font-bold text-[#FEB005]">
                    {insight.author.charAt(0)}
                  </div>
                )}
              </div>
              <div>
                <p className="font-display font-bold text-sm sm:text-base text-[#0B1736] leading-tight">
                  {insight.author}
                </p>
                <p className="text-xs font-mono text-[#3B5B72]">
                  {insight.authorRole} · Hyderabad
                </p>
              </div>
            </div>

            <Link
              href="/about"
              className="text-xs font-mono font-semibold text-[#3B5B72] hover:text-[#0B1736] underline underline-offset-4 transition-colors"
            >
              Meet the Founders ↗
            </Link>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="mt-8 relative aspect-[16/9] max-h-[520px] w-full overflow-hidden rounded-3xl border border-[#7899B0]/30 bg-white shadow-lg">
          <Image
            src={insight.heroImage || "/images/mockups/bharat.jpg"}
            alt={insight.title}
            fill
            sizes="(max-width: 1200px) 100vw, 1180px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1736]/25 via-transparent to-transparent pointer-events-none" />
        </div>
      </header>

      {/* Main Two-Column Reading Experience */}
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Article Body Column */}
          <article className="lg:col-span-8 space-y-8 min-w-0">
            {/* Key Takeaway Callout */}
            {insight.excerpt && (
              <div className="rounded-2xl bg-white border border-[#7899B0]/25 border-l-4 border-l-[#FEB005] p-6 sm:p-7 shadow-xs">
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#3B5B72] mb-2">
                  <BookOpen size={14} className="text-[#FEB005]" />
                  <span>KEY TAKEAWAY</span>
                </div>
                <p className="text-base sm:text-lg text-[#0B1736] leading-relaxed font-medium">
                  {insight.excerpt}
                </p>
              </div>
            )}

            {/* Mobile TOC (shown on smaller screens before prose) */}
            {toc.length > 0 && (
              <nav
                aria-label="Article sections"
                className="lg:hidden rounded-2xl bg-white border border-[#7899B0]/25 p-5 shadow-xs"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#3B5B72] mb-3">
                  <ListOrdered size={14} />
                  <span>IN THIS ARTICLE</span>
                </div>
                <ol className="space-y-2">
                  {toc.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="flex items-baseline gap-2.5 text-sm text-[#30383D] hover:text-[#0B1736] font-medium transition-colors"
                      >
                        <span className="text-[11px] font-mono text-[#7899B0] shrink-0">
                          0{idx + 1}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Formatted Editorial Prose */}
            <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-6 sm:p-10 md:p-12 shadow-sm">
              <div
                className="insight-prose"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            </div>

            {/* Author & Studio Sign-Off Card */}
            <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-7 sm:p-9 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-[#7899B0]/30 bg-[#161616] shrink-0">
                  {founder.photo ? (
                    <Image
                      src={founder.photo}
                      alt={insight.author}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-lg font-display font-bold text-[#FEB005]">
                      {insight.author.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-mono font-bold text-[#3B5B72] uppercase tracking-wider">
                    WRITTEN BY {insight.author.toUpperCase()} · {insight.authorRole.toUpperCase()}
                  </div>
                  <p className="text-sm text-[#30383D] leading-relaxed max-w-md">
                    Published from our Hyderabad studio. Practical notes drawn directly from client builds and technical audits.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-[#172B3A] transition-all shadow-sm shrink-0 group"
              >
                <span>Discuss Your Site</span>
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
            </div>
          </article>

          {/* Sticky Editorial Sidebar (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {toc.length > 0 && (
              <nav
                aria-label="Table of contents"
                className="hidden lg:block rounded-3xl bg-white border border-[#7899B0]/25 p-6 shadow-xs"
              >
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-[#3B5B72] pb-3 mb-4 border-b border-[#7899B0]/20">
                  <ListOrdered size={14} />
                  <span>ON THIS PAGE</span>
                </div>
                <ul className="space-y-3">
                  {toc.map((item, idx) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="group flex items-start gap-3 text-sm text-[#30383D] hover:text-[#0B1736] leading-snug transition-colors"
                      >
                        <span className="text-[11px] font-mono font-bold text-[#7899B0] group-hover:text-[#1A73E8] mt-0.5 shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="group-hover:underline underline-offset-4">
                          {item.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Studio Action Card */}
            <div className="rounded-3xl bg-[#0B1736] text-[#F1F3F1] border border-[#7899B0]/30 p-7 shadow-lg space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono font-bold uppercase tracking-widest text-[#FEB005]">
                <Sparkles size={12} />
                <span>VYOMA MEDIA · HYDERABAD</span>
              </div>

              <h2 className="text-xl font-display font-extrabold text-white leading-snug">
                Want us to review your website or search rankings?
              </h2>

              <p className="text-sm text-[#DCE6EB] leading-relaxed">
                Get direct founder feedback on your site speed, brand clarity, and non-branded Google search visibility.
              </p>

              <div className="space-y-2.5 pt-1">
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#FEB005] hover:bg-white text-[#0B1736] font-mono text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <span>Request a Review</span>
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/keyword-tool"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-[#F1F3F1] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Free Keyword Planner</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Continue Reading Section */}
      {relatedInsights.length > 0 && (
        <section className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] mt-20 pt-14 border-t border-[#7899B0]/25 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#3B5B72] block mb-2">
                CONTINUE READING
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#0B1736]">
                More from Vyoma Insights
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#0B1736] hover:text-[#1A73E8] transition-colors"
            >
              <span>View All Articles</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedInsights.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group rounded-3xl bg-white border border-[#7899B0]/25 hover:border-[#0B1736]/40 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#F1F3F1] border border-[#7899B0]/20 mb-4">
                    <Image
                      src={item.heroImage}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 360px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 text-[11px] font-mono text-[#3B5B72] uppercase tracking-wider mb-2">
                    <span className="font-bold text-[#0B1736]">{item.category}</span>
                    <span>·</span>
                    <span>{item.readingTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0B1736] group-hover:text-[#1A73E8] transition-colors leading-snug mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#30383D]/85 line-clamp-2 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#7899B0]/20 flex items-center justify-between text-xs font-mono font-semibold text-[#3B5B72] group-hover:text-[#0B1736]">
                  <span>READ ARTICLE</span>
                  <ArrowUpRight size={14} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
