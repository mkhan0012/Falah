export interface Insight {
  slug: string;
  title: string;
  category: string;
  date: string;
  readingTime: string;
  author: string;
  authorRole: string;
  heroImage: string;
  excerpt: string;
  content: string;
}

export const insights: Insight[] = [
  {
    slug: "why-your-business-doesnt-need-another-website",
    title: "Before Redesigning Your Website: Five Conversion Checks That Actually Matter",
    category: "Strategy",
    date: "Dec 2026",
    readingTime: "4 min read",
    author: "Zain",
    authorRole: "Founder, Vyoma Media",
    heroImage: "/images/mockups/bharat.jpg",
    excerpt: "Most website redesigns fail because teams swap colours and layouts without fixing product clarity, mobile Core Web Vitals, or how enquiries are captured.",
    content: `
      <p>Many Indian B2B and service companies redesign their website every few years when leads slow down. In practice, a visual refresh rarely increases enquiries if three underlying bottlenecks stay untouched: unclear service scope, slow mobile rendering, and awkward contact flows.</p>

      <h3>Step 1: Audit Buyer Questions Before Visual Mockups</h3>
      <p>On Bharat Hydraulics (an industrial hydraulic components manufacturer and repair workshop), buyers arrive looking for bore sizes, operating pressures, repair turnaround, and RFQ submission—not vague hero taglines. Before touching typography, list the top five objections buyers raise on sales calls and make sure each service page answers them directly.</p>

      <h3>Step 2: Measure Real Core Web Vitals (LCP, INP, CLS)</h3>
      <p>Google evaluates user experience using three Core Web Vitals defined in <a href="https://web.dev/articles/vitals" target="_blank" rel="noopener noreferrer">web.dev Core Web Vitals documentation</a>: <strong>LCP</strong> (loading speed of the main visual element), <strong>INP</strong> (Interaction to Next Paint, which replaced FID in March 2024 to measure UI responsiveness), and <strong>CLS</strong> (visual stability). Run your current URL through <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer">Google PageSpeed Insights</a> on mobile before writing a brief.</p>

      <h3>Step 3: Pick Your CMS Around Your Editing Team</h3>
      <p>Next.js works well when you want clean TypeScript templates and tight asset control. WordPress works well when an editorial team needs daily self-publishing with familiar workflows—provided you avoid bloated page builders. Choose the stack based on maintenance capacity and integrations, not hype.</p>

      <h3>Checklist Before Requesting Quotes</h3>
      <ul>
        <li>Export 90 days of Google Search Console URLs so legacy rankings are mapped with 301 redirects.</li>
        <li>Test your contact form and WhatsApp links on a mid-range Android phone over 4G.</li>
        <li>Confirm who owns the domain registrar, CMS account, and code repository in writing.</li>
      </ul>
    `
  },
  {
    slug: "what-makes-a-brand-look-premium",
    title: "Practical Visual Identity: What Separates Credible B2B Design from Template Clutter",
    category: "Design",
    date: "Dec 2026",
    readingTime: "5 min read",
    author: "Zain",
    authorRole: "Founder, Vyoma Media",
    heroImage: "/images/mockups/velora.jpg",
    excerpt: "Credibility in visual design comes down to typographic hierarchy, honest photography, accessible contrast, and restraint—not expensive agencies or buzzwords.",
    content: `
      <p>When a buyer compares three clinics, developers, or industrial suppliers side by side, layout discipline determines whether they trust the details on the page. Visual credibility is repeatable when broken into concrete layout decisions rather than abstract aesthetics.</p>

      <h3>1. Establish One Typographic Scale and Contrast Floor</h3>
      <p>Templates feel amateur when every card mixes font sizes, arbitrary pill badges, and low-contrast grey body copy on tinted backgrounds. Keep body text at readable 16px+ scales with clear WCAG contrast ratios, and reserve monospace or uppercase labels strictly for metadata.</p>

      <h3>2. Real Work Photography Over Generic Stock Photos</h3>
      <p>Generic Unsplash office handshake photos signal a template immediately. Real workshop photos, actual product spec sheets, verified team portraits, and clear screenshot proof (like in our <a href="/work/bharat-hydraulics">Bharat Hydraulics rollout</a> or our self-initiated <a href="/work/velora">Velora concept exploration</a>) outperform polished stock images in buyer trust.</p>

      <h3>3. Common Mistakes to Avoid</h3>
      <ul>
        <li><strong>Decorative animations everywhere:</strong> Pulsing status dots and heavy scroll libraries slow down mobile INP without helping the reader decide.</li>
        <li><strong>Manipulative popups:</strong> Dismiss buttons phrased to shame visitors hurt trust more than an extra newsletter signup helps.</li>
        <li><strong>No print/digital guidelines:</strong> Always store primary/secondary logo files (SVG, PNG), exact hex codes, and typography rules in a shared guide so social media and sales decks match the site.</li>
      </ul>
    `
  },
  {
    slug: "seo-isnt-just-about-ranking-on-google",
    title: "How Technical SEO, Non-Branded Search, and AI Discovery Actually Connect",
    category: "SEO",
    date: "Dec 2026",
    readingTime: "6 min read",
    author: "Zain",
    authorRole: "Founder, Vyoma Media",
    heroImage: "/images/pagespeed-mobile.png",
    excerpt: "Why chasing arbitrary ranking screenshots fails—and how to audit Search Console non-branded clicks, structured schema, and local Google Business profiles properly.",
    content: `
      <p>Ranking #1 for your own company name creates flattering screenshots while contributing almost zero new business. Practical SEO focuses on <strong>non-branded demand</strong>: queries where buyers know the problem or product they need, not your studio name yet.</p>

      <h3>Start with Indexation Hygiene (Google Search Console)</h3>
      <p>Per <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer">Google Search Central SEO Starter Guide</a>, search visibility begins with reliable crawling: unique <code>&lt;title&gt;</code> tags, canonical links, clean XML sitemaps, and zero unintended duplicate location pages that swap city names on identical copy.</p>

      <h3>Structuring Content for Search &amp; AI Summaries</h3>
      <p>AI answer engines (Google AI Overviews, Perplexity, ChatGPT Search) draw on clear, verifiable entities—real company details, JSON-LD <code>Organization</code> / <code>Service</code> / <code>FAQPage</code> schema aligned with visible text, and concise factual headings. No agency can guarantee AI citations, because third-party retrieval algorithms change constantly; your job is to make your facts unambiguous.</p>

      <h3>Monthly SEO Measurement Framework</h3>
      <ul>
        <li>Separate <strong>branded vs. non-branded clicks</strong> and impressions in Search Console.</li>
        <li>Monitor <strong>organic enquiry completions</strong> (forms, calls, WhatsApp taps) rather than raw pageviews alone.</li>
        <li>Compare local Map Pack visibility honestly around relevance, proximity, and verified Google Business reviews—never fabricated testimonials.</li>
      </ul>
    `
  },
  {
    slug: "why-founders-need-a-personal-brand",
    title: "Founder-Led Credibility in B2B Services: A Simple Weekly Publishing System",
    category: "Personal Branding",
    date: "Dec 2026",
    readingTime: "4 min read",
    author: "Zain",
    authorRole: "Founder, Vyoma Media",
    heroImage: "/images/mockups/novazen.jpg",
    excerpt: "A repeatable workflow for clinic founders, engineers, and consultants to publish honest technical notes from real client questions without sounding like PR bots.",
    content: `
      <p>Buyers evaluating high-consideration services in healthcare, manufacturing, or consulting rarely decide from a brochure page alone. They look up the founder or practice lead on LinkedIn and Google to verify whether real expertise exists behind the website.</p>

      <h3>Skip Generic Motivation; Document Real Client Decisions</h3>
      <p>The fastest way to sound synthetic online is posting vague leadership aphorisms. Instead, build a simple 4-slot monthly calendar drawn straight from work calls:</p>
      <ul>
        <li><strong>Slot 1 — Objection Breakdown:</strong> Answer one recurring pricing or technical trade-off (for instance, WordPress vs. Next.js maintenance costs).</li>
        <li><strong>Slot 2 — Project Anatomy:</strong> Walk through what was broken before a build and what structural change fixed it.</li>
        <li><strong>Slot 3 — Regulatory / Buyer Guide:</strong> Clarify sector rules (medical advertising norms, RERA disclosures, ISO specs).</li>
        <li><strong>Slot 4 — Lesson Learned:</strong> Share what testing showed—including metrics that still need improvement (like our own mobile LCP audit at 5.2 s on PageSpeed Insights).</li>
      </ul>

      <h3>Execution Cadence &amp; Trade-Offs</h3>
      <p>A 60-minute recorded monthly interview provides enough raw material for four clear posts and one detailed article. Keep a real human author name on every piece, avoid automated engagement pods, and never claim guaranteed inbound sales from follower counts.</p>
    `
  }
];
