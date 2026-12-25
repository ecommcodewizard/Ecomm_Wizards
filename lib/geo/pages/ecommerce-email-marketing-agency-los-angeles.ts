// Geo v5.1 S3, email city page 1 of 23 (Phase 1, built 2026-12-25).
// Rendered by components/sections/geo/ServicePageTemplate.tsx under the email
// hub /services/ecommerce-email-marketing-agency.
//
// Keywords (v5.1 §6c, SEMrush bulk 20 Nov 2026):
//   primary    email marketing agency los angeles (SEMrush 390, KD 8; Ahrefs 200)
//   secondary  klaviyo agency los angeles (SEMrush 20, KD 7): services row + FAQ 3
//   variants   email marketing company los angeles (90), los angeles email
//              marketing services (70), email marketing services los angeles (70)
// Research (method steps 0-7): docs/seo/locations/01-email-marketing-agency-los-angeles.md
// Title = the v5.1 pattern (owner, 25 Dec); validateServicePage accepts
// "[service] for [place]" in the title only.
//
// SERP (Ahrefs, 23 Dec 2026): AI Overview + directories (Clutch, Semrush,
// DesignRush, Manifest) + generalist agencies; one real email city page
// (Coalition). None covers Shopify email, California's subject-line law, its
// renewal law or Pacific-time sending: those are this page's local content.
// AI answers (ChatGPT, Perplexity, US VPN) repeat: audit first, scope in
// writing, revenue vs Shopify, who runs the account, ownership, exit terms,
// flat fee vs revenue share, Klaviyo billed directly, partner status.
//
// Owner decisions (25 Dec): H1 option A; approved city layout + email hub
// sections (lifecycle, questions); all three email case studies; never say
// anything about having no office or staff in a city; no local-proof section;
// clients pay Klaviyo directly, no revenue share, no minimum; partner FAQ
// answered "We work in Klaviyo every day", no partner claim.
// /services/ecommerce-marketing-agency/los-angeles keeps "ecommerce marketing
// agency los angeles" and is NOT touched; this page links to it.
// Never "in Los Angeles" (presence rule). No Klaviyo partner claim. Figures
// exactly as published in lib/klaviyo-studies.ts.

import type { ServiceGeoPage } from "../types";

export const EMAIL_LOS_ANGELES: ServiceGeoPage = {
  type: "service",
  slug: "los-angeles",
  path: "/services/ecommerce-email-marketing-agency/los-angeles",
  hub: "/services/ecommerce-email-marketing-agency",
  geo: { name: "Los Angeles", type: "metro", areaServed: "Los Angeles County, California" },

  targetKeyword: "email marketing agency los angeles",
  secondaryKeywords: ["klaviyo agency los angeles"],
  faqKeywords: ["email marketing company los angeles", "los angeles email marketing services", "email marketing services los angeles"],
  metaTitle: "Ecommerce Email Marketing Agency for Los Angeles Shopify Brands",
  metaDescription:
    "The email marketing agency Los Angeles Shopify brands hire for lifecycle flows, campaigns and deliverability, reported as revenue against your store. Free audit.",
  shortTitle: "Email Marketing Agency Los Angeles",
  serviceType: "Ecommerce email and SMS marketing",

  hero: {
    badge: "Email & Retention for Los Angeles Shopify Brands",
    h1Lead: "The",
    h1Gradient: "Email Marketing Agency Los Angeles",
    h1Tail: "Shopify Brands Hire for Revenue, Not Open Rates",
    intro:
      "You already paid to win every name on your list. We are the email marketing agency Los Angeles Shopify brands bring in to make that list earn: lifecycle flows that keep selling after the first order, a campaign calendar planned around your drops, and reports in revenue, checked against your own Shopify sales. We only work with online stores, so if you run a local service business, a general agency will suit you better.",
    stats: [
      { value: "+461.2%", label: "Attributed revenue" },
      { value: "+219.8%", label: "Flows revenue" },
      { value: "+195.9%", label: "Attributed revenue" },
      { value: "2 weeks", label: "To first flows live" },
    ],
    image: {
      src: "/images/ecommerce-email-marketing-agency-hero-v1.webp",
      alt: "VIP welcome, abandoned cart and back-in-stock emails we built for Living in Sunshine and C&E Craft Co, with attributed revenue up 461.2% and 195.9%",
      cutout: true,
    },
    footnote: "Email and SMS for Shopify brands only. We build Shopify stores too.",
  },

  summary:
    "Ecomm Wizards is an ecommerce email marketing agency for Los Angeles Shopify brands. A strategist who runs three accounts at most builds your lifecycle flows, campaign calendar, segments and deliverability, mostly in Klaviyo, with first flows live within two weeks. Results are reported as revenue next to your Shopify total, and you own the account and everything in it.",

  trust: {
    heading: "Shopify Brands That Have Trusted Ecomm Wizards",
    subheading: "We have built 150+ Shopify stores. Our email team works on the same stores, so the data behind every flow is right.",
  },

  pains: {
    heading: "Where Your Email Is Leaving Money on the Table",
    intro:
      "Fashion, beauty and wellness brands sell on newness: drops, restocks and limited runs. That makes it easy for email to turn into a stream of sale blasts. These are the four problems an email marketing agency Los Angeles brands hire should find first.",
    items: [
      {
        icon: "receipt",
        name: "Every Email Is a Discount",
        desc: "When the only sends that sell are the ones with a code in them, your customers learn to wait for the next one. Your margin pays for it on every order.",
        cost: "Full-price buyers become discount buyers, and the list stops earning between promotions.",
      },
      {
        icon: "user",
        name: "Silence After the First Order",
        desc: "No thank-you, no how-to-use, no nudge toward the next product. The customer you paid an ad platform to win hears from you again only when there is a sale.",
        cost: "Your second order rate stays low, so every new customer costs you full acquisition price.",
      },
      {
        icon: "chart",
        name: "Judging Email by Open Rates",
        desc: "Apple Mail opens messages automatically, so open rates look better than they are. Revenue per subscriber and repeat purchase rate show what email really earns.",
        cost: "You keep sending what looks good in a report, not what sells.",
      },
      {
        icon: "store",
        name: "Store Data Your Emails Can't Trust",
        desc: "A cart email with the wrong image, a back-in-stock alert that never fires, a form that slows your theme down. The fault is often on the Shopify side, which most email agencies can't touch.",
        cost: "Flows quietly underperform, and nobody can say why.",
      },
    ],
  },

  services: {
    label: "Email Services",
    heading: "Email and SMS Marketing Services for Los Angeles Shopify Brands",
    intro:
      "One team runs the platform, the flows, the calendar and the reports. Take all of it on a monthly retainer, or one piece as a fixed project. If you need paid social and the rest of your marketing too, our [link:/services/ecommerce-marketing-agency/los-angeles|ecommerce marketing work for Los Angeles brands] covers it, and our [link:/services/klaviyo-agency|Klaviyo agency] page goes deeper on the platform.",
    items: [
      {
        title: "Klaviyo Agency Work: Setup, Audit and Management",
        body: "Want one team to take the whole Klaviyo account off your hands? Most of our clients run on Klaviyo. We set it up or audit what you have, connect it to Shopify properly, and run it week to week. Moving from Mailchimp, Omnisend or Shopify Email? Your lists, consent records and templates come across too.",
      },
      {
        title: "Lifecycle Flows",
        body: "Welcome, browse and cart recovery, post-purchase, replenishment, win-back and VIP, each written for your products and your customer. Every flow is tested and kept only if it earns its place.",
      },
      {
        title: "A Campaign Calendar Built Around Your Drops",
        body: "Launches, restocks, collaborations and seasonal moments, planned weeks ahead, with Black Friday mapped out in early autumn. You approve every send before it goes out.",
      },
      {
        title: "Segments and List Health",
        body: "Segments built on what people buy and how recently they open and click. Subscribers who stop reading move to a sunset flow instead of getting every campaign, which protects your inbox placement with the ones who still buy.",
      },
      {
        title: "Deliverability",
        body: "SPF, DKIM and DMARC set up properly, with bounces and spam complaints checked every week, so a sending problem is caught before it reaches your revenue.",
      },
      {
        title: "Design and Copy",
        body: "Emails that look and sound like your brand, designed for the phone first and built as reusable templates your own team can work from.",
      },
      {
        title: "SMS as an Add-On",
        body: "Once email is working, we add texts to the flows where a text earns its place, such as abandoned checkout and back-in-stock, with consent capture and quiet hours set up first.",
      },
    ],
  },

  lifecycle: {
    label: "Flows That Sell Every Day",
    heading: "Six Flows That Follow Your Customer From Signup to Repeat Order",
    intro:
      "Campaigns sell on the day you send them. Flows sell on every other day. These are the six we build first, in the order they usually pay back.",
    items: [
      { name: "Welcome", desc: "Turns a new subscriber into a first order: who you are, why this product, and a reason to buy this week." },
      { name: "Browse and Cart Recovery", desc: "Brings back the shopper who looked or added to cart, showing the exact product and size they left behind." },
      { name: "Post-Purchase", desc: "Says thank you, shows how to get the most from the product, and asks for a review once it has arrived." },
      { name: "Replenishment", desc: "For skincare, supplements and other products that run out: a reminder timed to when the first one is nearly gone." },
      { name: "Win-Back", desc: "Reaches customers who are going quiet before they lapse, with a reason to return that is not always a discount." },
      { name: "VIP", desc: "Early access to drops and first look at new collections for your best customers, so they stay your best customers." },
    ],
  },

  local: {
    label: "Selling from Los Angeles",
    heading: "What Selling from Los Angeles Means for Your Email",
    intro:
      "California has some of the strictest rules in the country on marketing email and subscriptions, and your customers sit in every US time zone. These are the three things we plan around for Los Angeles brands.",
    items: [
      {
        icon: "alert",
        name: "California's Subject-Line Law",
        desc: "California lets people sue over a commercial email with a misleading subject line, with damages of up to $1,000 per email, and class actions over urgency and discount subject lines have grown since 2025. We write subject lines that match what the email delivers, and keep a record of every send.",
      },
      {
        icon: "calendar",
        name: "Subscriptions and California's Renewal Rules",
        desc: "Since July 1, 2025, California's automatic renewal law asks for clear consent, notice before a price change, an annual reminder and easy online cancellation. If you sell subscriptions, many of those notices are emails. We build them into your flows; your lawyer confirms the wording.",
      },
      {
        icon: "clock",
        name: "Sending From Pacific Time",
        desc: "A campaign scheduled for 9am Pacific lands at noon on the East Coast. We send in each subscriber's local time zone, so a launch email reaches New York and Los Angeles at the same hour on their own clocks.",
      },
    ],
  },

  caseStudies: {
    heading: "What Email Earned for Stores Like Yours",
    intro:
      "Three Shopify brands that brought us in to run their email, each with flows built from scratch. If you are choosing an email marketing agency Los Angeles brands can judge on results, these are ours, with the figures exactly as published.",
    items: [
      {
        slug: "living-in-sunshine-klaviyo-email",
        tags: ["Surf Lifestyle", "9 Flows", "Black Friday"],
        description: "Nine lifecycle flows and a full Black Friday plan, built from scratch for a surf lifestyle brand with 50,000+ customers. Attributed revenue rose 461.2%.",
      },
      {
        slug: "cecraft-klaviyo-email",
        industryLabel: "Home Fragrance",
        tags: ["Home Fragrance", "Core Flows", "Seasonal Campaigns"],
        description: "Three core flows and a seasonal campaign stack for a hand-poured candle brand, so repeat orders stopped depending on the next promotion.",
      },
      {
        slug: "andrea-maack-klaviyo-email",
        tags: ["Luxury Fragrance", "Flows", "SMS"],
        description: "Five core flows, a seasonal campaign calendar and SMS, built from scratch for a luxury fragrance house. Flows revenue rose 144.3%.",
      },
    ],
  },

  process: {
    heading: "From Free Audit to First Flows in Two Weeks",
    intro:
      "You see what we would change before you pay for anything. This is how work with an email marketing agency Los Angeles brands hire should start.",
    steps: [
      { title: "Free Email Audit", desc: "We review your flows, campaigns, segments, deliverability and the Shopify data behind them, then walk you through what we found on a 30-minute call. You keep the findings either way." },
      { title: "A Written Plan", desc: "Scope, price and dates in writing, with the flows to build first ranked by what they should earn." },
      { title: "First Flows Live", desc: "Within two weeks of signing. Welcome and cart recovery usually go first, because they sit closest to revenue." },
      { title: "A Calendar Around Your Drops", desc: "Launches, restocks and seasonal sends planned weeks ahead, with California's subject-line and renewal rules checked before anything goes out." },
      { title: "Weekly Reports in Revenue", desc: "Revenue by flow and campaign next to your Shopify total, every week and every month, plus a short note on what we are changing next." },
    ],
  },

  compare: {
    heading: "Building Your Email Marketing Agency Los Angeles Shortlist",
    intro: "You will probably talk to three kinds of team. Each is the right fit for someone. Here is how to tell which one your store needs.",
    options: [
      {
        name: "Full-service marketing agencies",
        goodFor: "Brands that want paid ads, social, creative and email from one supplier.",
        watchFor: "Email can be one line item among many. Ask who writes your flows and how many accounts they look after.",
      },
      {
        name: "Freelance email specialists",
        goodFor: "A one-off build or a tight budget, often with deep platform skills.",
        watchFor: "One person is a single point of failure during Black Friday, and the Shopify side is usually out of scope.",
      },
      {
        name: "Email agencies for every industry",
        goodFor: "Newsletters and campaigns for law firms, clinics and B2B companies.",
        watchFor: "Ecommerce flows depend on order and product data. Ask to see a cart or replenishment flow they built for an online store.",
      },
    ],
    us: {
      name: "Ecomm Wizards",
      points: [
        "Shopify brands of any size, with email and store work under one roof",
        "A strategist with three accounts at most",
        "First flows live within two weeks of signing",
        "Reports in revenue, checked against your Shopify total",
        "A flat fee, no cut of your email revenue, and Klaviyo billed to you directly",
        "You own the account, flows, templates and data",
      ],
    },
  },

  questions: {
    label: "Before You Hire Anyone",
    heading: "Six Questions to Ask Any Email Agency on Your List",
    intro: "Put these to every email marketing agency Los Angeles brands like yours shortlist, us included. Our answers are written here, so you can hold us to them.",
    items: [
      { q: "Who will actually write and send my emails?", a: "Our own team. You talk to your strategist on the first call, and they run no more than three accounts." },
      { q: "What exactly is in the scope?", a: "Flows, campaigns, segments, design, copy, testing, deliverability and reports, each listed in writing with the price before anything starts." },
      { q: "How will you prove email made money?", a: "Revenue by flow and campaign next to your Shopify total each week, so you see what email adds, not just what it claims. Open rates are never the proof." },
      { q: "How do you charge?", a: "A flat monthly retainer or a fixed project. No cut of your email revenue, and Klaviyo is billed to you directly, with no markup from us." },
      { q: "What happens if we stop working together?", a: "Nothing breaks. The account, flows, templates and data are yours, and we hand everything back the day you ask." },
      { q: "Can you fix problems on the store side?", a: "Yes. We build Shopify stores, so signup forms, product data and back-in-stock events are ours to fix." },
    ],
  },

  industries: {
    heading: "Industries We Run Email For",
    intro:
      "Los Angeles County is still home to more than 1,300 apparel manufacturers, and beauty, wellness and lifestyle brands sit alongside them. Here is what changes in the email program for each, and what to ask an email marketing agency Los Angeles brands in these categories hire.",
    items: [
      { icon: "shirt", name: "Apparel and Fashion", desc: "Drop announcements, back-in-stock by size, fit notes in post-purchase emails, and fewer blanket discounts." },
      { icon: "star", name: "Beauty and Skincare", desc: "Routine-building after the first order, replenishment timed to product size, and review requests once results show." },
      { icon: "food", name: "Wellness and Supplements", desc: "Subscription reminders that meet California's renewal rules, reorder nudges, and education that earns trust before the sale." },
      { icon: "home", name: "Home and Fragrance", desc: "Gifting calendars, seasonal scents, and bundles that lift order value at the holidays." },
      { icon: "flag", name: "Surf and Outdoor Lifestyle", desc: "Weather and season-led campaigns, community stories, and a Black Friday plan for big catalogs." },
      { icon: "paw", name: "Pet and Household", desc: "Auto-ship reminders, refill timing, and win-back flows for the customers who quietly switched." },
    ],
    footnote: "Selling something else online? We run email for every category, as long as the store is on Shopify.",
  },

  faqHeading: "Email Marketing Agency Los Angeles FAQs",
  faqs: [
    {
      question: "Do I need a Los Angeles email marketing company?",
      answer:
        "No. What matters is that your agency knows ecommerce email and Shopify, answers you quickly and reports in revenue. You get a shared Slack channel and a weekly report, and your sends are planned around Pacific time and built to California's email rules.",
      unique: true,
    },
    {
      question: "How much does an email marketing agency cost?",
      answer:
        "It depends on the work, so there is no price list. The number moves with how many flows need building, how many campaigns you send each month, whether SMS is included and how much design you need. A fair email marketing agency Los Angeles quote is one figure in writing before anything starts, as a flat monthly retainer or a fixed project. We take no share of your email revenue, there is no minimum store size, and Klaviyo bills you directly.",
      unique: false,
    },
    {
      question: "Are you a Klaviyo partner?",
      answer:
        "We work in Klaviyo every day. Most of our clients run on it, and we set it up, audit it and manage it for them. We also work in Shopify Email and Omnisend, and if your current platform is holding you back, we say so and plan the move.",
      unique: false,
    },
    {
      question: "How much is a 1,000-subscriber email list worth?",
      answer:
        "There is no fair fixed figure. A list's worth depends on how many people still open and click, your average order value and how often you send. In the audit we pull what your list actually earned over the last 90 days, set it against your Shopify sales, and show what each flow adds.",
      unique: false,
    },
    {
      question: "Does California's anti-spam law affect my subject lines?",
      answer:
        "It can. California lets people sue over commercial emails with misleading subject lines, with damages of up to $1,000 per email. A subject line that says a sale ends tonight when it runs all week is the kind of thing these cases cite. We write subject lines that match the email, and your lawyer has the final word on legal questions.",
      unique: true,
    },
    {
      question: "Can you set up subscription emails that meet California's renewal law?",
      answer:
        "Yes. Since July 1, 2025, California expects clear consent, notice before price changes, an annual reminder and simple online cancellation for automatic renewals. We build the reminder and notice emails into your flows and connect them to your subscription app. Your lawyer confirms the wording.",
      unique: true,
    },
    {
      question: "How soon will we see results?",
      answer:
        "Your first flows go live within two weeks of signing. How fast revenue moves depends on your traffic, your list and where you are starting from, so we will not promise a percentage before the audit. You see revenue by flow in your weekly report from the first month.",
      unique: false,
    },
    {
      question: "Can you take over our existing email account?",
      answer:
        "Yes. We audit what is there, keep what works and rebuild what does not. Nothing you have running is switched off until its replacement is live.",
      unique: false,
    },
    {
      question: "Do you also do SMS?",
      answer:
        "Yes, as an add-on. We suggest getting email right first, then adding texts to the flows where they earn their place, such as abandoned checkout and back-in-stock.",
      unique: false,
    },
  ],

  book: {
    heading: "Book Your Free Email Audit",
    sub: "Pick a time below. Before the call we review your flows, campaigns, segments, deliverability and store data. On the call, the strategist who would run your account walks you through what we found.",
    bullets: [
      "Your findings, ranked by what each fix should earn",
      "A check of your subject lines and subscription emails against California's rules",
      "The flows we would build first, and why",
      "No contract and no card. You keep the findings either way",
    ],
  },

  sources: [
    {
      id: "ca-bpc-17529-5",
      claim: "California Business and Professions Code 17529.5: unlawful to advertise in a commercial email sent from or to California with a subject line likely to mislead; recipients may recover liquidated damages of $1,000 per email (up to $1M per incident)",
      url: "https://law.justia.com/codes/california/code-bpc/division-7/part-3/chapter-1/article-1-8/section-17529-5/",
      publisher: "Justia (California Code)",
      captured: "2026-12-25",
      reviewAfterDays: 365,
    },
    {
      id: "ca-spam-litigation-2025",
      claim: "Rising wave of class actions under California's anti-spam act over misleading subject lines since 2025",
      url: "https://www.bipc.com/rising-litigation-under-californias-anti-spam-act-what-commercial-senders-need-to-know",
      publisher: "Buchanan Ingersoll & Rooney",
      captured: "2026-12-25",
      reviewAfterDays: 180,
    },
    {
      id: "ca-arl-ab2863",
      claim: "AB 2863 amends California's Automatic Renewal Law for contracts entered, amended or extended on or after July 1, 2025: express affirmative consent, notice of material price changes, annual reminders, online cancellation",
      url: "https://fenwick.com/insights/publications/california-tightens-requirements-for-automatically-renewing-subscriptions",
      publisher: "Fenwick & West",
      captured: "2026-12-25",
      reviewAfterDays: 365,
    },
    {
      id: "la-apparel-base",
      claim: "Los Angeles County apparel manufacturing base: 1,371 apparel manufacturing businesses and 18,408 employees",
      url: "https://cityclerk.lacity.org/onlinedocs/2026/26-0600_pc_gw_04-27-26.pdf",
      publisher: "Los Angeles City Clerk",
      captured: "2026-12-25",
      reviewAfterDays: 365,
    },
  ],
  wordCountTarget: [1600, 2800],
  // dateModified not set: WebPage is not in ALLOWED_SCHEMA_TYPES (lib/geo/forbidden.ts);
  // owner to decide whether to allow it.
};
