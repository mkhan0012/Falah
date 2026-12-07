"use client";

import { useState, useRef, MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Laptop, Smartphone, ExternalLink, ArrowRight } from "lucide-react";

interface ShowcaseProject {
  id: string;
  name: string;
  client: string;
  sector: string;
  thesis: string;
  description: string;
  desktopImage: string;
  mobileImage: string;
  liveUrl: string;
  slug: string;
  isConcept: boolean;
  details: {
    focus: string;
    deliverables: string;
  };
}

const showcaseProjects: ShowcaseProject[] = [
  {
    id: "bharat",
    name: "Bharat Hydraulics",
    client: "BHARAT HYDRAULICS",
    sector: "Industrial / Manufacturing",
    thesis: "FROM WORKSHOP TO DIGITAL CATALOGUE",
    description:
      "Organized an industrial manufacturer's capabilities into a clear, searchable website with direct quote and WhatsApp enquiry flows.",
    desktopImage: "/images/mockups/bharat.jpg",
    mobileImage: "/images/mockups/bharat-mobile.jpg",
    liveUrl: "https://www.bharathydraulics.site/",
    slug: "bharat-hydraulics",
    isConcept: false,
    details: {
      focus: "Client Project · Industrial B2B Website & SEO",
      deliverables: "Next.js App Router · Product Catalogue · Technical SEO",
    },
  },
  {
    id: "novazen",
    name: "NovaZen Healthcare",
    client: "NOVAZEN BIOTECH",
    sector: "Pharmaceutical / Clinics",
    thesis: "FROM PRODUCT TO TRUST",
    description:
      "Concept website exploring clear clinical information and patient-friendly consultation booking.",
    desktopImage: "/images/mockups/novazen.jpg",
    mobileImage: "/images/mockups/novazen-mobile.jpg",
    liveUrl: "https://novazen.vercel.app/",
    slug: "novazen",
    isConcept: true,
    details: {
      focus: "Concept Project · Healthcare & Pharma UI",
      deliverables: "Clinical Information Hierarchy · Patient Privacy · Schema",
    },
  },
  {
    id: "velora",
    name: "Velora Luxury Real Estate",
    client: "VELORA ESTATES",
    sector: "Real Estate",
    thesis: "FROM PROPERTY TO DESIRE",
    description:
      "Concept website exploring calm architectural storytelling and straightforward private viewing enquiries.",
    desktopImage: "/images/mockups/velora.jpg",
    mobileImage: "/images/mockups/velora-mobile.jpg",
    liveUrl: "https://velora-alpha-eight.vercel.app/",
    slug: "velora",
    isConcept: true,
    details: {
      focus: "Concept Project · Real Estate Showcase",
      deliverables: "Visual Direction · Floor Plan Flow · Enquiry Form",
    },
  },
];

export default function InteractiveDeviceShowcase() {
  const [selectedProjectId, setSelectedProjectId] = useState<string>("bharat");
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");

  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const activeProject = showcaseProjects.find((p) => p.id === selectedProjectId) || showcaseProjects[0];

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      x: -(y * 10),
      y: x * 10,
    });
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div className="w-full space-y-8 font-sans">
      {/* Top Controller Bar */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-3 rounded-2xl bg-[#F8FAFC] border border-[#7899B0]/25 shadow-xs">
        {/* Project Selector Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto">
          {showcaseProjects.map((proj, idx) => {
            const isSelected = proj.id === selectedProjectId;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => setSelectedProjectId(proj.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-[#172B3A] text-white shadow-sm"
                    : "text-[#3B5B72] hover:text-[#172B3A] hover:bg-[#F1F3F1]"
                }`}
              >
                <span className="text-[10px] opacity-60">0{idx + 1}</span>
                <span>{proj.name}</span>
                {proj.isConcept && (
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-semibold ${
                      isSelected ? "bg-[#FEB005]/20 text-[#FEB005]" : "bg-[#DCE6EB] text-[#172B3A]"
                    }`}
                  >
                    Concept Project
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Device Switcher */}
        <div className="flex items-center gap-1 bg-[#F1F3F1] p-1 rounded-xl border border-[#7899B0]/20 self-end lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setDeviceMode("desktop")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              deviceMode === "desktop"
                ? "bg-white text-[#172B3A] shadow-xs"
                : "text-[#3B5B72] hover:text-[#172B3A]"
            }`}
            aria-label="Desktop preview"
          >
            <Laptop size={14} />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode("mobile")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
              deviceMode === "mobile"
                ? "bg-white text-[#172B3A] shadow-xs"
                : "text-[#3B5B72] hover:text-[#172B3A]"
            }`}
            aria-label="Mobile preview"
          >
            <Smartphone size={14} />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      {/* Mockup Stage */}
      <div
        className="relative w-full rounded-3xl bg-gradient-to-b from-[#172B3A] to-[#111e28] p-6 sm:p-10 md:p-14 overflow-hidden border border-[#7899B0]/30 shadow-2xl flex flex-col items-center justify-center min-h-[460px] md:min-h-[580px]"
        style={{ perspective: "1400px" }}
      >
        {/* Header HUD inside the Stage */}
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-8 z-10">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#D3A56C] font-semibold">
              <span>{activeProject.isConcept ? "CONCEPT PROJECT" : "CLIENT PROJECT"}</span>
              <span>·</span>
              <span>{activeProject.sector}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#F1F3F1] uppercase">
              {activeProject.name}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={activeProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-mono text-[#F1F3F1] transition-all hover:border-[#D3A56C]"
            >
              <span>{activeProject.isConcept ? "Open Concept Demo ↗" : "Open Live Website ↗"}</span>
              <ExternalLink size={12} className="text-[#93B2C8]" />
            </a>
          </div>
        </div>

        {/* Device Frame */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative z-10 w-full max-w-4xl flex items-center justify-center transition-transform duration-200 ease-out"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {deviceMode === "desktop" ? (
            <div className="relative w-full max-w-[820px] transition-all duration-500">
              <div className="relative bg-[#0d1419] rounded-t-2xl sm:rounded-t-3xl pt-3 px-3 sm:pt-4 sm:px-4 border-t-2 border-x-2 border-[#455866]/40 shadow-[0_30px_90px_rgba(0,0,0,0.7)]">
                <div className="relative aspect-[16/10] w-full rounded-t-lg sm:rounded-t-xl overflow-hidden bg-black border border-white/10">
                  <Image
                    src={activeProject.desktopImage}
                    alt={`${activeProject.name} desktop preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 820px"
                    className="object-cover object-top"
                    priority
                  />
                  {isHovering && (
                    <div
                      className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-25 transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at ${(tilt.y + 10) * 5}% ${(-tilt.x + 10) * 5}%, rgba(255,255,255,0.6) 0%, transparent 60%)`,
                      }}
                    />
                  )}
                </div>
              </div>
              <div className="relative h-4 sm:h-5 bg-gradient-to-b from-[#243542] via-[#1a2832] to-[#0f171d] rounded-b-xl sm:rounded-b-2xl border-b border-x border-[#455866]/40 shadow-xl flex items-start justify-center">
                <div className="w-20 sm:w-28 h-1.5 bg-[#0a0f13] rounded-b-md" />
              </div>
            </div>
          ) : (
            <div className="relative w-[280px] sm:w-[320px] transition-all duration-500 my-2">
              <div className="relative bg-[#0d1419] rounded-[48px] p-3.5 border-4 border-[#455866]/50 shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
                <div className="relative aspect-[9/19.5] w-full rounded-[38px] overflow-hidden bg-black border border-white/10">
                  <Image
                    src={activeProject.mobileImage}
                    alt={`${activeProject.name} mobile preview`}
                    fill
                    sizes="320px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Context Breakdown Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#7899B0]/25 shadow-xs">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#3B5B72] font-bold block mb-1">
            PROJECT TYPE
          </span>
          <p className="text-sm sm:text-base font-display font-bold text-[#172B3A]">
            {activeProject.details.focus}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#7899B0]/25 shadow-xs">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#3B5B72] font-bold block mb-1">
            WHAT WAS BUILT
          </span>
          <p className="text-sm sm:text-base font-display font-bold text-[#172B3A]">
            {activeProject.details.deliverables}
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#7899B0]/25 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#3B5B72] font-bold block mb-1">
              DETAILS
            </span>
            <Link
              href={`/work/${activeProject.slug}`}
              className="text-xs sm:text-sm font-mono font-bold text-[#172B3A] hover:text-[#3B5B72] uppercase tracking-wider inline-flex items-center gap-1 transition-colors"
            >
              <span>{activeProject.isConcept ? "View Concept Case Study" : "Read Case Study"}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
          <Link
            href={`/work/${activeProject.slug}`}
            className="w-9 h-9 rounded-full bg-[#172B3A] text-white flex items-center justify-center hover:bg-[#3B5B72] transition-colors shadow-xs"
            aria-label={`Open ${activeProject.name}`}
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
