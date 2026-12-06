import { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Vyoma Media",
  description: "Privacy Policy and data handling practices for Vyoma Media in Hyderabad, India.",
  alternates: {
    canonical: "https://vyomamedia.co.in/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main className="bg-cloud-white text-deep-atmosphere min-h-screen pt-36 md:pt-44 pb-32 selection:bg-sky-slate selection:text-white relative overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl relative z-10">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 uppercase text-deep-atmosphere">Privacy Policy</h1>
        <p className="font-mono text-xs tracking-widest text-sky-slate mb-16 uppercase font-semibold">LAST UPDATED: December 2026</p>

        <div className="space-y-10 text-sm sm:text-base text-graphite/80 leading-relaxed">
          
          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">1. Introduction</h2>
            <p>
              Vyoma Media (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) explains in this Privacy Policy how personal and technical data is collected, used, and protected when you visit <strong>vyomamedia.co.in</strong> or submit an inquiry or job application.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">2. Information We Collect</h2>
            <p>We collect information you provide directly, along with basic technical logs:</p>
            <ul className="list-disc pl-6 space-y-2 text-graphite/80">
              <li><strong className="text-deep-atmosphere">Contact, Proposal &amp; Summit Forms:</strong> Name, work or personal email, phone/WhatsApp number, company name, website URL, project requirements, and source tag submitted via our forms.</li>
              <li><strong className="text-deep-atmosphere">Career Applications:</strong> Name, email, portfolio/LinkedIn URL, role interest, and optional resume attachments (PDF/DOC up to 5MB) submitted via our Careers modal.</li>
              <li><strong className="text-deep-atmosphere">Analytics &amp; Technical Data:</strong> Device/browser telemetry and page interaction events collected through Google Tag Manager / Google Analytics 4 where enabled, alongside browser local storage for cookie consent preferences.</li>
            </ul>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">3. How Inquiries &amp; Processors Work</h2>
            <p>Information submitted on this site is used strictly to evaluate your request and deliver contracted work:</p>
            <ul className="list-disc pl-6 space-y-2 text-graphite/80">
              <li><strong className="text-deep-atmosphere">Email Delivery:</strong> Contact, proposal, and career form submissions are transmitted via SMTP email (Titan Mail) directly to our monitored business inbox so our team can reply.</li>
              <li><strong className="text-deep-atmosphere">Hosting &amp; Analytics Providers:</strong> Site infrastructure runs on standard cloud hosting (Vercel) with Google Tag Manager / Google Analytics 4 for aggregate traffic measurement.</li>
              <li><strong className="text-deep-atmosphere">No Sale of Data:</strong> We do not sell, rent, or trade contact details or inquiry briefs with third-party data brokers.</li>
            </ul>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">4. Data Retention, Cookies &amp; Your Rights</h2>
            <p>
              We retain enquiry emails only as long as reasonably required to respond, prepare proposals, or maintain active client records, and retain recruitment submissions during active hiring evaluation. You can adjust cookie preferences at any time from the footer&apos;s Cookie Preferences link or request access, correction, or deletion of any details you sent us.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">5. Privacy &amp; Grievance Contact</h2>
            <p>
              To request access to, correction of, or deletion of your submitted information, or to raise a privacy question:
            </p>
            <div className="font-mono text-xs bg-cloud-white rounded-2xl p-6 border border-mist-blue mt-4 space-y-2">
              <p className="text-deep-atmosphere font-bold text-sm">{siteConfig.business.registeredName} — Privacy &amp; Data Contact</p>
              <p>Email: <a href={`mailto:${siteConfig.contact.email}`} className="text-sky-slate hover:underline">{siteConfig.contact.email}</a></p>
              <p>Phone / WhatsApp: <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="text-sky-slate hover:underline">{siteConfig.contact.phoneDisplay}</a></p>
              <p>Service Area: {siteConfig.business.streetAddress || siteConfig.business.areaAddress} ({siteConfig.contact.availability})</p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
