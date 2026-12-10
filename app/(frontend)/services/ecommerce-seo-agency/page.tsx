import type { Metadata } from "next";
import HubPageTemplate from "@/components/sections/geo/HubPageTemplate";
import AgencyScorecard from "@/components/sections/AgencyScorecard";
import { ECOMMERCE_SEO_AGENCY as page } from "@/lib/geo/pages/ecommerce-seo-agency";
import { canonicalUrl } from "@/lib/geo/registry";
import { og } from "@/lib/og";

// Geo programme hub H2 (Batch 1, page 2). Content lives in
// lib/geo/pages/ecommerce-seo-agency.ts; this route only wires metadata and the
// template. Draft pages 404 in production and render on previews and locally.

const CANONICAL_URL = canonicalUrl(page);

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    ...og(page.path, page.shortTitle),
    title: page.metaTitle,
    description: page.metaDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.metaDescription,
    images: og(page.path, page.shortTitle).images,
  },
};

// Merged from /insights/best-seo-agency-for-ecommerce (301'd here, 10 Dec 2026,
// owner-approved). Carries the post's useful parts: the questions to ask, the
// red flags, and which kind of help fits which store. Left out on purpose: the
// competitor shortlist and the industry price ranges, which would read as ours.
// Every "Our answer" restates something this page already says.
const HOW_TO_JUDGE = (
  <AgencyScorecard
    id="how-to-choose"
    ariaLabel="How to choose an ecommerce SEO agency"
    label="Before you hire anyone"
    heading="How to judge an ecommerce SEO agency, including us"
    intro={<p>There isn&rsquo;t one best ecommerce SEO agency. There is one that fits your platform, your catalog and your budget. These six questions on a first call tell you which, with the red flag to listen for and our own answer.</p>}
    points={[
      {
        point: "Whether they look at your store or your keywords",
        ask: "\u201cHow much of my store does Google crawl, and how many pages does it hold against the products I sell?\u201d",
        redFlag: "An answer about keywords and blog posts. If they can\u2019t answer both, they haven\u2019t looked at your store.",
        ours: "We answer both in writing before you pay anything, from a crawl of your store and your Search Console data.",
      },
      {
        point: "Whether the audit is yours",
        ask: "\u201cCan I keep the audit if I don\u2019t hire you?\u201d",
        redFlag: "The findings only arrive after you sign a retainer.",
        ours: "Yes. You keep what we find either way.",
      },
      {
        point: "How long they tie you in",
        ask: "\u201cHow long does the contract run, and when can I leave?\u201d",
        redFlag: "Twelve months signed before anyone has looked at your store.",
        ours: "We don\u2019t tie you into twelve months before we\u2019ve looked. You can walk after the first read and keep what we found.",
      },
      {
        point: "Where the links come from",
        ask: "\u201cWhere will our links come from?\u201d",
        redFlag: "A link package sold by the month, from sites with no real reason to mention you.",
        ours: "We don\u2019t buy links for you. No link networks and no paid placements dressed up as PR.",
      },
      {
        point: "What they promise",
        ask: "\u201cWhat will this do for my rankings, and by when?\u201d",
        redFlag: "Guaranteed rankings. Nobody controls Google.",
        ours: "No ranking promise. What moves within weeks is how Google crawls you, so that is the first number we report against. Rankings follow over months, and sales after that.",
      },
      {
        point: "Whether they know your platform",
        ask: "\u201cWhich stores on my platform have you worked on?\u201d",
        redFlag: "No ecommerce case studies, or no mention of your platform at all.",
        ours: "We work on Shopify and Shopify Plus, and we audit Adobe Commerce, WooCommerce and BigCommerce stores too. Every case study above opens with the client\u2019s name on it. We won\u2019t take a monthly retainer to maintain a Magento store.",
      },
    ]}
    ctaText="Book a 30-minute call and bring these questions"
    ctaHref="/book-shopify-consultation?intent=seo-scorecard"
  >
    <div className="asc-sub">
      <h3>Which kind of help fits your store</h3>
      <div className="asc-two">
        <div className="asc-box">
          <h4>Ecommerce SEO specialist agency</h4>
          <p>Best when your catalog runs to thousands of pages. Specialists have seen filters, variants and product feeds break together, so they spot the problem earlier.</p>
        </div>
        <div className="asc-box">
          <h4>Generalist SEO agency</h4>
          <p>Fine for a small site with few products. Ask whether they&rsquo;ve worked on a store with filters. If they haven&rsquo;t, they&rsquo;ll learn on your budget.</p>
        </div>
        <div className="asc-box">
          <h4>Independent consultant</h4>
          <p>Good for diagnosis and planning: what&rsquo;s broken and in what order. They usually do less of the fixing, so you&rsquo;ll need a developer and a writer.</p>
        </div>
        <div className="asc-box">
          <h4>In-house</h4>
          <p>Works when you already have a developer and a writer who understand search. Get a specialist audit first, then keep the ongoing work in house.</p>
        </div>
      </div>
    </div>
  </AgencyScorecard>
);

export default function Page() {
  return <HubPageTemplate page={page} beforeFaq={HOW_TO_JUDGE} />;
}
