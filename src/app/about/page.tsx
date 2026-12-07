import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Zain, Moshin Khan & Vyoma Media | Branding, Web & SEO in Hyderabad",
  description:
    "Meet Zain and Moshin Khan, founders of Vyoma Media in Hyderabad. We build brands, fast websites, and Google rankings for businesses across healthcare, real estate, and manufacturing.",
  alternates: {
    canonical: "https://vyomamedia.co.in/about",
  },
};

export default function AboutPage() {
  const { founder, cofounder, socials, contact, business } = siteConfig;
  const linkedinUrl = socials.founderLinkedin || socials.linkedin;
  const cofounderLinkedinUrl = cofounder.linkedin || socials.linkedin;

  return (
    <main className="bg-[#F4F4F2] text-[#1C1C1C] min-h-screen selection:bg-[#141414] selection:text-[#F4F4F2] relative overflow-hidden font-sans">
      {/* 1. Monochrome Studio Hero & Founder Diptych */}
      <section className="relative bg-[#121212] text-[#F5F5F3] pt-36 md:pt-44 pb-20 sm:pb-24 border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 bg-noise opacity-50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.07),transparent_60%)]"
          aria-hidden="true"
        />

        <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-end">
            {/* Left: Studio Thesis */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/15 text-[11px] font-mono text-[#D4D4D4] uppercase tracking-[0.18em]">
                <MapPin size={12} className="text-[#F5F5F3]" />
                <span>{business.areaAddress} · Est. {siteConfig.established}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] font-display font-extrabold tracking-tight text-[#F5F5F3] leading-[1.04]">
                Two founders.{" "}
                <span className="editorial-italic font-normal text-[#D4D4D4] block sm:inline">
                  One studio built to last.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#C8C8C4] leading-relaxed max-w-xl">
                Vyoma Media is a Hyderabad branding, Next.js web engineering, and organic search studio founded by{" "}
                <span className="text-[#F5F5F3] font-medium">{founder.name}</span> and{" "}
                <span className="text-[#F5F5F3] font-medium">{cofounder.name}</span>. You work directly with the people shaping your brand and writing the code.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#founder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5F5F3] hover:bg-white text-[#121212] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>{founder.name} — Founder</span>
                  <ArrowDownRight size={14} />
                </a>
                <a
                  href="#cofounder"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F3] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>{cofounder.name} — Co-Founder</span>
                  <ArrowDownRight size={14} />
                </a>
              </div>
            </div>

            {/* Right: Matching Studio Portrait Diptych */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {/* Founder Portrait Card */}
                <a
                  href="#founder"
                  className="group block rounded-2xl bg-[#1A1A1A] border border-white/12 hover:border-white/35 overflow-hidden transition-all duration-300 shadow-2xl"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1D1D1D]">
                    {founder.photo ? (
                      <Image
                        src={founder.photo}
                        alt={`${founder.name} — ${founder.role}`}
                        fill
                        sizes="(max-width: 768px) 45vw, 260px"
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        priority
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-3xl font-display font-extrabold text-white">
                        Z
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121212]/90 via-[#121212]/40 to-transparent" />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-2 bg-[#171717] border-t border-white/10">
                    <div>
                      <p className="font-display font-bold text-base sm:text-lg text-[#F5F5F3] leading-tight">
                        {founder.name}
                      </p>
                      <p className="text-[11px] font-mono text-[#A3A3A3] uppercase tracking-wider mt-0.5">
                        Founder
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#A3A3A3] group-hover:text-white transition-colors shrink-0"
                    />
                  </div>
                </a>

                {/* Co-Founder Portrait Card */}
                <a
                  href="#cofounder"
                  className="group block rounded-2xl bg-[#1A1A1A] border border-white/12 hover:border-white/35 overflow-hidden transition-all duration-300 shadow-2xl"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#1D1D1D]">
                    <Image
                      src={cofounder.photo}
                      alt={`${cofounder.name} — ${cofounder.role}`}
                      fill
                      sizes="(max-width: 768px) 45vw, 260px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      priority
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#121212]/90 via-[#121212]/40 to-transparent" />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-2 bg-[#171717] border-t border-white/10">
                    <div>
                      <p className="font-display font-bold text-base sm:text-lg text-[#F5F5F3] leading-tight">
                        {cofounder.name}
                      </p>
                      <p className="text-[11px] font-mono text-[#A3A3A3] uppercase tracking-wider mt-0.5">
                        Co-Founder
                      </p>
                    </div>
                    <ArrowUpRight
                      size={15}
                      className="text-[#A3A3A3] group-hover:text-white transition-colors shrink-0"
                    />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Individual Founder & Co-Founder Stories */}
      <section className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] py-16 sm:py-24 space-y-10 relative z-10">
        {/* 01 — Founder Card (Zain) */}
        <article
          id="founder"
          className="rounded-3xl bg-white border border-neutral-200/90 p-7 sm:p-12 lg:p-14 shadow-[0_8px_36px_rgba(18,18,18,0.04)] scroll-mt-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Founder Portrait */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] w-full max-w-[300px] mx-auto lg:mx-0 rounded-2xl overflow-hidden border border-neutral-200 bg-[#1B1B1B] shadow-lg flex items-center justify-center">
                {founder.photo ? (
                  <Image
                    src={founder.photo}
                    alt={`${founder.name}, ${founder.role}`}
                    fill
                    sizes="300px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-3">
                    <div className="w-20 h-20 rounded-full bg-[#121212] border border-white/20 flex items-center justify-center text-3xl font-display font-extrabold text-white">
                      Z
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 text-center lg:text-left max-w-[300px] mx-auto lg:mx-0">
                <p className="font-display font-bold text-lg text-[#141414]">
                  {founder.name}
                </p>
                <p className="text-xs font-mono text-[#595959] uppercase tracking-wider font-medium">
                  {founder.role}
                </p>
              </div>
            </div>

            {/* Founder Story */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4F4F2] border border-neutral-300/80 text-[11px] font-mono text-[#262626] uppercase tracking-[0.18em] font-semibold">
                <span>01 · FOUNDER STORY</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#141414] leading-tight">
                Meet {founder.name}, Founder of Vyoma Media.
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-[#2E2E2E] leading-relaxed">
                <p>
                  Hi, I&apos;m Zain, founder of Vyoma Media in Hyderabad.
                  {founder.bioBackground ? ` ${founder.bioBackground}` : ""}{" "}
                  I work directly on every project, so you always talk to the person doing the work.
                </p>
                <p className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                  We help founders and businesses in healthcare, real estate, manufacturing, and B2B build a clear brand identity, a fast website on Next.js, and steady Google search rankings so enquiries keep coming without paying for ads every month.
                </p>
              </div>

              {/* Direct Contact */}
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {linkedinUrl ? (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-black text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                      contact.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#141414] hover:bg-black text-white font-mono text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <MessageSquare size={14} className="text-[#D4D4D4]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#F4F4F2] border border-neutral-300 text-[#141414] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* 02 — Co-Founder Card (Moshin Khan) */}
        <article
          id="cofounder"
          className="rounded-3xl bg-[#161616] text-[#F5F5F3] border border-white/10 p-7 sm:p-12 lg:p-14 shadow-2xl scroll-mt-32"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Co-Founder Portrait (Right on Desktop, Top on Mobile) */}
            <div className="lg:col-span-4 lg:order-2">
              <div className="relative aspect-[4/5] w-full max-w-[300px] mx-auto lg:ml-auto lg:mr-0 rounded-2xl overflow-hidden border border-white/15 bg-[#1D1D1D] shadow-xl">
                <Image
                  src={cofounder.photo}
                  alt={`${cofounder.name}, ${cofounder.role}`}
                  fill
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-4 text-center lg:text-right max-w-[300px] mx-auto lg:ml-auto lg:mr-0">
                <p className="font-display font-bold text-lg text-[#F5F5F3]">
                  {cofounder.name}
                </p>
                <p className="text-xs font-mono text-[#A3A3A3] uppercase tracking-wider font-medium">
                  {cofounder.role}
                </p>
              </div>
            </div>

            {/* Co-Founder Story */}
            <div className="lg:col-span-8 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-mono text-[#E5E5E5] uppercase tracking-[0.18em] font-semibold">
                <span>02 · CO-FOUNDER STORY</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#F5F5F3] leading-tight">
                Meet {cofounder.name}, Co-Founder of Vyoma Media.
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#C8C8C4] leading-relaxed">
                {cofounder.story.map((paragraph, index) => (
                  <p
                    key={index}
                    className={index === 0 ? "text-base sm:text-lg text-[#F5F5F3]" : ""}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                {cofounderLinkedinUrl ? (
                  <a
                    href={cofounderLinkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5F5F3] hover:bg-white text-[#121212] font-mono text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <a
                    href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(
                      "Hi Moshin, I read your story on Vyoma Media and would like to connect."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5F5F3] hover:bg-white text-[#121212] font-mono text-xs font-semibold uppercase tracking-wider transition-all shadow-sm"
                  >
                    <MessageSquare size={14} className="text-[#121212]" />
                    <span>Message Moshin on WhatsApp</span>
                  </a>
                )}

                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-[#F5F5F3] font-mono text-xs font-semibold uppercase tracking-wider transition-all"
                >
                  <span>See Our Work</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 3. Core Services Summary */}
      <section className="bg-[#121212] text-[#F5F5F3] border-t border-white/10 py-16 sm:py-20 relative z-10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1180px] space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A3A3A3] block mb-2">
                WHAT WE BUILD TOGETHER
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#F5F5F3]">
                Strategy, design, and engineering under one roof.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5F5F3] hover:text-white underline underline-offset-4 shrink-0"
            >
              <span>Book an Intro Call</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {[
              {
                title: "Brand & Positioning",
                desc: "Logo, visual identity, and clear messaging.",
                href: "/services/branding",
              },
              {
                title: "Custom Websites",
                desc: "Fast Next.js builds structured for mobile visitors.",
                href: "/services/web-development",
              },
              {
                title: "Google & Local SEO",
                desc: "Rankings, Google Business Profile, and regional content.",
                href: "/services/seo",
              },
              {
                title: "Enquiry Tracking",
                desc: "Clear reporting tied to calls, forms, and WhatsApp leads.",
                href: "/services/digital-marketing",
              },
            ].map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="rounded-2xl bg-[#1A1A1A] border border-white/10 hover:border-white/35 p-6 transition-all space-y-2.5 group"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-lg text-[#F5F5F3]">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    size={15}
                    className="text-[#A3A3A3] group-hover:text-white transition-colors"
                  />
                </div>
                <p className="text-sm text-[#B8B8B4] leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
