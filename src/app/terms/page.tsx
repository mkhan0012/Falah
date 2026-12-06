import { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service | Vyoma Media",
  description: "Terms and conditions governing the use of Vyoma Media services and website.",
  alternates: {
    canonical: "https://vyomamedia.co.in/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="bg-cloud-white text-deep-atmosphere min-h-screen pt-36 md:pt-44 pb-32 selection:bg-sky-slate selection:text-white relative overflow-hidden font-sans">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-4xl relative z-10">
        <h1 className="text-4xl md:text-6xl font-display font-bold mb-4 uppercase text-deep-atmosphere">Terms of Service</h1>
        <p className="font-mono text-xs tracking-widest text-sky-slate mb-16 uppercase font-semibold">LAST UPDATED: December 2026</p>

        <div className="space-y-10 text-sm sm:text-base text-graphite/80 leading-relaxed">
          
          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">1. Agreement to Terms</h2>
            <p>
              By accessing or using <strong>vyomamedia.co.in</strong>, you agree to these Terms of Service. If you do not agree, please discontinue use of this website and its interactive tools.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">2. Intellectual Property &amp; Client Ownership</h2>
            <p>
              <strong className="text-deep-atmosphere">Client Deliverables:</strong> Unless specified otherwise in an executed Statement of Work (SOW), upon full and final payment, clients receive ownership of the project-specific deliverables created exclusively for them (such as final approved logo marks, bespoke brand guidelines, custom page designs, project copy, and final deployed site files).
            </p>
            <p>
              <strong className="text-deep-atmosphere">Pre-Existing Agency Tooling &amp; Third-Party Licences:</strong> Vyoma Media retains ownership of its pre-existing code utilities, internal templates, methodologies, and website content on <strong>vyomamedia.co.in</strong>. Open-source packages, commercial fonts, stock photography, CMS subscriptions, and hosting platforms remain subject to their respective third-party licence terms, which are identified in your project scope.
            </p>
            <p>
              <strong className="text-deep-atmosphere">Portfolio Showcase Rights:</strong> Client trademarks and project previews displayed in our portfolio remain the property of their respective owners. Self-initiated design explorations are explicitly marked as Concept Projects.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">3. Services, Hosting &amp; Commercial Scopes</h2>
            <p>
              Submitting an inquiry, RFP form, or preliminary brief does not create a binding contract. Project engagements commence only upon mutual execution of a written Statement of Work (SOW) specifying deliverables, client inputs, timeline, handover scope, and ongoing hosting or maintenance responsibilities.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">4. Disclaimers &amp; Limitation of Liability</h2>
            <p>
              Website content and informational tools are provided on an &apos;as is&apos; basis. Search engine rankings, local map pack placement, AI citations, and campaign outcomes depend on third-party algorithms and competitive markets and cannot be guaranteed. To the extent permitted by Indian law, Vyoma Media disclaims liability for indirect damages or outages caused by third-party hosts, registrars, or platform changes.
            </p>
          </section>

          <section className="space-y-4 rounded-3xl bg-white border border-mist-blue p-8 sm:p-10 shadow-xs">
            <h2 className="text-xl font-display font-bold uppercase text-deep-atmosphere">5. Contact</h2>
            <p>
              For legal or contract questions regarding these Terms:
            </p>
            <div className="font-mono text-xs bg-cloud-white rounded-2xl p-6 border border-mist-blue mt-4 space-y-2">
              <p className="text-deep-atmosphere font-bold text-sm">{siteConfig.business.registeredName}</p>
              <p>Email: <a href={`mailto:${siteConfig.contact.email}`} className="text-sky-slate hover:underline">{siteConfig.contact.email}</a></p>
              <p>Service Area: {siteConfig.business.streetAddress || siteConfig.business.areaAddress} ({siteConfig.contact.availability})</p>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
