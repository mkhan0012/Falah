import { Metadata } from "next";
import { generateWebsiteSchema } from "@/lib/seo";
import VyomaHero from "@/components/sections/VyomaHero";
import VyomaTicker from "@/components/sections/VyomaTicker";
import VyomaGoogleDiscovery from "@/components/sections/VyomaGoogleDiscovery";
import VyomaGrowthSystem from "@/components/sections/VyomaGrowthSystem";
import VyomaBelief from "@/components/sections/VyomaBelief";
import VyomaWhyGrowthWins from "@/components/sections/VyomaWhyGrowthWins";
import VyomaTrustAudiences from "@/components/sections/VyomaTrustAudiences";
import VyomaHowWeWork from "@/components/sections/VyomaHowWeWork";
import VyomaCapabilities from "@/components/sections/VyomaCapabilities";
import VyomaIndustries from "@/components/sections/VyomaIndustries";
import VyomaProjectSpotlight from "@/components/sections/VyomaProjectSpotlight";
import VyomaSpeedTelemetry from "@/components/sections/VyomaSpeedTelemetry";
import VyomaFounder from "@/components/sections/VyomaFounder";
import VyomaTestimonials from "@/components/sections/VyomaTestimonials";
import VyomaFaq from "@/components/sections/VyomaFaq";
import VyomaClosingCTA from "@/components/sections/VyomaClosingCTA";

export const metadata: Metadata = {
  title: "VYOMA Media | Branding, Web Design & SEO Studio in India",
  description:
    "We build your brand, your website and your Google ranking, so enquiries keep coming without paying for ads every month. Based in Hyderabad, India.",
  alternates: {
    canonical: "https://vyomamedia.co.in",
    languages: {
      "en-IN": "https://vyomamedia.co.in",
      "en": "https://vyomamedia.co.in",
      "x-default": "https://vyomamedia.co.in",
    },
  },
  openGraph: {
    title: "VYOMA Media | Branding, Web Design & SEO Studio in India",
    description:
      "We build your brand, your website and your Google ranking, so enquiries keep coming without paying for ads every month.",
    url: "https://vyomamedia.co.in",
    siteName: "Vyoma Media",
    locale: "en_IN",
    type: "website",
  },
};

export default function Home() {
  const websiteSchema = generateWebsiteSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      {/* 1. HERO SECTION */}
      <VyomaHero />

      {/* Ticker */}
      <VyomaTicker />

      {/* Discovery Reality Check */}
      <VyomaGoogleDiscovery />

      {/* 2. THE VYOMA GROWTH SYSTEM */}
      <VyomaGrowthSystem />

      {/* 3. WHAT WE BELIEVE */}
      <VyomaBelief />

      {/* 4. WHY THIS APPROACH WINS */}
      <VyomaWhyGrowthWins />

      {/* 5. WHO READS YOUR WEBSITE */}
      <VyomaTrustAudiences />

      {/* 6. HOW WE WORK */}
      <VyomaHowWeWork />

      {/* 7. DISCIPLINES & CAPABILITIES */}
      <VyomaCapabilities />

      {/* 8. INDUSTRIES WE BUILD FOR */}
      <VyomaIndustries />

      {/* 9. CASE STUDY SPOTLIGHT & PREVIEWS */}
      <VyomaProjectSpotlight />

      {/* 10. GOOGLE PAGESPEED INSIGHTS MOBILE REPORT */}
      <VyomaSpeedTelemetry />

      {/* 11. MEET THE FOUNDER */}
      <VyomaFounder />

      {/* 12. WHAT CLIENTS SAY (renders when Google reviews are added) */}
      <VyomaTestimonials />

      {/* 13. FREQUENTLY ASKED QUESTIONS */}
      <VyomaFaq />

      {/* 14. CLOSING CTA */}
      <VyomaClosingCTA />
    </>
  );
}
