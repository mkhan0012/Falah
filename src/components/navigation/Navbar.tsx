"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import TransitionLink from "@/components/ui/TransitionLink";
import LogoMark from "@/components/ui/LogoMark";
import { siteConfig } from "@/config/site";

const navCategories = [
  {
    name: "STRATEGY",
    path: "/services",
    description: "Market research, brand positioning, and finding what your customers search for.",
    items: siteConfig.services.strategy,
  },
  {
    name: "DESIGN",
    path: "/services/branding",
    description: "Clear visual identity, art direction, and straightforward user journeys.",
    items: siteConfig.services.design,
  },
  {
    name: "TECHNOLOGY",
    path: "/services/web-development",
    description: "Fast Next.js websites, flexible CMS, and technical SEO foundations.",
    items: siteConfig.services.technology,
  },
  {
    name: "GROWTH",
    path: "/services/seo",
    description: "Long-term search visibility, helpful content, and clear enquiry tracking.",
    items: siteConfig.services.growth,
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Fluid sliding pill hover state
  const navContainerRef = useRef<HTMLDivElement>(null);
  const [hoveredPill, setHoveredPill] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  // Handle scroll compression & progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (scrollY / totalHeight) * 100)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Gracefully close on route change
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    setHoveredPill({ left: 0, width: 0, opacity: 0 });
  }

  // Clean timeout cleanup
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const openDropdown = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(name);
  };

  const closeDropdown = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const cancelClose = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const handleLinkHover = (e: React.MouseEvent<HTMLElement>) => {
    if (!navContainerRef.current) return;
    const parentRect = navContainerRef.current.getBoundingClientRect();
    const itemRect = e.currentTarget.getBoundingClientRect();

    setHoveredPill({
      left: itemRect.left - parentRect.left,
      width: itemRect.width,
      opacity: 1,
    });
  };

  const handleNavLeave = () => {
    setHoveredPill((prev) => ({ ...prev, opacity: 0 }));
    closeDropdown();
  };

  return (
    <>
      {/* Floating Pill Dock Navbar (100% Matching Website Color Palette) */}
      <header
        className={`fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.5rem)] max-w-6xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? "shadow-[0_12px_40px_rgba(23,43,58,0.12)]"
            : "shadow-[0_4px_24px_rgba(23,43,58,0.06)]"
        }`}
        onMouseEnter={cancelClose}
        onMouseLeave={closeDropdown}
      >
        <div
          className={`relative rounded-full backdrop-blur-2xl bg-[#F1F3F1]/95 border border-[#7899B0]/30 flex items-center justify-between gap-2 sm:gap-4 overflow-hidden transition-all duration-300 ${
            isScrolled
              ? "px-3.5 sm:px-4.5 py-1.5 sm:py-2 shadow-md"
              : "px-4 sm:px-5 py-2 sm:py-2.5 shadow-sm"
          }`}
        >
          {/* Subtle Bottom Scroll Progress Accent */}
          <div
            className="absolute bottom-0 left-0 h-[1.5px] bg-gradient-to-r from-[#7899B0]/40 via-[#FEB005] to-[#7899B0]/40 transition-all duration-150 ease-out pointer-events-none"
            style={{ width: `${scrollProgress}%` }}
            aria-hidden="true"
          />

          {/* Left: Brand Monogram + Wordmark */}
          <div className="flex items-center gap-2.5 shrink-0">
            <TransitionLink href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-2xl bg-[#02103D] border border-[#FEB005]/30 flex items-center justify-center overflow-hidden group-hover:border-[#FEB005] group-hover:shadow-[0_0_15px_rgba(254,176,5,0.35)] transition-all duration-300 group-hover:scale-105">
                <LogoMark variant="light" className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              </div>

              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5 leading-none">
                  <span className="font-display font-extrabold text-sm sm:text-base tracking-[0.02em] text-[#0B1736]">
                    vyoma
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-[1px] bg-[#FEB005]" />
                    <span className="font-sans text-[8.5px] sm:text-[9.5px] tracking-[0.25em] font-extrabold text-[#FEB005] uppercase">
                      MEDIA
                    </span>
                    <span className="w-2 h-[1px] bg-[#FEB005]" />
                  </div>
                </div>
                {!isScrolled && (
                  <span className="text-[7.5px] sm:text-[8px] font-mono tracking-widest text-[#7899B0] uppercase mt-0.5 hidden min-[400px]:inline-block transition-opacity duration-300">
                    INDIA · EST. 2025
                  </span>
                )}
              </div>
            </TransitionLink>
          </div>

          {/* Center Navigation Links with Fluid Sliding Pill Indicator */}
          <nav
            ref={navContainerRef}
            onMouseLeave={handleNavLeave}
            className="hidden lg:flex items-center gap-0.5 xl:gap-1 relative py-0.5"
          >
            {/* The Animated Sliding Background Pill */}
            <div
              className="absolute top-0.5 bottom-0.5 rounded-full bg-white shadow-xs border border-[#7899B0]/20 pointer-events-none transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                left: `${hoveredPill.left}px`,
                width: `${hoveredPill.width}px`,
                opacity: hoveredPill.opacity,
                transform: hoveredPill.opacity ? "scale(1)" : "scale(0.95)",
              }}
              aria-hidden="true"
            />

            {navCategories.map((cat) => {
              const isOpen = activeDropdown === cat.name;
              const isCategoryActive = pathname.startsWith(cat.path);

              return (
                <div
                  key={cat.name}
                  className="relative"
                  onMouseEnter={(e) => {
                    handleLinkHover(e);
                    openDropdown(cat.name);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveDropdown(isOpen ? null : cat.name)}
                    className={`relative z-10 flex items-center gap-1 text-[11px] xl:text-xs font-mono font-semibold px-2.5 xl:px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                      isCategoryActive || isOpen
                        ? "text-[#172B3A] font-bold"
                        : "text-[#30383D] hover:text-[#172B3A]"
                    }`}
                  >
                    <span>{cat.name}</span>
                    <ChevronDown
                      size={11}
                      className={`transition-transform duration-200 text-[#3B5B72] ${
                        isOpen ? "rotate-180 text-[#172B3A]" : ""
                      }`}
                    />
                  </button>
                </div>
              );
            })}

            <div onMouseEnter={handleLinkHover}>
              <TransitionLink
                href="/work"
                className={`relative z-10 inline-block text-[11px] xl:text-xs font-mono font-semibold px-2.5 xl:px-3 py-1.5 rounded-full transition-colors ${
                  pathname.startsWith("/work")
                    ? "text-[#172B3A] font-bold"
                    : "text-[#30383D] hover:text-[#172B3A]"
                }`}
              >
                WORK
              </TransitionLink>
            </div>

            <div onMouseEnter={handleLinkHover}>
              <TransitionLink
                href="/about"
                className={`relative z-10 inline-block text-[11px] xl:text-xs font-mono font-semibold px-2.5 xl:px-3 py-1.5 rounded-full transition-colors ${
                  pathname === "/about"
                    ? "text-[#172B3A] font-bold"
                    : "text-[#30383D] hover:text-[#172B3A]"
                }`}
              >
                ABOUT
              </TransitionLink>
            </div>

            <div onMouseEnter={handleLinkHover}>
              <TransitionLink
                href="/insights"
                className={`relative z-10 inline-block text-[11px] xl:text-xs font-mono font-semibold px-2.5 xl:px-3 py-1.5 rounded-full transition-colors ${
                  pathname.startsWith("/insights")
                    ? "text-[#172B3A] font-bold"
                    : "text-[#30383D] hover:text-[#172B3A]"
                }`}
              >
                INSIGHTS
              </TransitionLink>
            </div>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Ghost RFP Button */}
            <TransitionLink
              href="/request-proposal"
              className="hidden xl:inline-flex items-center text-[11px] font-mono font-semibold text-[#30383D] hover:text-[#172B3A] px-3 py-1.5 rounded-full border border-[#7899B0]/30 hover:border-[#172B3A] transition-all hover:bg-white/80 active:scale-95"
            >
              RFP
            </TransitionLink>

            {/* Primary CTA: Matching Website Navy & White */}
            <TransitionLink
              href="/contact"
              className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold bg-[#172B3A] text-[#F1F3F1] hover:bg-[#0B1736] hover:shadow-[0_4px_20px_rgba(23,43,58,0.25)] px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all group shadow-[0_2px_10px_rgba(23,43,58,0.15)] border border-[#7899B0]/30 shrink-0 active:scale-95 hover:scale-[1.02]"
            >
              {/* Subtle Warm Gold Accent Dot */}
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEB005]" />
              <span>START A PROJECT</span>
              <ArrowUpRight
                size={13}
                className="text-[#93B2C8] group-hover:text-[#F1F3F1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
              />
            </TransitionLink>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-[#172B3A] hover:text-[#3B5B72] rounded-lg hover:bg-white/60 transition-colors cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Desktop Dropdown Mega-Menu (Clean Cloud White & Mist Palette) */}
        {activeDropdown && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 pt-2 z-40 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] before:absolute before:-top-3 before:inset-x-0 before:h-4 before:content-['']"
            onMouseEnter={cancelClose}
            onMouseLeave={closeDropdown}
          >
            <div className="rounded-3xl bg-[#F1F3F1]/96 backdrop-blur-2xl border border-[#7899B0]/30 p-6 shadow-[0_20px_50px_rgba(23,43,58,0.16)] animate-in fade-in zoom-in-95 duration-200">
              {navCategories
                .filter((c) => c.name === activeDropdown)
                .map((cat) => (
                  <div key={cat.name} className="space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-[#7899B0]/20">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#3B5B72] font-bold">
                          VYOMA DISCIPLINE
                        </span>
                        <div className="text-xl font-display font-extrabold text-[#172B3A]">
                          {cat.name}
                        </div>
                        <p className="text-xs text-[#30383D] mt-0.5 font-sans">
                          {cat.description}
                        </p>
                      </div>
                      <TransitionLink
                        href={cat.path}
                        onClick={() => setActiveDropdown(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#172B3A] hover:text-[#3B5B72] px-3.5 py-1.5 rounded-full bg-white border border-[#7899B0]/25 hover:border-[#172B3A] transition-all"
                      >
                        <span>VIEW ALL {cat.name}</span>
                        <ArrowUpRight size={13} />
                      </TransitionLink>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
                      {cat.items.map((item) => {
                        const isCurrent = pathname === item.href;

                        return (
                          <TransitionLink
                            key={item.name}
                            href={item.href}
                            onClick={() => setActiveDropdown(null)}
                            className={`group p-3.5 rounded-2xl bg-white border transition-all duration-200 flex flex-col justify-between cursor-pointer hover:shadow-md hover:scale-[1.01] ${
                              isCurrent
                                ? "border-[#172B3A] shadow-md ring-1 ring-[#172B3A]/15"
                                : "border-[#7899B0]/20 hover:border-[#172B3A]"
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="font-display font-bold text-sm text-[#172B3A] group-hover:text-[#3B5B72] transition-colors">
                                  {item.name}
                                </span>
                                <ArrowUpRight
                                  size={14}
                                  className={`text-[#3B5B72] transition-all ${
                                    isCurrent
                                      ? "opacity-100 text-[#172B3A]"
                                      : "opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                  }`}
                                />
                              </div>
                              <p className="text-[11px] text-[#30383D]/80 leading-relaxed font-sans">
                                {item.desc}
                              </p>
                            </div>
                            {isCurrent && (
                              <span className="text-[9px] font-mono uppercase tracking-wider text-[#3B5B72] font-bold mt-2 pt-1 border-t border-[#7899B0]/15">
                                Currently Viewing
                              </span>
                            )}
                          </TransitionLink>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Slide-down Fullscreen Navigation Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#172B3A] text-[#F1F3F1] pt-24 pb-8 px-6 overflow-y-auto lg:hidden animate-in fade-in duration-200 flex flex-col justify-between font-sans">
          <div className="space-y-6">
            <div className="pb-4 border-b border-[#7899B0]/20">
              <span className="text-[10px] font-mono tracking-widest text-[#93B2C8] uppercase block mb-1">
                NAVIGATION
              </span>
              <p className="font-display font-semibold text-sm text-[#F1F3F1]">
                Branding · Web Design · Technology · Organic Growth
              </p>
            </div>

            <nav className="space-y-4">
              {navCategories.map((cat) => (
                <div key={cat.name} className="py-2 border-b border-[#7899B0]/15">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold tracking-widest text-[#93B2C8] uppercase">
                      {cat.name}
                    </span>
                    <TransitionLink
                      href={cat.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-[10px] font-mono text-[#DCE6EB] hover:text-white underline underline-offset-2"
                    >
                      All {cat.name} →
                    </TransitionLink>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pl-2">
                    {cat.items.map((item) => (
                      <TransitionLink
                        key={item.name}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-xs text-[#DCE6EB] hover:text-white py-1 transition-colors"
                      >
                        {item.name}
                      </TransitionLink>
                    ))}
                  </div>
                </div>
              ))}

              <div className="pt-2 grid grid-cols-3 gap-2">
                <TransitionLink
                  href="/work"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-white/5 border border-[#7899B0]/25 text-center font-mono text-xs font-bold text-white hover:bg-white/10"
                >
                  WORK
                </TransitionLink>
                <TransitionLink
                  href="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-white/5 border border-[#7899B0]/25 text-center font-mono text-xs font-bold text-white hover:bg-white/10"
                >
                  ABOUT
                </TransitionLink>
                <TransitionLink
                  href="/insights"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-white/5 border border-[#7899B0]/25 text-center font-mono text-xs font-bold text-white hover:bg-white/10"
                >
                  INSIGHTS
                </TransitionLink>
              </div>

              {/* Local Regional Corridors */}
              <div className="pt-2">
                <div className="text-[10px] font-mono font-bold tracking-widest text-[#D3A56C] uppercase mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D3A56C]" />
                  <span>SPECIALIZED CORRIDORS</span>
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  <TransitionLink
                    href="/digital-marketing-agency-hyderabad"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-[#7899B0]/20 text-xs font-mono text-[#DCE6EB] hover:text-white flex items-center justify-between"
                  >
                    <span>Digital Marketing</span>
                    <ArrowUpRight size={13} className="text-[#93B2C8]" />
                  </TransitionLink>
                  <TransitionLink
                    href="/web-design-company-hyderabad"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-[#7899B0]/20 text-xs font-mono text-[#DCE6EB] hover:text-white flex items-center justify-between"
                  >
                    <span>Web Design &amp; Systems</span>
                    <ArrowUpRight size={13} className="text-[#93B2C8]" />
                  </TransitionLink>
                  <TransitionLink
                    href="/seo-agency-hyderabad"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-[#7899B0]/20 text-xs font-mono text-[#DCE6EB] hover:text-white flex items-center justify-between"
                  >
                    <span>SEO &amp; GEO Strategy</span>
                    <ArrowUpRight size={13} className="text-[#93B2C8]" />
                  </TransitionLink>
                  <TransitionLink
                    href="/branding-studio-hyderabad"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-[#7899B0]/20 text-xs font-mono text-[#DCE6EB] hover:text-white flex items-center justify-between"
                  >
                    <span>Branding &amp; Positioning</span>
                    <ArrowUpRight size={13} className="text-[#93B2C8]" />
                  </TransitionLink>
                </div>
              </div>
            </nav>
          </div>

          <div className="pt-8 border-t border-[#7899B0]/20 space-y-3">
            <TransitionLink
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#7899B0] text-[#172B3A] font-mono text-xs font-bold tracking-wider uppercase hover:bg-white transition-all shadow-lg"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight size={16} />
            </TransitionLink>

            <div className="flex items-center justify-between text-[11px] font-mono text-[#93B2C8] pt-2">
              <span>STUDIO IN INDIA</span>
              <span>{siteConfig.contact.email}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
