import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Zain & Vyoma Media | Branding, Web & SEO in Hyderabad",
  description:
    "Meet Zain, founder of Vyoma Media in Hyderabad. We build brands, fast websites, and Google rankings for businesses across healthcare, real estate, and manufacturing.",
  alternates: {
    canonical: "https://vyomamedia.co.in/about",
  },
};

export default function AboutPage() {
  const { founder, socials, contact, business } = siteConfig;
  const linkedinUrl = socials.founderLinkedin || socials.linkedin;

  return (
    <main className="pt-36 md:pt-44 pb-28 bg-[#F1F3F1] text-[#30383D] min-h-screen selection:bg-[#7899B0] selection:text-white relative overflow-hidden font-sans">
      {/* 1. Opens with the Founder (Task 10: under 250 words, no slogans) */}
      <section className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1160px] mb-16 relative z-10">
        <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Founder Photo */}
            <div className="lg:col-span-4">
              <div className="relative aspect-square w-full max-w-[300px] mx-auto lg:mx-0 rounded-3xl overflow-hidden border border-[#7899B0]/30 bg-[#172B3A] shadow-md flex items-center justify-center">
                {founder.photo ? (
                  <Image
                    src={founder.photo}
                    alt={`${founder.name}, ${founder.role}`}
                    fill
                    sizes="300px"
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-8 space-y-3">
                    <div className="w-20 h-20 rounded-full bg-[#0B1736] border border-[#FEB005]/50 flex items-center justify-center text-3xl font-display font-extrabold text-[#FEB005]">
                      Z
                    </div>
                    <div>
                      <p className="font-display font-bold text-lg text-[#F1F3F1]">{founder.name}</p>
                      <p className="text-xs font-mono text-[#93B2C8] uppercase tracking-wider">
                        {founder.role}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Founder Story & Hyderabad Base */}
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#3B5B72] uppercase tracking-widest font-semibold">
                <MapPin size={14} className="text-[#D3A56C]" />
                <span>{business.areaAddress}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-tight">
                Meet Zain, founder of Vyoma Media.
              </h1>

              <div className="space-y-4 text-base sm:text-lg text-[#30383D] leading-relaxed">
                <p>
                  Hi, I&apos;m Zain, founder of Vyoma Media in Hyderabad.
                  {founder.bioBackground ? ` ${founder.bioBackground}` : ""}{" "}
                  I work directly on every project, so you always talk to the person doing the work.
                </p>
                <p className="text-sm sm:text-base text-[#30383D]/90">
                  We help founders and businesses in healthcare, real estate, manufacturing, and B2B build a clear brand identity, a fast website on Next.js, and steady Google search rankings so enquiries keep coming without paying for ads every month.
                </p>
              </div>

              {/* LinkedIn + Direct Contact */}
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
                      contact.whatsappMessage
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                  >
                    <MessageSquare size={14} className="text-[#FEB005]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                )}

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#DCE6EB]/40 border border-[#7899B0]/35 text-[#172B3A] font-mono text-xs font-bold uppercase tracking-wider transition-all"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services Summary */}
      <section className="container mx-auto px-5 sm:px-6 md:px-12 max-w-[1160px] relative z-10">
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
              className="rounded-2xl bg-white border border-[#7899B0]/25 hover:border-[#172B3A] p-6 transition-all space-y-2 shadow-xs group"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-[#172B3A]">{item.title}</h2>
                <ArrowUpRight
                  size={15}
                  className="text-[#3B5B72] group-hover:text-[#172B3A] transition-colors"
                />
              </div>
              <p className="text-sm text-[#30383D]/85 leading-relaxed">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
