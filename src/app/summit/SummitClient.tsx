"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, MessageSquare, Mail, Download, AlertCircle } from "lucide-react";
import { submitContact } from "@/app/actions/submitContact";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

export default function SummitClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !phone.trim() || !website.trim()) {
      setError("Please fill in your name, WhatsApp number, and website or Instagram link.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitContact({
        name: name.trim(),
        email: "",
        company: company.trim() || undefined,
        phone: phone.trim(),
        website: website.trim(),
        needs: ["Free Online Presence Audit (Invest Telangana Summit)"],
        message: `Summit audit request for ${website.trim()}${company.trim() ? ` (${company.trim()})` : ""}`,
        honeypot,
        source: "summit",
      });

      if (result.error) {
        setError(result.error);
      } else {
        trackEvent("summit_audit_request", { source: "summit" });
        setIsSuccess(true);
      }
    } catch {
      setError("Something went wrong. Please message us on WhatsApp or email info@vyomamedia.co.in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F1F3F1] text-[#30383D] pt-28 sm:pt-32 pb-16 px-4 sm:px-6 font-sans flex items-center">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Headline, Form & Direct Contact */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-[#3B5B72] font-bold">
                INVEST TELANGANA GLOBAL SUMMIT · VYOMA MEDIA
              </p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-[#172B3A] leading-[1.08]">
                Free online presence audit for Invest Telangana delegates
              </h1>
              <p className="text-base sm:text-lg text-[#30383D] leading-relaxed">
                Send us your website. Within 1–2 business days we will share practical notes on what is stopping customers from finding and trusting your business online.
              </p>
            </div>

            {isSuccess ? (
              <div className="rounded-3xl bg-white border border-[#7899B0]/30 p-8 sm:p-10 shadow-sm space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 size={26} />
                </div>
                <p className="text-xl sm:text-2xl font-display font-bold text-[#172B3A]">
                  Thank you. We will message you on WhatsApp within 1–2 business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    setName("");
                    setCompany("");
                    setPhone("");
                    setWebsite("");
                  }}
                  className="text-xs font-mono text-[#3B5B72] hover:text-[#172B3A] underline cursor-pointer"
                >
                  Submit another website
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl bg-white border border-[#7899B0]/25 p-6 sm:p-8 shadow-sm space-y-4"
              >
                <input
                  type="text"
                  name="honeypot"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-mono text-red-700">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="summit-name" className="text-xs font-mono font-bold uppercase text-[#172B3A]">
                      Name *
                    </label>
                    <input
                      id="summit-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-[#F1F3F1]/60 border border-[#7899B0]/25 rounded-xl px-4 py-3 text-base sm:text-sm text-[#172B3A] focus:outline-none focus:border-[#172B3A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="summit-company" className="text-xs font-mono font-bold uppercase text-[#172B3A]">
                      Company
                    </label>
                    <input
                      id="summit-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="w-full bg-[#F1F3F1]/60 border border-[#7899B0]/25 rounded-xl px-4 py-3 text-base sm:text-sm text-[#172B3A] focus:outline-none focus:border-[#172B3A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="summit-phone" className="text-xs font-mono font-bold uppercase text-[#172B3A]">
                      WhatsApp number *
                    </label>
                    <input
                      id="summit-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#F1F3F1]/60 border border-[#7899B0]/25 rounded-xl px-4 py-3 text-base sm:text-sm text-[#172B3A] focus:outline-none focus:border-[#172B3A]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="summit-website" className="text-xs font-mono font-bold uppercase text-[#172B3A]">
                      Website or Instagram link *
                    </label>
                    <input
                      id="summit-website"
                      type="text"
                      required
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourwebsite.com or @handle"
                      className="w-full bg-[#F1F3F1]/60 border border-[#7899B0]/25 rounded-xl px-4 py-3 text-base sm:text-sm text-[#172B3A] focus:outline-none focus:border-[#172B3A]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-[#172B3A] hover:bg-[#0B1736] text-white font-mono text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-md disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? "Sending..." : "Get my free audit"}
                </button>
              </form>
            )}

            {/* Under the form: Green Chat on WhatsApp button + email */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  "Hi Zain, I met you at the Invest Telangana Global Summit and would like a free online presence audit."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-mono text-xs font-bold uppercase tracking-wider transition-colors shadow-sm"
              >
                <MessageSquare size={15} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2 text-xs sm:text-sm font-mono font-semibold text-[#172B3A] hover:text-[#3B5B72] transition-colors"
              >
                <Mail size={15} className="text-[#3B5B72]" />
                <span>{siteConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Scannable QR Code Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white border border-[#7899B0]/25 p-6 sm:p-8 shadow-sm text-center space-y-5">
              <div className="space-y-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#3B5B72]">
                  SCAN TO OPEN THIS PAGE
                </p>
                <p className="text-sm font-sans text-[#30383D]">
                  vyomamedia.co.in/summit
                </p>
              </div>

              <div className="relative w-52 h-52 sm:w-56 sm:h-56 mx-auto rounded-2xl border border-[#7899B0]/20 bg-white p-3 shadow-xs">
                <Image
                  src="/images/summit-qr.png"
                  alt="QR code for vyomamedia.co.in/summit"
                  fill
                  sizes="224px"
                  className="object-contain p-2"
                  priority
                />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href="/images/summit-qr.png"
                  download="vyoma-summit-qr.png"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1F3F1] hover:bg-[#DCE6EB] border border-[#7899B0]/25 text-[11px] font-mono font-bold text-[#172B3A] transition-colors"
                >
                  <Download size={13} />
                  <span>Download PNG</span>
                </a>
                <a
                  href="/images/summit-qr.svg"
                  download="vyoma-summit-qr.svg"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F1F3F1] hover:bg-[#DCE6EB] border border-[#7899B0]/25 text-[11px] font-mono font-bold text-[#172B3A] transition-colors"
                >
                  <Download size={13} />
                  <span>Download SVG</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
