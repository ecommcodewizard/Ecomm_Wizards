import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import KvAccordion from "../klaviyo-agency/KvAccordion";
import KvFaqAccordion from "../klaviyo-agency/KvFaqAccordion";
import KvCalEmbed from "../klaviyo-agency/KvCalEmbed";
import ServiceSchema from "@/components/seo/ServiceSchema";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import RelatedServices from "@/components/sections/RelatedServices";
import HubCityLinks from "@/components/sections/geo/HubCityLinks";
import { geoForHub } from "@/lib/geo/registry";
import { KLAVIYO_CASE_STUDIES } from "@/lib/klaviyo-studies";
import { og } from "@/lib/og";

// v5.1 §6c hub (21 Nov 2026). Primary "ecommerce email marketing agency"
// (SEMrush 1,300 KD 11); "email marketing agency" (9,900) rides in the title
// and H1. Secondaries: email marketing agency for ecommerce (intro), shopify
// email marketing agency (§6), lifecycle marketing agency (§3), retention
// marketing agency (§4), email and sms marketing agency (services, SMS add-on).
// Scope guard: email and SMS only; paid, CRO and creative stay on
// /services/ecommerce-marketing-agency. Every "klaviyo" keyword stays on
// /services/klaviyo-agency; this page is platform-agnostic and links across.
// SERP (21 Nov): listicles, Reddit and three thin service pages (Newbird,
// BMO, Oaks). Two AI Overviews tell buyers to judge on revenue attribution
// "rather than vanity open rates" and on "systems vs campaigns". H1 owner
// pick: "...for Shopify Brands That Want More Revenue From Email".
// Owner facts reused from the Klaviyo hub (5 Nov): in-house strategist, three
// accounts at most, first flows within two weeks, retainer or fixed project,
// month-to-month or fixed term, weekly and monthly reporting, client owns
// everything, SMS is an add-on, case-study figures exactly as published.

const PATH = "/services/ecommerce-email-marketing-agency";
// v5.1 S3 city pages (2026-12-25): the hub links down to every one.
const GEO_CHILDREN = geoForHub(PATH);
const CANONICAL_URL = `https://ecommwizards.com${PATH}`;
const TITLE = "Ecommerce Email Marketing Agency for Shopify Brands";
const META_DESCRIPTION =
  "Ecommerce email marketing agency for Shopify brands. Lifecycle flows, campaigns, segments and deliverability, reported as revenue in your own store. Free email audit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: META_DESCRIPTION,
  alternates: { canonical: CANONICAL_URL },
  openGraph: { ...og(PATH, "Ecommerce Email Marketing Agency"), title: TITLE, description: META_DESCRIPTION },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: META_DESCRIPTION,
    images: og(PATH, "Ecommerce Email Marketing Agency").images,
  },
};

const C_DARK  = "#000000";
const C_TEXT  = "#334155";
const C_WHITE = "#FFFFFF";
const C_CREAM = "#FBF7ED";
const GRADIENT_TEXT = { background: "var(--brand-gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" } as const;

/* ── Case studies: figures come straight from lib/klaviyo-studies.ts ── */
const STUDY_ORDER = ["living-in-sunshine-klaviyo-email", "cecraft-klaviyo-email", "andrea-maack-klaviyo-email"];
const STUDY_FOCUS: Record<string, string> = {
  "living-in-sunshine-klaviyo-email": "Nine lifecycle flows and a full Black Friday plan, built from scratch for a surf lifestyle brand with 50,000+ customers.",
  "cecraft-klaviyo-email": "Three core flows and a seasonal campaign stack for a hand-poured candle brand, so repeat orders stopped depending on the next promotion.",
  "andrea-maack-klaviyo-email": "Five core flows, a seasonal campaign calendar and SMS, built from scratch for a luxury fragrance house.",
};
const STUDIES = STUDY_ORDER.map((slug) => {
  const s = KLAVIYO_CASE_STUDIES.find((k) => k.slug === slug);
  if (!s) throw new Error(`Email case study missing: ${slug}`);
  const revenue = s.stats.find((x) => /revenue/i.test(x.label)) ?? s.stats[0];
  const second = s.stats.find((x) => x !== revenue && !/open rate/i.test(x.label));
  return { slug: s.slug, brand: s.brandName, industry: s.industry, image: s.heroImage, revenue, second, focus: STUDY_FOCUS[slug] };
});

/* ── Hero visual: four lifecycle emails we built, labelled by stage ── */
const HERO_EMAILS = [
  { src: "/images/klaviyo-emails/living-in-sunshine-vip-welcome.webp", stage: "Welcome" },
  { src: "/images/klaviyo-emails/cande-cart-waiting.webp", stage: "Abandoned cart" },
  { src: "/images/klaviyo-emails/cande-restock.webp", stage: "Back in stock" },
  { src: "/images/klaviyo-emails/andrea-maack-expiring-code.webp", stage: "Win-back" },
];

/* ── §2 Where email revenue stalls ── */
const STALLS = [
  { title: "Most of your email revenue comes from campaigns.", body: "If sales only arrive when you hit send, nothing is working while you sleep. Flows should carry a steady share of email revenue on their own." },
  { title: "A first order is where the relationship ends.", body: "No thank-you, no how-to-use, no nudge toward a second product. The customer you paid to win hears from you again only when there is a sale on." },
  { title: "You judge email by open rates.", body: "Apple Mail opens emails automatically, so open rates look better than they are. Revenue per subscriber and repeat purchase rate tell you what email earns." },
  { title: "Every subscriber gets every email.", body: "New signups, loyal buyers and people who stopped reading months ago all receive the same send, which hurts your inbox placement with the ones who still buy." },
  { title: "Nobody can say what email adds to the store.", body: "Your email tool and Shopify count sales differently. Until someone puts the two figures side by side, nobody knows email's real share." },
  { title: "Your email setup has not changed in a year.", body: "The flows still send the copy and offers they launched with, while your products, prices and customers have moved on." },
];

/* ── §3 Lifecycle stages ── */
const LIFECYCLE = [
  { stage: "01", title: "Welcome", body: "Turns a new subscriber into a first order: who you are, why your product, and a reason to buy now." },
  { stage: "02", title: "Browse and cart recovery", body: "Brings back shoppers who looked or added to cart, with the exact product they left behind." },
  { stage: "03", title: "Post-purchase", body: "Thanks the buyer, helps them get the most from the product, and asks for a review when it has arrived." },
  { stage: "04", title: "Repeat and replenish", body: "Times the next order to when the first one runs out, and suggests what goes with what they bought." },
  { stage: "05", title: "Win-back", body: "Reaches customers going quiet before they lapse for good, with a reason to come back that is not always a discount." },
  { stage: "06", title: "VIP", body: "Recognizes your best customers with early access and first look at launches, so they stay your best customers." },
];

/* ── §4 What we report ── */
const METRICS = [
  { title: "Revenue per subscriber", body: "What each person on your list is worth to the store, month by month. It is the number that tells you whether list growth is paying off." },
  { title: "Repeat purchase rate", body: "How many first-time buyers come back. Retention work exists to move this number." },
  { title: "Email's share of store revenue", body: "Your email tool's figure next to your Shopify total, so you see what email really adds rather than what it claims." },
  { title: "Flows versus campaigns", body: "How much revenue arrives on its own through flows, and how much depends on the next send." },
];

/* ── §5 Services ── */
const SERVICES = [
  { title: "Email Platform Setup and Migration", body: "Starting out, or moving from Mailchimp, Omnisend or Shopify Email? We set up your platform, connect it to Shopify, and bring your lists, consent records and templates across. Your sending domain is authenticated before the first email goes out." },
  { title: "Lifecycle Flows", body: "Welcome, browse and cart recovery, post-purchase, replenishment, win-back and VIP, written for your product and your customer. Each one is tested and kept only if it earns its place." },
  { title: "Campaigns and a Calendar", body: "A calendar built around your launches, restocks and seasonal moments, with Black Friday planned weeks ahead. You approve every send before it goes out." },
  { title: "Segmentation and List Health", body: "Segments built on what people buy and how recently they engage. Subscribers who stop reading get a sunset flow instead of every campaign, which protects your inbox placement." },
  { title: "Deliverability", body: "SPF, DKIM and DMARC set up properly, with bounces and spam complaints checked every week and sending adjusted before a problem reaches your revenue." },
  { title: "Email Design and Copy", body: "Emails that look and sound like your brand, designed for the phone first and built as reusable templates your team can work from." },
  { title: "Revenue Reporting", body: "Weekly and monthly reports, in a dashboard or your Slack channel, showing revenue by flow and campaign next to your Shopify total. You keep full access to your own account." },
  { title: "Email and SMS, With SMS as an Add-On", body: "Add SMS once email is working. We set up consent capture and quiet hours, then add texts only to the flows where a text earns its place, so customers never get the same message twice." },
];

/* ── §6 The Shopify side ── */
const STORE_SIDE = [
  { title: "Signup forms that suit your theme", body: "Forms built into your Shopify theme, so they load fast and collect what your segments need." },
  { title: "Product data your emails can trust", body: "Correct images, prices and variants, so a cart or browse email shows exactly what the shopper looked at." },
  { title: "Back-in-stock and price events", body: "Wired up from your store, so a restock or a price drop turns into a sale instead of a missed one." },
  { title: "Order data for retention flows", body: "The order details your post-purchase, replenishment and win-back flows depend on, passed through from Shopify correctly." },
];

/* ── §8 Before you hire ── */
const QUESTIONS = [
  { q: "Who writes and sends my emails?", a: "Our own team. You meet your strategist on an online call before any work starts, and they run no more than three accounts." },
  { q: "Which platforms do you work in?", a: "Mostly Klaviyo, plus Shopify Email and Omnisend. If your current platform holds you back, we say so and plan the move." },
  { q: "How will you report results?", a: "As revenue: by flow and campaign, next to your Shopify total, weekly and monthly. Open rates are shown, never used as proof." },
  { q: "When does the first flow go live?", a: "Within two weeks of signing, starting with the flows closest to revenue." },
  { q: "Who owns the account and the work?", a: "You do: the account, flows, templates and data. We can hold the account for you and hand it all back when you ask." },
  { q: "What are the terms?", a: "A monthly retainer or a fixed project, month-to-month or a fixed term. The scope and price are in writing before anything starts." },
];

/* ── §9 How it starts ── */
const STEPS = [
  { step: "01.", title: "Free email audit", desc: "We review your flows, campaigns, segments, deliverability and the store data behind them, then walk you through the findings on a 30-minute call. You keep them either way." },
  { step: "02.", title: "A written plan", desc: "Scope, price and dates in writing, with the flows to build first ranked by what they should earn." },
  { step: "03.", title: "First flows live", desc: "Within two weeks of signing. Welcome and cart recovery usually go first." },
  { step: "04.", title: "A weekly rhythm", desc: "Weekly and monthly reports, a campaign calendar planned ahead, and your approval on every send." },
];

/* ── §10 FAQs ── */
const FAQS = [
  {
    q: "What does an ecommerce email marketing agency do?",
    a: "It runs the email side of your store for you: lifecycle flows, the campaign calendar, segments, deliverability, design, copy and reporting. With us it also covers the Shopify store data your emails depend on, because we build Shopify stores as well.",
  },
  {
    q: "How much does an email marketing agency cost?",
    a: "It depends on the work, so there is no price list. The number moves with how many flows need building or rebuilding, how many campaigns you send each month, whether SMS is included and how much design you need. You get one figure in writing before anything starts, as a monthly retainer or a fixed project.",
  },
  {
    q: "How much is a 1,000-email list worth?",
    a: "It depends on your products, prices and how often your customers buy, so any general figure is a guess. The useful number is your own revenue per subscriber, which you can work out from your email platform and Shopify. Our reports track it month by month.",
  },
  {
    q: "What is the best email marketing platform for a Shopify store?",
    a: "For most growing Shopify brands, Klaviyo, because it reads your store's order and browsing data in detail. Shopify Email can suit a smaller store that mainly sends simple campaigns. We work in both, and we tell you when a move is worth it.",
  },
  {
    q: "What is the difference between retention marketing and email marketing?",
    a: "Email marketing is the channel. Retention marketing is the goal: getting first-time buyers to buy again. Email is the main tool for it, with SMS and loyalty programs alongside, and it is judged on repeat purchase rate and revenue per customer rather than on individual sends.",
  },
  {
    q: "How soon will we see results?",
    a: "Your first flows go live within two weeks of signing. How fast revenue moves depends on your traffic, your list and your starting point, so we will not promise a percentage before the audit. You see revenue by flow in your weekly report from the first month.",
  },
  {
    q: "Can you take over our existing email account?",
    a: "Yes. We audit what is there first, keep what works and rebuild what does not. Nothing you have running is switched off until its replacement is live.",
  },
  {
    q: "Do you also do SMS?",
    a: "Yes, as an add-on. We suggest getting email right first, then adding texts to the flows where they earn their place, such as abandoned checkout and back-in-stock.",
  },
];

const BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://ecommwizards.com" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://ecommwizards.com/services" },
    { "@type": "ListItem", position: 3, name: "Ecommerce Email Marketing Agency", item: CANONICAL_URL },
  ],
};

const Arrow = () => (
  <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
    <path d="M1 7h15M10 1l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 18 18" fill="none" aria-hidden style={{ flexShrink: 0, marginTop: 2 }}>
    <circle cx="9" cy="9" r="9" fill="rgba(97,206,112,0.15)" />
    <path d="M5 9l3 3 5-5" stroke="#2A9555" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function PrimaryCta({ label, href }: { label: string; href: string }) {
  return (
    <span className="group inline-flex p-[2px] rounded-full" style={{ background: "linear-gradient(110deg, #A8F0B4 0%, #C8F57A 16.83%, #3DC77A 29.33%, #5FDB7E 41.83%, #A8F0B4 52.4%, #2A9555 66.83%, #4FB872 83.41%, #4EB771 100%)" }}>
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-full bg-black group-hover:bg-white transition-all duration-300 px-[32px] py-[14px]"
        style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 600 }}
      >
        <span className="text-white group-hover:text-black transition-colors duration-300 whitespace-nowrap">{label}</span>
        <span className="text-white group-hover:text-black transition-colors duration-300"><Arrow /></span>
      </Link>
    </span>
  );
}

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_SCHEMA) }} />
      <ServiceSchema url={CANONICAL_URL} name="Ecommerce Email Marketing Agency" serviceType="Ecommerce email and SMS marketing" description={META_DESCRIPTION} />
      <Breadcrumbs current={PATH} />

      {/* ── §1 Hero (DARK) ── */}
      <section className="std-hero" style={{ background: C_DARK }} aria-label="Ecommerce email marketing agency for Shopify brands">
        <div className="std-hero-inner mx-auto grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center" style={{ maxWidth: "1320px", padding: "60px 20px" }}>
          <div>
            <span className="std-badge">Email &amp; Retention for Shopify</span>
            <h1 className="std-hero-h1 font-bold mt-5" style={{ color: C_WHITE, fontSize: "48px", lineHeight: 1.15, margin: "20px 0 0" }}>
              <span style={GRADIENT_TEXT}>Ecommerce Email Marketing Agency</span>{" "}
              for Shopify Brands That Want More Revenue From Email
            </h1>
            <p className="std-hero-p mt-6" style={{ color: "#ffffff", fontSize: 16, lineHeight: "28px", maxWidth: 580, marginTop: 24 }}>
              Your list is the one audience you have already paid to reach. We are the ecommerce email marketing agency Shopify brands bring in to make it earn: lifecycle flows that sell after the first order, a campaign calendar planned ahead, and reporting in revenue, measured against your own Shopify sales.
            </p>

            <div className="std-hero-stats">
              {/* Figures exactly as published in the three case studies. */}
              {[
                { number: "+461.2%", label: "Attributed revenue" },
                { number: "+219.8%", label: "Flows revenue" },
                { number: "+195.9%", label: "Attributed revenue" },
                { number: "2 weeks", label: "To first flows live" },
              ].map((s, i) => (
                <div key={i} className="std-hero-stat-item">
                  <span className="std-hero-stat-num">{s.number}</span>
                  <span className="std-hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginTop: "32px" }}>
              <PrimaryCta label="Get a Free Email Audit" href="#book" />
              <a href="#results" className="em-hero-secondary-cta" style={{ fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.7)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "6px", padding: "14px 0" }}>
                See the Results
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden>
                  <path d="M0 5H14M14 5L9 0M14 5L9 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          <div className="em-hero-grid" aria-label="Lifecycle emails we built for Shopify brands">
            {HERO_EMAILS.map((e, i) => (
              <figure key={e.src} className={`em-hero-email em-hero-email--${i + 1}`}>
                <div className="em-hero-frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.src} alt={`${e.stage} email we built for a Shopify brand`} width={160} height={337} loading="eager" decoding="async" />
                </div>
                <figcaption>{e.stage}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── §2 Where email revenue stalls (WHITE) ── */}
      <section style={{ background: C_WHITE, padding: "60px 20px" }} aria-label="Where your email revenue stalls">
        <div className="mx-auto" style={{ maxWidth: "1320px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <span className="std-label" style={{ color: C_TEXT }}>Start With Your Own Store</span>
            <h2 className="kv-h2" style={{ margin: "12px 0 0" }}>Where Is Your Email Revenue Stalling?</h2>
            <p className="kv-lead" style={{ margin: "16px auto 0" }}>
              Six signs that email is earning less than it could on your store. If two or more sound familiar, that is where an email marketing agency for ecommerce should start, and it is where our audit starts.
            </p>
          </div>
          <div className="kv-checks">
            {STALLS.map((c) => (
              <div key={c.title} className="kv-check">
                <CheckIcon />
                <div>
                  <h3 className="kv-check-title">{c.title}</h3>
                  <p className="kv-check-body">{c.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <p className="kv-lead" style={{ margin: "0 auto 18px", fontWeight: 600, color: C_DARK }}>Recognized two or more?</p>
            <PrimaryCta label="Get a Free Email Audit" href="#book" />
          </div>
        </div>
      </section>

      {/* ── §3 Lifecycle (CREAM) ── */}
      <section style={{ background: C_CREAM, padding: "60px 20px" }} aria-label="Lifecycle marketing for Shopify brands">
        <div className="mx-auto" style={{ maxWidth: "1320px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <span className="std-label" style={{ color: C_TEXT }}>Systems, Not One-Off Sends</span>
            <h2 className="kv-h2" style={{ margin: "12px 0 0" }}>A Lifecycle Marketing Agency for Every Stage of Your Customer</h2>
            <p className="kv-lead" style={{ margin: "16px auto 0" }}>
              Campaigns sell when you send them. Flows sell every day. We build the six that follow a customer from signup to their tenth order, written for your products, so revenue keeps arriving between campaigns.
            </p>
          </div>
          <ol className="em-life">
            {LIFECYCLE.map((s) => (
              <li key={s.stage} className="em-life-item">
                <span className="em-life-num">{s.stage}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── §4 Retention metrics (WHITE) ── */}
      <section style={{ background: C_WHITE, padding: "60px 20px" }} aria-label="Retention marketing measured in revenue">
        <div className="mx-auto kv-store" style={{ maxWidth: "1320px" }}>
          <div>
            <span className="std-label" style={{ color: C_TEXT }}>Measured in Revenue</span>
            <h2 className="kv-h2" style={{ textAlign: "left", margin: "12px 0 0" }}>A Retention Marketing Agency You Can Hold to Numbers</h2>
            <p className="kv-lead" style={{ textAlign: "left", margin: "16px 0 0" }}>
              Retention is about getting first-time buyers to buy again, so that is what we report. Open rates appear in the report, but they are never the proof: Apple Mail opens emails automatically, which makes them look better than they are.
            </p>
          </div>
          <div className="kv-store-grid">
            {METRICS.map((m) => (
              <div key={m.title} className="kv-store-card">
                <h3>{m.title}</h3>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── §5 Services (CREAM) ── */}
      <section className="std-solutions" style={{ background: C_CREAM }} aria-label="Ecommerce email marketing services">
        <div className="std-solutions-grid mx-auto grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-start" style={{ maxWidth: "1320px", padding: "60px 20px" }}>
          <div className="std-solutions-left" style={{ position: "sticky", top: "120px", alignSelf: "start" }}>
            <span className="std-label" style={{ color: C_TEXT }}>What We Run for You</span>
            <h2 style={{ color: C_DARK, fontSize: 42, fontWeight: 700, lineHeight: 1.2, margin: "12px 0 0" }}>
              Email and SMS Marketing, Run End to End
            </h2>
            <p className="mt-5" style={{ color: C_TEXT, fontSize: 16, lineHeight: "28px" }}>
              One team runs the platform, the flows, the calendar and the reporting. Take all of it on a monthly retainer, or one piece as a fixed project. Want a team that works only in Klaviyo? See our{" "}
              <Link href="/services/klaviyo-agency" style={{ color: "#1F7A45", textDecoration: "underline", textUnderlineOffset: "2px", fontWeight: 600 }}>Klaviyo agency</Link> page.
            </p>
            <Link href="#book" className="std-cta-sol mt-8">
              Talk to an Email Strategist
              <Arrow />
            </Link>
          </div>
          <KvAccordion items={SERVICES} />
        </div>
      </section>

      {/* ── §6 The Shopify side (WHITE) ── */}
      <section style={{ background: C_WHITE, padding: "60px 20px" }} aria-label="Shopify email marketing agency">
        <div className="mx-auto kv-store" style={{ maxWidth: "1320px" }}>
          <div>
            <span className="std-label" style={{ color: C_TEXT }}>The Shopify Side</span>
            <h2 className="kv-h2" style={{ textAlign: "left", margin: "12px 0 0" }}>A Shopify Email Marketing Agency That Also Builds the Store</h2>
            <p className="kv-lead" style={{ textAlign: "left", margin: "16px 0 0" }}>
              Your emails are only as good as the store data behind them. When a flow underperforms, the cause is often on the Shopify side, and an email-only agency has to hand that problem back to you.
            </p>
            <p className="kv-lead" style={{ textAlign: "left", margin: "16px 0 0" }}>
              We build Shopify stores, so when the fix is in your theme or your data, we make it ourselves.
            </p>
          </div>
          <div className="kv-store-grid">
            {STORE_SIDE.map((s) => (
              <div key={s.title} className="kv-store-card">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── §7 Proof (CREAM) ── */}
      <section id="results" style={{ background: C_CREAM, padding: "60px 20px", scrollMarginTop: 90 }} aria-label="Email marketing case studies">
        <div className="mx-auto" style={{ maxWidth: "1320px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <span className="std-label" style={{ color: C_TEXT }}>Email Marketing Case Studies</span>
            <h2 className="kv-h2" style={{ margin: "12px 0 0" }}>What Email Earned for Stores Like Yours</h2>
            <p className="kv-lead" style={{ margin: "16px auto 0" }}>
              Three Shopify brands that brought us in as their ecommerce email marketing agency, each with lifecycle flows built from scratch. The figures are exactly as published in each case study.
            </p>
          </div>
          <div className="kv-cases">
            {STUDIES.map((s) => (
              <Link key={s.slug} href={`/case-studies/${s.slug}`} className="kv-case">
                <div className="kv-case-img">
                  <Image src={s.image} overrideSrc={s.image} alt={`${s.brand} email marketing case study`} fill sizes="(max-width: 900px) 100vw, 33vw" style={{ objectFit: "cover" }} />
                  <span className="kv-case-pill">{s.industry}</span>
                </div>
                <div className="kv-case-body">
                  <p className="kv-case-brand">{s.brand}</p>
                  <div className="kv-case-metrics">
                    <div>
                      <span className="kv-case-num">{s.revenue.value}</span>
                      <span className="kv-case-label">{s.revenue.label}</span>
                    </div>
                    {s.second && (
                      <div>
                        <span className="kv-case-num">{s.second.value}</span>
                        <span className="kv-case-label">{s.second.label}</span>
                      </div>
                    )}
                  </div>
                  <p className="kv-check-body" style={{ margin: 0, flex: 1 }}>{s.focus}</p>
                  <span className="kv-case-link">See how it was done <Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <PrimaryCta label="Get a Free Email Audit" href="#book" />
          </div>
        </div>
      </section>

      {/* ── §8 Before you hire (DARK) ── */}
      <section style={{ background: C_DARK, padding: "64px 20px" }} aria-label="Questions to ask an email marketing agency">
        <div className="mx-auto" style={{ maxWidth: "1180px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <span className="std-badge">Before You Hire Anyone</span>
            <h2 className="kv-h2" style={{ color: C_WHITE, margin: "16px 0 0" }}>
              Six Questions to Ask Any <span style={GRADIENT_TEXT}>Email Marketing Agency</span>
            </h2>
            <p className="kv-lead" style={{ color: "rgba(255,255,255,0.8)", margin: "16px auto 0" }}>
              Put these to every ecommerce email marketing agency on your shortlist. Here are our answers in writing, so you can hold us to them.
            </p>
          </div>
          <div className="em-qgrid">
            {QUESTIONS.map((row, i) => (
              <div key={row.q} className="em-qcard">
                <span className="em-qnum">{String(i + 1).padStart(2, "0")}</span>
                <h3>{row.q}</h3>
                <p>{row.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── §9 How it starts (WHITE) ── */}
      <section style={{ background: C_WHITE, padding: "60px 20px" }} aria-label="How working with us starts">
        <div className="mx-auto" style={{ maxWidth: "1320px" }}>
          <div style={{ maxWidth: 820, margin: "0 auto", textAlign: "center" }}>
            <span className="std-label" style={{ color: C_TEXT }}>How It Starts</span>
            <h2 className="kv-h2" style={{ margin: "12px 0 0" }}>From Free Audit to First Flows in Two Weeks</h2>
            <p className="kv-lead" style={{ margin: "16px auto 0" }}>
              You see what we would change before you pay for anything. Then it moves fast.
            </p>
          </div>
          <ol className="kv-steps">
            {STEPS.map((s) => (
              <li key={s.step} className="kv-step">
                <span className="kv-step-num">{s.step}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── §10 FAQ (CREAM) ── */}
      <section style={{ background: C_CREAM, fontFamily: "'Poppins', sans-serif" }} aria-label="Ecommerce email marketing agency FAQs">
        <div className="mx-auto" style={{ maxWidth: "1320px", padding: "60px 20px" }}>
          <h2 className="kv-h2" style={{ margin: "0 auto 40px", maxWidth: 800 }}>Ecommerce Email Marketing Agency FAQs</h2>
          <div style={{ maxWidth: "820px", margin: "0 auto" }}>
            <KvFaqAccordion faqs={FAQS} />
          </div>
        </div>
      </section>

      {/* ── §11 Book the audit (DARK) ── */}
      <section id="book" className="kv-book" style={{ background: C_DARK, padding: "64px 20px", scrollMarginTop: 90 }} aria-label="Book a free email audit">
        <div className="mx-auto kv-book-grid" style={{ maxWidth: "1320px" }}>
          <div>
            <span className="std-badge">Free Email Audit</span>
            <h2 className="kv-h2" style={{ color: C_WHITE, textAlign: "left", margin: "16px 0 0" }}>
              See What Your <span style={GRADIENT_TEXT}>Email List</span> Could Be Earning
            </h2>
            <p className="kv-lead" style={{ color: "rgba(255,255,255,0.8)", textAlign: "left", margin: "16px 0 0" }}>
              Pick a time that suits you. Before the call we review your flows, campaigns, segments, deliverability and store data. On the call we walk you through what we found.
            </p>
            <ul className="kv-book-list">
              <li><CheckIcon /><span>A 30-minute online call with the strategist who would run your account</span></li>
              <li><CheckIcon /><span>Your findings, ranked by what each fix should earn</span></li>
              <li><CheckIcon /><span>No contract, no card. You keep the findings either way</span></li>
            </ul>
          </div>
          <div className="kv-book-cal">
            <KvCalEmbed />
          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .em-hero-secondary-cta:hover { color: rgba(255,255,255,1) !important; }
        .em-hero-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; align-items: start; }
        .em-hero-email { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 10px; }
        .em-hero-email--2, .em-hero-email--4 { margin-top: 48px; }
        .em-hero-frame { width: 100%; aspect-ratio: 160 / 337; border-radius: 20px; overflow: hidden; background: #fff; border: 2px solid rgba(255,255,255,0.12); box-shadow: 0 6px 28px rgba(0,0,0,0.6); }
        .em-hero-frame img { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
        .em-hero-email figcaption { font-family: 'Poppins', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; color: #61ce70; }

        .kv-h2 { color: #000; font-family: 'Poppins', sans-serif; font-size: clamp(28px, 3.5vw, 42px); font-weight: 700; line-height: 1.2; text-align: center; }
        .kv-lead { color: #334155; font-family: 'Poppins', sans-serif; font-size: 17px; line-height: 28px; max-width: 760px; }

        .kv-checks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; }
        .kv-check { display: flex; gap: 14px; padding: 24px; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; background: #fff; }
        .kv-check-title { font-family: 'Poppins', sans-serif; font-size: 17px; font-weight: 600; color: #000; line-height: 1.35; margin: 0; }
        .kv-check-body { font-family: 'Poppins', sans-serif; font-size: 15px; color: #334155; line-height: 1.65; margin: 8px 0 0; }

        .em-life { list-style: none; padding: 0; margin: 40px 0 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .em-life-item { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; padding: 24px; }
        .em-life-num { font-family: 'Poppins', sans-serif; font-size: 28px; font-weight: 800; background: var(--brand-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .em-life-item h3 { font-family: 'Poppins', sans-serif; font-size: 18px; font-weight: 600; color: #000; margin: 8px 0 0; }
        .em-life-item p { font-family: 'Poppins', sans-serif; font-size: 15px; color: #334155; line-height: 1.65; margin: 8px 0 0; }

        .kv-cases { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 40px; }
        .kv-case { display: flex; flex-direction: column; background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; overflow: hidden; text-decoration: none; color: inherit; transition: transform .22s ease, box-shadow .22s ease; }
        .kv-case:hover { transform: translateY(-6px); box-shadow: 0 16px 48px rgba(0,0,0,0.10); }
        .kv-case-img { position: relative; aspect-ratio: 16/10; margin: 8px 8px 0; border-radius: 14px; overflow: hidden; background: #e0ddd5; }
        .kv-case-pill { position: absolute; top: 12px; right: 12px; background: rgba(0,0,0,0.72); color: #fff; border-radius: 999px; padding: 4px 12px; font-family: 'Poppins', sans-serif; font-size: 11px; font-weight: 500; }
        .kv-case-body { display: flex; flex-direction: column; gap: 14px; padding: 20px 20px 24px; flex: 1; }
        .kv-case-brand { font-family: 'Poppins', sans-serif; font-size: 22px; font-weight: 700; color: #000; margin: 0; }
        .kv-case-metrics { display: flex; gap: 24px; padding: 14px 0; border-top: 1px solid rgba(0,0,0,0.08); border-bottom: 1px solid rgba(0,0,0,0.08); }
        .kv-case-metrics > div { display: flex; flex-direction: column; gap: 2px; }
        .kv-case-num { font-family: 'Poppins', sans-serif; font-size: 26px; font-weight: 800; color: #2A9555; line-height: 1.1; }
        .kv-case-label { font-family: 'Poppins', sans-serif; font-size: 12px; color: #334155; }
        .kv-case-link { display: inline-flex; align-items: center; gap: 8px; font-family: 'Poppins', sans-serif; font-size: 14px; font-weight: 600; color: #000; }

        .em-qgrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-top: 40px; }
        .em-qcard { border: 1px solid rgba(255,255,255,0.14); border-radius: 16px; padding: 24px; }
        .em-qnum { font-family: 'Poppins', sans-serif; font-size: 13px; font-weight: 700; color: #61ce70; }
        .em-qcard h3 { font-family: 'Poppins', sans-serif; font-size: 17px; font-weight: 600; color: #fff; margin: 8px 0 0; line-height: 1.35; }
        .em-qcard p { font-family: 'Poppins', sans-serif; font-size: 15px; color: rgba(255,255,255,0.8); line-height: 1.65; margin: 8px 0 0; }

        .kv-store { display: grid; grid-template-columns: 1fr 1.2fr; gap: 48px; align-items: start; }
        .kv-store-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
        .kv-store-card { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; padding: 24px; }
        .kv-store-card h3 { font-family: 'Poppins', sans-serif; font-size: 17px; font-weight: 600; color: #000; margin: 0; line-height: 1.35; }
        .kv-store-card p { font-family: 'Poppins', sans-serif; font-size: 15px; color: #334155; line-height: 1.65; margin: 8px 0 0; }

        .kv-steps { list-style: none; padding: 0; margin: 40px 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .kv-step { background: #FBF7ED; border-radius: 16px; padding: 24px; }
        .kv-step-num { font-family: 'Poppins', sans-serif; font-size: 28px; font-weight: 800; background: var(--brand-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .kv-step h3 { font-family: 'Poppins', sans-serif; font-size: 18px; font-weight: 600; color: #000; margin: 10px 0 0; }
        .kv-step p { font-family: 'Poppins', sans-serif; font-size: 15px; color: #334155; line-height: 1.65; margin: 8px 0 0; }

        .kv-book-grid { display: grid; grid-template-columns: 1fr 1.15fr; gap: 48px; align-items: start; }
        .kv-book-list { list-style: none; padding: 0; margin: 28px 0 0; display: flex; flex-direction: column; gap: 14px; }
        .kv-book-list li { display: flex; gap: 12px; font-family: 'Poppins', sans-serif; font-size: 16px; line-height: 1.55; color: #fff; }
        .kvag-cal-wrap { position: relative; min-height: 600px; border-radius: 16px; overflow: hidden; background: #FFFFFF; }
        .kvag-cal-loading { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #94a3b8; font-family: 'Poppins', sans-serif; font-size: 14px; }
        .kvag-cal-inline { position: relative; width: 100%; min-height: 600px; }
        .kvag-cal-inline iframe { width: 100% !important; }

        .kv-faq__list { list-style: none; margin: 0; padding: 0; }
        .kv-faq__item { border-bottom: 1px solid rgba(0,0,0,0.10); }
        .kv-faq__q { font-family: 'Poppins', sans-serif; font-size: 17px; font-weight: 600; color: #000000; line-height: 1.4; flex: 1; }
        .kv-faq__chev { color: #000000; flex-shrink: 0; }
        .kv-faq__a-text { font-family: 'Poppins', sans-serif; font-size: 15px; color: #334155; line-height: 1.75; margin: 0 0 20px; }

        .std-badge { display: inline-block; padding: 6px 16px; background: rgba(97,206,112,0.12); border: 1px solid rgba(97,206,112,0.3); border-radius: 999px; color: #61ce70; font-size: 13px; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }
        .std-label { font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #334155; }
        .std-hero-stats { display: flex; flex-wrap: wrap; gap: 0; margin-top: 32px; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 24px; }
        .std-hero-stat-item { display: flex; flex-direction: column; gap: 4px; padding: 0 28px 0 0; margin-right: 28px; border-right: 1px solid rgba(255,255,255,0.12); }
        .std-hero-stat-item:last-child { border-right: none; padding-right: 0; margin-right: 0; }
        .std-hero-stat-num { font-size: 28px; font-weight: 800; line-height: 1; background: var(--brand-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .std-hero-stat-label { font-size: 13px; font-weight: 500; color: #ffffff; letter-spacing: .02em; }
        .std-cta-sol { position: relative; display: inline-flex; align-items: center; gap: 12px; background: #000000; color: #ffffff; font-family: 'Poppins', sans-serif; font-weight: 600; font-size: 16px; border-radius: 50px; padding: 20px 45px; text-decoration: none; line-height: 1; transition: color .25s ease; }
        .std-cta-sol::before { content: ''; position: absolute; inset: 0; border-radius: 50px; padding: 2px; background: linear-gradient(110deg, #A8F0B4 0%, #C8F57A 16.83%, #3DC77A 29.33%, #5FDB7E 41.83%, #A8F0B4 52.4%, #2A9555 66.83%, #4FB872 83.41%, #4EB771 100%); -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0); -webkit-mask-composite: destination-out; mask-composite: exclude; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
        .std-cta-sol:hover::before { opacity: 1; }
        .std-cta-sol:visited, .std-cta-sol:focus, .std-cta-sol:active { color: #ffffff; text-decoration: none; }
        .std-acc-item { border-top: 1px solid rgba(17,17,17,.14); }
        .std-acc-item:last-child { border-bottom: 1px solid rgba(17,17,17,.14); }
        .std-acc-icon { flex: 0 0 18px; color: #000000; transition: transform .3s ease; }
        .std-acc-icon--open { transform: rotate(180deg); }

        @media (max-width: 1280px) {
          .std-hero-stat-item { padding-right: 20px !important; margin-right: 20px !important; }
        }
        @media (max-width: 1024px) {
          .std-hero-h1 { font-size: 40px !important; }
          .std-solutions h2 { font-size: 38px !important; }
          .std-solutions-grid { grid-template-columns: 1fr 1.1fr !important; gap: 40px !important; }
          .std-hero-stat-num { font-size: 22px !important; }
          .std-hero-stat-label { font-size: 12px !important; }
          .kv-checks, .kv-cases, .em-life, .em-qgrid { grid-template-columns: repeat(2, 1fr); }
          .kv-steps { grid-template-columns: repeat(2, 1fr); }
          .kv-store { grid-template-columns: 1fr; gap: 32px; }
          .kv-book-grid { grid-template-columns: 1fr; gap: 32px; }
          .em-hero-grid { max-width: 620px; }
        }
        @media (max-width: 640px) {
          .std-hero > div { padding: 56px 18px !important; }
          .std-solutions > div { padding: 40px 18px !important; gap: 36px !important; }
          .std-solutions-grid { grid-template-columns: 1fr !important; }
          .std-solutions-left { position: static !important; }
          .std-solutions h2 { font-size: 26px !important; }
          .std-cta-sol { margin-top: 16px !important; }
          .std-hero-h1 { font-size: 28px !important; line-height: 1.22 !important; }
          .std-hero-p { font-size: 14px !important; line-height: 24px !important; }
          .std-hero-stats { display: grid !important; grid-template-columns: 1fr 1fr; gap: 16px 20px; }
          .std-hero-stat-item { border-right: none !important; padding-right: 0 !important; margin-right: 0 !important; }
          .std-hero-stat-num { font-size: 22px !important; }
          .std-hero-stat-label { font-size: 11px !important; }
          .em-hero-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .em-hero-email--2 { margin-top: 32px; }
          .em-hero-email--3, .em-hero-email--4 { display: none; }
          .kv-lead { font-size: 15px; line-height: 25px; }
          .kv-checks, .kv-cases, .kv-steps, .kv-store-grid, .em-life, .em-qgrid { grid-template-columns: 1fr; }
          .kv-faq__q { font-size: 15px !important; }
          .kv-faq__a-text { font-size: 14px !important; }
        }
      `}} />

      <HubCityLinks heading="Email Marketing for Shopify Brands in the Markets We Know" pages={GEO_CHILDREN} />

      <RelatedServices current={PATH} />
    </>
  );
}
