// Geo programme content model. Single source of truth for the shape of every
// hub and geo landing page under /services/<hub>[/<geo>].
//
// The build renders SHELL only: every prose slot below is filled by a human in
// lib/geo/pages/<slug>.ts. Unfilled slots stay as "[NEEDS INPUT: ...]" markers.
// There is no draft/published status: a page listed in the registry is live the
// moment it reaches main. Any marker left in a slot FAILS the build (see
// lib/geo/registry.ts assertPublishable and scripts/geo/validate-content.ts).
// That failure is deliberate: it is what stops an unfinished page reaching prod.
//
// Copy rules for everything typed into these slots: US spelling, no em dashes,
// no AI filler ("unlock", "elevate", "seamless", "cutting-edge", ...), no
// presence claims ("for [city] brands", never "in [city]" / "near me" /
// "our [city] office"). See lib/geo/forbidden.ts.

import { z } from "zod";

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------

/** Marker a human replaces with sourced copy. Anything containing this fails
 *  validation. */
export const NEEDS_INPUT = "[NEEDS INPUT";

export const REVIEW_AFTER_DAYS = [90, 180, 365] as const;
export type ReviewAfterDays = (typeof REVIEW_AFTER_DAYS)[number];

export const ASSET_RENDERERS = ["matrix", "checklist", "model", "frequency", "comparison"] as const;
export type AssetRenderer = (typeof ASSET_RENDERERS)[number];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
/** ISO date, or an unfilled marker while the page is a draft. A published page
 *  with a marker here fails validation (registry.validatePage). */
const isoDate = z
  .string()
  .refine((s) => ISO_DATE_RE.test(s) || s.startsWith(NEEDS_INPUT), "ISO date (YYYY-MM-DD) or a [NEEDS INPUT] marker");

// ---------------------------------------------------------------------------
// Sub-objects
// ---------------------------------------------------------------------------

/** A dated, attributable source for a fact rendered on the page. */
export const SourceSchema = z.object({
  /** Stable id referenced inline in prose as [src:id]. */
  id: z.string().min(1),
  /** What this source supports, in one line. */
  claim: z.string().min(1),
  url: z.string().min(1),
  publisher: z.string().min(1),
  /** ISO date the fact was captured. */
  captured: isoDate,
  reviewAfterDays: z.union([z.literal(90), z.literal(180), z.literal(365)]),
});
export type Source = z.infer<typeof SourceSchema>;

/** A proof card. Resolves to /case-studies/<slug>; NEVER a bare index link and
 *  NEVER a client location. `verified` is literally `true`: the type will not
 *  accept a study that has not passed the client verification table. */
export const CaseStudyRefSchema = z.object({
  slug: z.string().min(1),
  vertical: z.string().min(1),
  whatWasBuilt: z.string().min(1),
  /** Must be a measurable outcome, e.g. "+46% conversion rate". */
  outcome: z.string().min(1),
  verified: z.literal(true),
});
export type CaseStudyRef = z.infer<typeof CaseStudyRefSchema>;

export const FAQSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
  /** True when this question exists on no other page in the geo set. */
  unique: z.boolean(),
});
export type FAQ = z.infer<typeof FAQSchema>;

export const ObjectionSchema = z.object({
  objection: z.string().min(1),
  answer: z.string().min(1),
});
export type Objection = z.infer<typeof ObjectionSchema>;

/** The Only-Here Asset: a static, accessible table / checklist / model with its
 *  method disclosed ABOVE the artifact and a review flag. Never paragraphs. */
export const OnlyHereAssetSchema = z.object({
  title: z.string().min(1),
  /** One-line framing shown under the title (what the reader gets). */
  intro: z.string().optional(),
  renderer: z.enum(ASSET_RENDERERS),
  method: z.object({
    sampleSize: z.number().int().positive().optional(),
    window: z.string().optional(),
    captured: isoDate,
    howGathered: z.string().min(1),
  }),
  /** First column is the row label column; give it a header too. */
  columns: z.array(z.string().min(1)).min(2),
  /** Hide the column headings visually. They stay in the DOM as real <th>
   *  elements, so the table keeps its header semantics for a screen reader.
   *
   *  Set this when the headings are scaffolding rather than information: a
   *  "figure / what it means" table explains itself from its rows, and a
   *  header like "Across the ten" makes a reader stop and decode a label
   *  instead of reading the number. */
  hideColumnHeaders: z.boolean().optional(),
  rows: z
    .array(
      z.object({
        label: z.string().min(1),
        cells: z.array(z.string()),
        note: z.string().optional(),
      }),
    )
    .min(1),
  /** The conclusion drawn from the artifact, in prose. */
  derived: z.string().min(1),
  /** Optional derived list, e.g. "Don't use Shopify if..." with 4-5 conditions. */
  derivedList: z
    .object({
      title: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    })
    .optional(),
  supportingBlocks: z.array(z.object({ heading: z.string().min(1), body: z.string().min(1) })).optional(),
  /** A caveat rendered directly under the artifact, in the Disclaimer component's
   *  amber note. Added 2026-09-11 for the San Diego subscription-compliance
   *  checklist, whose Build Manual card requires a not-legal-advice line and
   *  requires the work to be framed as done alongside the reader's counsel
   *  rather than instead of it.
   *
   *  Scoped to the asset rather than the page on purpose. The artifact is what
   *  carries the legal content, so the caveat belongs attached to it, and
   *  keeping it here means the shared geo template is untouched for the six
   *  published pages that do not need one. */
  disclaimer: z.string().min(1).optional(),
  /** Section background. Defaults to white; California sets cream
   *  (2026-09-19, owner's call) so its sections keep alternating. */
  tone: z.enum(["white", "cream"]).optional(),
  reviewAfterDays: z.union([z.literal(90), z.literal(180), z.literal(365)]),
});
export type OnlyHereAsset = z.infer<typeof OnlyHereAssetSchema>;

/** "Who we work with": the categories this agency has actually shipped in, and
 *  what changes technically in each. Keep the list to categories the case-study
 *  corpus can back, so the proof block below it reads as evidence rather than
 *  coincidence. */
/** Icon keys the SegmentsBlock knows how to draw. Adding a key here means
 *  adding the matching SVG in components/sections/geo/SegmentsBlock.tsx. */
export const SEGMENT_ICONS = ["apparel", "beauty", "consumable", "jewelry", "outdoor", "wholesale", "cart", "box", "platform", "search", "code", "chart"] as const;
export type SegmentIcon = (typeof SEGMENT_ICONS)[number];

export const SegmentSchema = z.object({
  icon: z.enum(SEGMENT_ICONS),
  name: z.string().min(1),
  /** What is genuinely different about building for this category. */
  what: z.string().min(1),
  /** The concrete failure mode, rendered in the callout strip. Name the thing
   *  that actually goes wrong, not a benefit restated as a risk. */
  breaks: z.string().min(1),
});
export type Segment = z.infer<typeof SegmentSchema>;

export const SegmentsSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  items: z.array(SegmentSchema).min(3).max(9),
});
export type Segments = z.infer<typeof SegmentsSchema>;

/** The full service list, rendered as the sticky-intro + accordion layout the
 *  Shopify development landing page uses. One entry per service, in the order
 *  a buyer would meet them, so the first item is open on load and reads as the
 *  headline service. */
export const ServicesListSchema = z.object({
  /** Small uppercase label above the heading. */
  label: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1),
  ctaLabel: z.string().min(1),
  items: z
    .array(z.object({ title: z.string().min(1), body: z.string().min(1) }))
    .min(4)
    .max(12),
});
export type ServicesList = z.infer<typeof ServicesListSchema>;

/** Industries block. Deliberately NOT a grid of nouns: every agency has one of
 *  those and it reads as padding. Each entry has to say what is actually
 *  different about marketing that industry, which is the part a reader cannot
 *  get from a list of category names. */
export const IndustriesSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  items: z
    .array(
      z.object({
        name: z.string().min(1),
        /** The one thing that changes about marketing in this vertical. */
        whatsDifferent: z.string().min(1),
      }),
    )
    .min(4)
    .max(8),
});
export type Industries = z.infer<typeof IndustriesSchema>;

/** One discipline deep-dive, rendered as an alternating image + text row.
 *
 *  Exists for pages whose target keyword is the BROAD agency term rather than a
 *  named service. Someone searching "shopify agency <city>" may want design,
 *  build, SEO, marketing or retention, and Positioning (Master Strategy 6) says
 *  the keyword sets the page's angle without narrowing what it sells. A single
 *  services accordion answers that reader with a task list; this block answers
 *  with the disciplines themselves, each evidenced by a real case study.
 *
 *  Every discipline is anchored to a published study by slug. The brand name,
 *  image and headline metric are read from lib/case-studies.ts at render time
 *  and never retyped here, so a discipline cannot claim proof that does not
 *  exist. */
export const DisciplineSchema = z.object({
  /** Small uppercase label above the heading, e.g. "Design and UX". */
  label: z.string().min(1),
  heading: z.string().min(1),
  /** Optional single supporting line. Deliberately NOT a paragraph: the owner
   *  ruled (2026-09-05) that by this point in the page the reader has done all
   *  the reading they are going to do, so the heading carries the argument and
   *  the video carries the proof. Present only where an assigned secondary
   *  keyword has to live somewhere; omitted entirely otherwise. */
  body: z.string().min(1).optional(),
  /** Alt text for this row's image or video. Falls back to a generated
   *  "<brand> storefront we built" when unset. Set it where the image can
   *  honestly carry the discipline's own language: it is the one place a
   *  keyword and a genuine description coincide. Never imply a location. */
  imageAlt: z.string().min(1).optional(),
  /** Case study slug that evidences THIS discipline. A slug that resolves to no
   *  published study renders the row without its proof panel rather than
   *  inventing one. */
  /** Optional sub-services this discipline covers, rendered as small chips.
   *  Borrowed from dd.nyc, whose service cards each list four to six
   *  sub-services: on a shortlist-stage page it lets a reader confirm their own
   *  job is in scope without reading the paragraph. Keep every entry to
   *  something we actually sell and have a page for. */
  covers: z.array(z.string().min(1)).min(3).max(8).optional(),
  caseSlug: z.string().min(1),
  cta: z.object({ label: z.string().min(1), href: z.string().startsWith("/") }).optional(),
});
export type Discipline =z.infer<typeof DisciplineSchema>;

/** One service on a service-format page. With only title + body it renders
 *  as an accordion row. With heading, covers and caseSlug it renders as a
 *  visual row (DisciplineBlocks): service name as the eyebrow, its own H3,
 *  chips, and the case-study video read from lib/case-studies.ts by slug.
 *  The owner set the visual layout for the 16 Shopify development pages on
 *  2026-11-12: 6 rows, every heading, chip and line unique per page, each row
 *  a different case study from the page's own case-studies section. */
export const ServiceRowSchema = z.object({
  /** Service name. Rendered as the eyebrow; counts as a heading for keywords. */
  title: z.string().min(1),
  /** The row's H3 in the visual layout. */
  heading: z.string().min(1).optional(),
  body: z.string().min(1),
  covers: z.array(z.string().min(1)).min(3).max(6).optional(),
  caseSlug: z.string().min(1).optional(),
  imageAlt: z.string().min(1).optional(),
  /** Omitted where no matching service page exists: no invented links. */
  cta: z.object({ label: z.string().min(1), href: z.string().startsWith("/") }).optional(),
});
export type ServiceRow = z.infer<typeof ServiceRowSchema>;

export const DisciplinesSchema = z.object({
  label: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1),
  items: z.array(DisciplineSchema).min(3).max(8),
});
export type Disciplines = z.infer<typeof DisciplinesSchema>;

/** Results and client voice. Only slugs: every quote, name, role, avatar and
 *  metric is read from lib/case-studies.ts at render time, so a testimonial can
 *  only appear if a real published case study carries it. Nothing is retyped
 *  here, which makes inventing one impossible by construction. */
export const ResultsSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  slugs: z.array(z.string().min(1)).min(1).max(4),
  /** Optional per-slug headline, keyed by slug, so a page can lead each slide
   *  on the metric that matters HERE rather than on the study's hero number.
   *  Use the {brand} token where the brand name should appear in bold. Without
   *  an entry the headline is built from the study's own hero metric. Claims
   *  must still be supported by that study's stats. */
  headlines: z.record(z.string(), z.string()).optional(),
});
export type Results = z.infer<typeof ResultsSchema>;

/** The client logo bar under the hero. Copy only: the logo set itself lives in
 *  the component, because it is the same verified list on every page.
 *  Brand-stat tokens such as {storesBuilt} are substituted at render time, so a
 *  revised headline figure never has to be chased through page copy. */
export const TrustSchema = z.object({
  heading: z.string().min(1),
  subheading: z.string().min(1),
});
export type Trust = z.infer<typeof TrustSchema>;

export const ConversionSchema = z.object({
  /** Section heading. Optional: ConversionBlock falls back to its own default
   *  when a page does not set one. Added 2026-09-02 because the default
   *  ("Tell us about your store") asks the reader for a favour, and this block
   *  is meant to be the page's strongest moment. */
  heading: z.string().min(1).optional(),
  /** One line restating what the reader gets from a call, specific to this page.
   *  NOTE: rendered ONLY when `audit` is absent. When a page carries an audit,
   *  the audit object replaces this line entirely (see ConversionBlock). */
  whatYouGet: z.string().min(1),
  /** One sentence naming something we would advise AGAINST spending on. */
  whatWeWillTellYouNotToDo: z.string().min(1),
  /** When they hear back, and from whom. */
  responseExpectation: z.string().min(1),
  /** The free audit, per Copy Standard v2.0 section 8.4. Optional on the schema
   *  so the three published hubs, which predate v2.0, still validate; REQUIRED
   *  on every page written to v2.0. Carries the offer that makes either door
   *  worth taking, so it gets the most words in the block.
   *
   *  Copy rules for this object: zero keyword targets anywhere inside it, under
   *  180 words of prose above the form, Reading Ease 70+, second person in every
   *  sentence. Never call it a consultation, discovery session or strategy
   *  session. */
  audit: z
    .object({
      /** One sentence tying back to THIS page's idea statement. Never generic. */
      transition: z.string().min(1),
      /** The ask: the reader names the one thing hurting the store most. */
      offer: z.string().min(1),
      /** Exactly three: what is happening, why, and how to fix it. */
      parts: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1)]),
      /** One line on what the audit will NOT do, so the promise stays credible. */
      limit: z.string().min(1),
      /** Unambiguous. No follow-up sequence, no obligation. */
      noObligation: z.string().min(1),
      /** Business days from submission to delivery, and the format it arrives in.
       *  Optional since 2026-08-31 on the owner's call. Copy Standard 8.4 asks
       *  for both to be named, so leaving this unset is a deliberate exception
       *  rather than an oversight: state a turnaround wherever one can be
       *  committed to, and omit it rather than inventing one that cannot.
       *
       *  Rendered as its own paragraph ABOVE the booking button since
       *  2026-09-02. It used to trail the no-obligation line in small print,
       *  which buried the one sentence arguing for the call. */
      turnaround: z.string().min(1).optional(),
      /** The second door, rendered beside the booking button. One short line
       *  telling a reader who does not want a call what to do instead. The
       *  button is the primary; this is deliberately quieter, and must never
       *  read as pressure to take the call. */
      secondDoor: z.string().min(1).optional(),
    })
    .optional(),
});
export type Conversion = z.infer<typeof ConversionSchema>;

/** A link rendered inside the service map (H3 hub only). */
export const ServiceMapItemSchema = z.object({
  name: z.string().min(1),
  href: z.string().startsWith("/"),
  /** One line: what this service contributes. Must NOT re-explain the service. */
  role: z.string().min(1),
});
export type ServiceMapItem = z.infer<typeof ServiceMapItemSchema>;

/** One phase card in the engagement block. Rendered as a numbered card matching
 *  the process section on the live Shopify development landing page: the step
 *  number is generated from array position, so the order of `steps` IS the
 *  sequence. */
export const EngagementStepSchema = z.object({
  /** Timing label, e.g. "Week 1" or "Weeks 2 to 4". Shown above the title. */
  week: z.string().min(1),
  /** Phase name, e.g. "Scope and fixed price". */
  title: z.string().min(1),
  what: z.string().min(1),
});
export type EngagementStep = z.infer<typeof EngagementStepSchema>;

/** Block 5 on a hub page. Heading and intro live here rather than in the
 *  template because they are copy, not layout. */
export const EngagementSchema = z.object({
  heading: z.string().min(1),
  intro: z.string().min(1),
  steps: z.array(EngagementStepSchema).min(3).max(6),
});
export type Engagement = z.infer<typeof EngagementSchema>;

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------

const BaseSchema = z.object({
  /** URL slug for hubs ("ecommerce-agency") or geo ("los-angeles"). */
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "kebab-case slug, no dots"),
  /** Site-relative path, e.g. "/services/ecommerce-agency". Self-canonical. */
  path: z.string().startsWith("/services/"),

  // SEO
  targetKeyword: z.string().min(1),
  secondaryKeywords: z.array(z.string()),
  /** Tertiary / FAQ keyphrases assigned to this page in the keyword plan. These
   *  are long-tail question forms: they earn their place through the FAQ block
   *  and answer-shaped passages, not through exact-match repetition. Tracked
   *  here so scripts/geo/keyword-report.ts can prove coverage instead of
   *  assuming it. */
  faqKeywords: z.array(z.string()).default([]),
  /** <title>, rendered as title.absolute (no site suffix appended). */
  metaTitle: z.string().min(1).max(70),
  metaDescription: z.string().min(1).max(170),
  /** Short label for the dynamic OG card and hero eyebrow. */
  shortTitle: z.string().min(1).max(60),
  /** Concise category for Service schema serviceType, e.g. "Ecommerce agency". */
  serviceType: z.string().min(1),

  // Spine
  /** Exact target keyword, sentence-cased. */
  h1: z.string().min(1),
  /** The line under H1: revenue band + who this is NOT for. */
  qualifier: z.string().min(1),
  /** Optional hero image. Present: the hero splits into two columns. Absent:
   *  the copy runs full width. Alt text describes the image, and must never
   *  imply a location. */
  heroImage: z
    .object({
      src: z.string().startsWith("/"),
      alt: z.string().min(1),
      /** Optional "W / H" crop, e.g. "5 / 4". Set it when the source file is
       *  taller than the copy column needs; the image is cropped, not squashed.
       *  Omit to render the file at its natural proportions. */
      aspect: z.string().regex(/^\d+ \/ \d+$/).optional(),
      /** Optional autoplaying video. When set, `src` becomes the poster and the
       *  still shown under prefers-reduced-motion, so the hero still satisfies
       *  WCAG 2.2.2 for anything that moves on its own. */
      video: z.string().startsWith("/").optional(),
      /** A transparent cut-out graphic rather than a photo: drops the hero's
       *  drop shadow and rounded corners, which draw a box around it.
       *  Added 2026-09-19 for California's composite. */
      cutout: z.boolean().optional(),
    })
    .optional(),
  /** Background of the "Explore more Shopify services" band. Defaults to
   *  cream; California sets white (2026-09-19, owner's call). */
  relatedTone: z.enum(["white", "cream"]).optional(),
  /** Background of the "what we do about it" / process block. Defaults to
   *  white; set "cream" where it would sit white-on-white (2026-09-22). */
  whatWeDoAboutItTone: z.enum(["white", "cream"]).optional(),
  /** Optional hero stat strip. Values should come from lib/brand-stats.ts or be
   *  otherwise verifiable; do not invent a figure to fill the fourth slot. */
  heroStats: z
    .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
    .min(3)
    .max(4)
    .optional(),
  hook: z.string().min(1),
  /** 40-60 word answer-first block. Defines the entity the page is named after
   *  and states who it is for. This is the passage AI Overviews and LLM answers
   *  quote, so it must stand alone without the surrounding page. */
  quickAnswer: z.string().min(1).optional(),
  /** Optional client logo bar, rendered directly under the hero. */
  trust: TrustSchema.optional(),
  /** Optional "who we work with" category block. */
  segments: SegmentsSchema.optional(),
  /** When true, `segments` renders in block 3's slot (straight after the
   *  hook) INSTEAD of the place layer, and placeLayer may be omitted.
   *  Added 2026-09-19 on the owner's instruction for California, a state page
   *  where a place block could only name cities, which he ruled out. The
   *  industries block answers "have you built a store like mine" at the top
   *  of the page instead. validatePage fails a page that sets neither. */
  segmentsReplacePlace: z.boolean().optional(),
  /** Case-studies-style green glow and dot pattern behind the hero.
   *  Added 2026-09-19 for California; off unless set. */
  heroGlow: z.boolean().optional(),
  /** Hero primary button label. Defaults to "Talk to us"; set it to match the
   *  page's inline CTAs so the page has one action with one label (Page
   *  Standard Step 03). Added 2026-09-19 for California. */
  heroCtaLabel: z.string().min(1).optional(),
  /** Render the services menu before the gradient layer instead of after it.
   *  For keywords where the reader hasn't picked a service (Page Standard
   *  Step 07: menu early). Added 2026-09-19 for California. */
  servicesBeforeGradient: z.boolean().optional(),
  /** Render the Only-Here Asset (and its midCta) BEFORE the services menu
   *  rather than after it.
   *
   *  Added 2026-09-24 for Boston #23 after two independent reviews hit the
   *  same wall: the hook promises "everything we found is below", and the
   *  reader then has to scroll the whole discipline menu before the research
   *  pays that off. One reviewer measured the delay, the other simply stopped
   *  reading there.
   *
   *  Opt-in, so the published pages keep the order they shipped with. Note the
   *  comment above the services block in GeoPageTemplate still claims services
   *  sit after the asset; that stopped being true on 2026-09-05 when the asset
   *  was moved down, and this flag is how a page gets the older behaviour. */
  assetBeforeServices: z.boolean().optional(),
  /** Optional industries block. Verifiable: every brand named must have a
   *  published case study. */
  industries: IndustriesSchema.optional(),
  /** Optional discipline deep-dives (alternating image + text). For broad-term
   *  pages where the searcher may want any of several services. */
  disciplines: DisciplinesSchema.optional(),
  /** Optional full service list (sticky intro + accordion). */
  servicesList: ServicesListSchema.optional(),
  /** Optional results + client-quote block. When present it REPLACES the proof
   *  card grid, so a page shows one case-study section rather than two. */
  results: ResultsSchema.optional(),
  asset: OnlyHereAssetSchema,
  /** Label for the hero's secondary button, which jumps to the Only-Here Asset.
   *  Defaults to the platform-cost wording, which is only right on a page whose
   *  asset is a cost table. Set it to describe THIS page's asset. */
  assetCtaLabel: z.string().min(1).optional(),
  /** Optional override for the hero's secondary button, when it should point
   *  somewhere other than the Only-Here Asset (e.g. "#proof"). Takes precedence
   *  over assetCtaLabel. Present so a page can send the secondary CTA at its
   *  case studies without changing where the other hubs' heroes point. */
  heroSecondaryCta: z.object({ label: z.string().min(1), href: z.string().min(1) }).optional(),
  /** Drops the hero's secondary button altogether, leaving one action in the
   *  hero. Added 2026-10-10 for Maryland #38, whose asset is a table of a
   *  federal rule: pointing a shopper's second click at that reads as homework
   *  rather than as an invitation, so the page offers nothing but "get in
   *  touch". Leave it unset and the secondary button behaves as before. */
  hideHeroSecondaryCta: z.boolean().optional(),
  /** One-line conversion prompt rendered directly under the Only-Here Asset,
   *  where reader intent peaks. Keep it a question or an offer, not a slogan. */
  /** Inline prompt rendered directly AFTER the Only-Here Asset. The reader has
   *  just worked through original research and is at the highest intent the
   *  page produces; without this the next chance to act is the form. */
  midCta: z.object({ text: z.string().min(1), label: z.string().min(1) }).optional(),
  /** How we approach the work, as its own section between the place layer and
   *  the proof block. Optional, but on any page where design is part of the
   *  offer this is the block that separates us from a design studio, and it
   *  needs a heading of its own to survive a skim. */
  approach: z.object({ heading: z.string().min(1), body: z.string().min(1) }).optional(),
  /** Inline prompt rendered directly after the proof block. Case studies are
   *  the moment a reader believes we can do it; asking there costs them no
   *  scrolling. Added 2026-09-03. */
  proofCta: z.object({ text: z.string().min(1), label: z.string().min(1) }).optional(),
  /** Third inline prompt, rendered after the "What we do about it" block.
   *  Added 2026-09-03. That block ends on price, and the sections after it
   *  (objections, FAQ) are where a reader resolves their last doubt, so the
   *  stretch had no way to act across five sections.
   *
   *  Neither of these is a second OFFER, which Copy Standard 1.4 forbids. Both
   *  are pointers to #contact, where the two doors still sit together. */
  closingCta: z.object({ text: z.string().min(1), label: z.string().min(1) }).optional(),
  /** Inline prompt rendered directly after the "What we do about it" block
   *  (shown as "How a project starts" on California), immediately above the
   *  FAQ. Added 2026-09-19 on the owner's instruction after a CRO review: that
   *  block ends on the first step of an engagement, which is the moment to
   *  offer it, and closingCta renders earlier, above the objections. Optional
   *  and inert on every page that doesn't set it. */
  processCta: z.object({ text: z.string().min(1), label: z.string().min(1) }).optional(),
  /** Fourth inline prompt, rendered directly after the services block, whether
   *  that is the discipline rows, the accordion or the numbered process. Added
   *  2026-09-05: the reader has just been shown everything we sell and is at
   *  the point of working out which of it applies to them, and the next chance
   *  to act was otherwise two sections away. Like the other three, this is a
   *  pointer to #contact, not a second offer (Copy Standard 1.4). */
  servicesCta: z.object({ text: z.string().min(1), label: z.string().min(1) }).optional(),
  /** Optional heading for the "what we do about it" block. The template's
   *  default is "What we do about it", which reads as a placeholder rather than
   *  a heading: it names no subject and promises nothing. Set this per page.
   *  Kept optional so published pages that never set it are untouched. */
  whatWeDoAboutItHeading: z.string().min(1).optional(),
  /** Section headings are copy, not layout, so they live here rather than being
   *  hardcoded in the template. Write a real headline: a bare noun like "Proof"
   *  reads as a placeholder. */
  proofHeading: z.string().min(1),
  objectionsHeading: z.string().min(1),
  /** Optional FAQ section heading. Defaults to "<shortTitle> FAQs", which is
   *  accurate and completely generic; set this where the page deserves a line
   *  a human would actually say. */
  faqHeading: z.string().min(1).optional(),
  /** 2-3 when published (validatePage enforces); may be empty while the client
   *  verification table is incomplete, since `verified: true` cannot be set
   *  honestly before then. */
  proof: z.array(CaseStudyRefSchema).max(3),
  // 3 or 4. Copy Standard v2.0 section 6.1 says to research 5-7 objections and
  // "select the 3-4 that genuinely apply to this page's service and reader", so
  // the previous hard .length(3) was stricter than the standard it enforces and
  // blocked a legitimate fourth. Range widened 2026-09-02. The floor stays at 3:
  // fewer than that is not an objection section, and section 6.4 still requires
  // at least one of them to be conceded honestly.
  objections: z.array(ObjectionSchema).min(3).max(4),
  // Raised from 8 on 2026-08-27. Geo pages append entity-shaped questions
  // ("Do you provide Shopify development in Los Angeles?") beneath the
  // service-specific ones; those are written for retrieval, not for humans,
  // and 8 does not fit both sets.
  // Raised 12 -> 14 on 2026-09-03 to fit a scope-qualifier FAQ ("do you do ads
  // and email too?") alongside the existing set. Master Strategy 5.5 asks for
  // 6-8, and that number describes the human-facing questions; the entity-shaped
  // ones written for retrieval sit on top of it. If this ceiling is reached
  // again the answer is to CUT weak questions, not to raise it a third time.
  faqs: z.array(FAQSchema).min(6).max(14),
  conversion: ConversionSchema,
  sources: z.array(SourceSchema),
  wordCountTarget: z.tuple([z.number().int().positive(), z.number().int().positive()]),
  /** Soft presence-claim phrases (e.g. "in California") a human has reviewed and
   *  accepted as non-presence context. check-forbidden requires an entry here
   *  for every soft flag it finds. */
  reviewedPhrases: z.array(z.string()).optional(),
});

export const HubPageSchema = BaseSchema.extend({
  type: z.literal("hub"),
  /** Block 3: service, delivery model, price band. Paragraphs split on blank lines. */
  whatWeDo: z.string().min(1),
  /** Optional map variant (H3): links down to the service pages it gathers. */
  serviceMap: z.array(ServiceMapItemSchema).optional(),
  /** Block 5: the engagement, phase by phase. */
  engagement: EngagementSchema,
  /** Block 6: explicit scope boundary, one item per line. */
  whatWeDontDo: z.array(z.string().min(1)).min(1),
  /** H2 over the hub-down city links (HubCityLinks). Must say the brands are
   *  in the markets, never that we are. Falls back to a shortTitle-based line.
   *  Added 2026-09-17, replacing the hardcoded "By market". */
  childrenHeading: z.string().min(1).optional(),
  /** Paths of geo pages beneath this hub (rendered only when those are published). */
  children: z.array(z.string().startsWith("/services/")),
});
export type HubPage = z.infer<typeof HubPageSchema>;

export const GeoPageSchema = BaseSchema.extend({
  type: z.literal("geo"),
  /** Path of the owning hub, e.g. "/services/shopify-development-agency". */
  hub: z.string().startsWith("/services/"),
  geo: z.object({
    name: z.string().min(1),
    type: z.enum(["metro", "state"]),
    /** Passed to Service.areaServed. Country stays "United States"; the
     *  place name is descriptive, never a presence claim. */
    areaServed: z.string().min(1),
  }),
  archetype: z.array(z.string().regex(/^[A-G]$/)).min(1),
  /** Block 3: the reader's commercial world, refracted through the service. */
  /** Optional only for pages that set segmentsReplacePlace; validatePage
   *  fails any other geo page without it. */
  placeLayer: z.string().min(1).optional(),
  /** Optional H2 for blocks 3 and 4. Both render headless by default, because
   *  in the original spine they read as narrative continuing from the hook.
   *  That works on a short page and stops working on a long one: with the
   *  optional blocks in place, a headless run of 800+ words leaves a reader no
   *  anchor and leaves the page's two best passages with no heading above them,
   *  which is a real cost for passage extraction.
   *
   *  Write a heading that frames the question the block answers. It must not
   *  repeat a keyword that opens the block: Copy Standard 7.5 counts a keyword
   *  in a heading and again in that heading's first sentence as stuffing. */
  placeLayerHeading: z.string().min(1).optional(),
  /** Block 4: service x place. Minimum two sourced facts. */
  gradientLayer: z.string().min(1),
  gradientLayerHeading: z.string().min(1).optional(),
  /** Background of the gradient band. Defaults to cream; Raleigh sets white
   *  (2026-09-29, owner's call) because assetBeforeServices plus a cream asset
   *  put three cream bands in a row and the alternation was lost. */
  gradientLayerTone: z.enum(["white", "cream"]).optional(),
  gradientFacts: z.array(SourceSchema),
  /** Optional block written FOR THE QUERY rather than for the reader: three or
   *  four declarative sentences naming who the page serves and what it covers.
   *  Deliberately plain, because the job is to be liftable whole by an AI
   *  Overview. Must not define the H1 term (Copy Standard 5.1 bans definition
   *  sections); it states scope, which is a different thing. */
  searchIntent: z.string().min(1).optional(),
  /** Optional honest-local block. Answers "can we actually work together" on a
   *  page that makes no presence claim, by replacing proximity with a delivery
   *  term: who is watching on release day, in what window, on which channel. */
  howWeWork: z
    .object({
      heading: z.string().min(1),
      intro: z.string().min(1),
      items: z.array(z.object({ title: z.string().min(1), body: z.string().min(1) })).min(3).max(5),
      /** Section background. Defaults to cream; California sets white
       *  (2026-09-19, owner's call) because it follows the cream table. */
      tone: z.enum(["white", "cream"]).optional(),
    })
    .optional(),
  /** Optional numbered process block, shared with the hub schema.
   *  Added for pages whose keyword names a service the reader has already
   *  chosen, where the real question is what actually happens and when. That is
   *  the dominant pattern on the SEO SERP: every page ranking for
   *  "shopify seo agency new york" walks through a numbered method, because the
   *  buyer has usually been burned once and wants the sequence in advance. */
  engagement: EngagementSchema.optional(),
  /** Block 6: the response, in prose. */
  whatWeDoAboutIt: z.string().min(1),
});
export type GeoPage = z.infer<typeof GeoPageSchema>;

export const GeoProgrammePageSchema = z.discriminatedUnion("type", [HubPageSchema, GeoPageSchema]);
export type GeoProgrammePage = z.infer<typeof GeoProgrammePageSchema>;

// ---------------------------------------------------------------------------
// Service-format location pages (geo v5, from 2026-11-08)
// ---------------------------------------------------------------------------
//
// The owner's approved format for the v5 S2 pages: a normal service page
// written for one location, mirroring the hub it sits under (hero, trust bar,
// pain points, services, location blocks, case studies, process, compare,
// industries, why us, FAQ, book a call). No gradient layer and no Only-Here
// research asset, which is why this is a separate schema rather than a third
// branch of GeoProgrammePageSchema: every consumer of that union assumes an
// asset, objections and a conversion block, and the 42 published pages keep
// rendering exactly as before.
//
// The same hard rules apply: no presence claims, nothing invented, no prices,
// case studies read from lib/case-studies.ts by slug, and the 60% shingle
// gate across the whole set (check-shingles compares these pages against the
// old-format pages too).

/** Icons the ServicePageTemplate knows how to draw. */
export const SERVICE_ICONS = [
  "clock", "grid", "star", "alert", "layers", "user", "box", "truck", "calendar", "receipt",
  "shirt", "home", "food", "flag", "paw", "cart", "code", "chart", "search", "store",
] as const;
export type ServiceIcon = (typeof SERVICE_ICONS)[number];

const iconCard = z.object({ icon: z.enum(SERVICE_ICONS), name: z.string().min(1), desc: z.string().min(1) });

export const ServiceGeoPageSchema = z.object({
  type: z.literal("service"),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "kebab-case slug, no dots"),
  path: z.string().startsWith("/services/"),
  /** Path of the owning hub, e.g. "/services/shopify-development-agency". */
  hub: z.string().startsWith("/services/"),
  geo: z.object({
    name: z.string().min(1),
    type: z.enum(["metro", "state"]),
    areaServed: z.string().min(1),
  }),

  // SEO
  targetKeyword: z.string().min(1),
  secondaryKeywords: z.array(z.string()),
  faqKeywords: z.array(z.string()).default([]),
  metaTitle: z.string().min(1).max(70),
  metaDescription: z.string().min(1).max(170),
  /** Hub-down link label and OG card title. */
  shortTitle: z.string().min(1).max(60),
  serviceType: z.string().min(1),

  // 1. Hero
  hero: z.object({
    badge: z.string().min(1),
    /** H1 = h1Lead + gradient span + h1Tail. */
    h1Lead: z.string(),
    h1Gradient: z.string().min(1),
    h1Tail: z.string(),
    intro: z.string().min(1),
    stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(3).max(4),
    /** Hero composite (case-study screenshots + result badges, transparent
     *  background). `cutout` drops the frame's rounded corners and shadow,
     *  which would draw a box around a transparent image. */
    image: z.object({ src: z.string().startsWith("/"), alt: z.string().min(1), cutout: z.boolean().optional() }),
    /** Small line under the CTAs. */
    footnote: z.string().min(1).optional(),
  }),
  /** Scope summary rendered directly under the hero: 35 to 70 words, plain,
   *  third person, standing alone. Written to be lifted whole by AI Overviews
   *  and answer engines (who we are, what we build, for whom, on what terms).
   *  States scope; never defines the H1 term (Copy Standard 5.1). */
  summary: z.string().min(1),
  // 2. Trust bar (logos are shared, copy is not)
  trust: z.object({ heading: z.string().min(1), subheading: z.string().min(1) }),
  // 3. Pain points
  pains: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(iconCard.extend({ cost: z.string().min(1) })).min(3).max(6),
  }),
  // 4. Services
  services: z.object({
    label: z.string().min(1),
    heading: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(ServiceRowSchema).min(4).max(10),
  }),
  // 4b. Optional hub sections a page can borrow (owner, 2026-12-25: "add some
  //     of the email hub sections, whatever that page needs"). Lifecycle =
  //     numbered stage cards after the services; questions = "ask any agency"
  //     cards with our written answers, after the compare.
  lifecycle: z
    .object({
      label: z.string().min(1),
      heading: z.string().min(1),
      intro: z.string().min(1),
      items: z.array(z.object({ name: z.string().min(1), desc: z.string().min(1) })).min(3).max(6),
    })
    .optional(),
  questions: z
    .object({
      label: z.string().min(1),
      heading: z.string().min(1),
      intro: z.string().min(1),
      items: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).min(3).max(6),
    })
    .optional(),
  // 5. Location section: what this place means for the store
  local: z.object({
    label: z.string().min(1),
    heading: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(iconCard).min(2).max(4),
  }),
  // 6. Case studies, by vertical. Brand, image and metric come from
  //    lib/case-studies.ts; only the framing line and tags live here.
  caseStudies: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    items: z
      .array(
        z.object({
          slug: z.string().min(1),
          tags: z.array(z.string().min(1)).min(2).max(4),
          description: z.string().min(1),
          video: z.string().startsWith("/").optional(),
          // Shorter industry chip for cards where the study's own label collides with the metric pill.
          industryLabel: z.string().min(1).max(24).optional(),
        }),
      )
      .min(3)
      .max(4),
  }),
  // 7. Process: shared structure, copy per location
  process: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    steps: z.array(z.object({ title: z.string().min(1), desc: z.string().min(1) })).length(5),
  }),
  // 8. Compare: the kinds of agency a buyer here gets offered. Categories,
  //    never named firms.
  compare: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    options: z
      .array(z.object({ name: z.string().min(1), goodFor: z.string().min(1), watchFor: z.string().min(1) }))
      .min(2)
      .max(3),
    us: z.object({ name: z.string().min(1), points: z.array(z.string().min(1)).min(3).max(6) }),
  }),
  // 9. Industries
  industries: z.object({
    heading: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(iconCard).min(4).max(8),
    footnote: z.string().min(1).optional(),
  }),
  // 10. Why us is shared (template constant).
  // 11. FAQ
  faqHeading: z.string().min(1),
  faqs: z.array(FAQSchema).min(6).max(10),
  // 12. Book a call (calendar is shared)
  book: z.object({
    heading: z.string().min(1),
    sub: z.string().min(1),
    bullets: z.array(z.string().min(1)).min(3).max(5),
  }),

  sources: z.array(SourceSchema),
  wordCountTarget: z.tuple([z.number().int().positive(), z.number().int().positive()]),
  reviewedPhrases: z.array(z.string()).optional(),
  /** Last content change. When set, the template emits WebPage JSON-LD with
   *  dateModified (location page method, step 8; added 2026-12-25). */
  dateModified: isoDate.optional(),
});
export type ServiceGeoPage = z.infer<typeof ServiceGeoPageSchema>;

/** The visible H1 of a service-format page, as one string. */
export function serviceH1(page: ServiceGeoPage): string {
  return [page.hero.h1Lead, page.hero.h1Gradient, page.hero.h1Tail].map((s) => s.trim()).filter(Boolean).join(" ");
}

/** Every page-specific prose string on a service-format page, in reading
 *  order. Shared template copy (why us, the booking chips) is excluded: it is
 *  identical on every page by design and would only add noise to the
 *  uniqueness check. */
export function serviceProseStrings(page: ServiceGeoPage): string[] {
  const h = page.hero;
  const out: string[] = [h.badge, serviceH1(page), h.intro];
  for (const s of h.stats) out.push(s.value, s.label);
  if (h.footnote) out.push(h.footnote);
  out.push(page.summary);
  out.push(page.trust.heading, page.trust.subheading);
  out.push(page.pains.heading, page.pains.intro);
  for (const p of page.pains.items) out.push(p.name, p.desc, p.cost);
  out.push(page.services.label, page.services.heading, page.services.intro);
  for (const s of page.services.items) {
    out.push(s.title, ...(s.heading ? [s.heading] : []), s.body, ...(s.covers ?? []));
    if (s.cta) out.push(s.cta.label);
  }
  if (page.lifecycle) {
    out.push(page.lifecycle.label, page.lifecycle.heading, page.lifecycle.intro);
    for (const i of page.lifecycle.items) out.push(i.name, i.desc);
  }
  out.push(page.local.label, page.local.heading, page.local.intro);
  for (const l of page.local.items) out.push(l.name, l.desc);
  out.push(page.caseStudies.heading, page.caseStudies.intro);
  for (const c of page.caseStudies.items) out.push(...c.tags, c.description);
  out.push(page.process.heading, page.process.intro);
  for (const s of page.process.steps) out.push(s.title, s.desc);
  out.push(page.compare.heading, page.compare.intro);
  for (const o of page.compare.options) out.push(o.name, o.goodFor, o.watchFor);
  out.push(page.compare.us.name, ...page.compare.us.points);
  if (page.questions) {
    out.push(page.questions.label, page.questions.heading, page.questions.intro);
    for (const q of page.questions.items) out.push(q.q, q.a);
  }
  out.push(page.industries.heading, page.industries.intro);
  for (const i of page.industries.items) out.push(i.name, i.desc);
  if (page.industries.footnote) out.push(page.industries.footnote);
  out.push(page.faqHeading);
  for (const f of page.faqs) out.push(f.question, f.answer);
  out.push(page.book.heading, page.book.sub, ...page.book.bullets);
  return out;
}

/** serviceProseStrings plus alt text, for the banned-copy scan. */
export function serviceScannableStrings(page: ServiceGeoPage): string[] {
  return [...serviceProseStrings(page), page.hero.image.alt];
}

// ---------------------------------------------------------------------------
// Helpers shared by components and scripts
// ---------------------------------------------------------------------------

/** True when a string still carries an unfilled marker. */
export function hasNeedsInput(s: string): boolean {
  return s.includes(NEEDS_INPUT);
}

/** Every human-authored prose string on a page, in reading order. Used for word
 *  counts, shingle checks and forbidden-copy checks. Structural strings
 *  (slugs, paths, urls, ids, dates) are excluded on purpose. */
export function proseStrings(page: GeoProgrammePage): string[] {
  const out: string[] = [page.h1, page.qualifier, page.hook];
  if (page.quickAnswer) out.push(page.quickAnswer);
  if (page.trust) out.push(page.trust.heading, page.trust.subheading);
  if (page.results) out.push(page.results.heading, page.results.intro);
  if (page.segments) {
    out.push(page.segments.heading, page.segments.intro);
    for (const s of page.segments.items) out.push(s.name, s.what, s.breaks);
  }
  if (page.type === "hub" && page.industries) {
    out.push(page.industries.heading, page.industries.intro);
    for (const i of page.industries.items) out.push(i.name, i.whatsDifferent);
  }
  if (page.disciplines) {
    out.push(page.disciplines.label, page.disciplines.heading, page.disciplines.intro);
    for (const d of page.disciplines.items) out.push(d.label, d.heading, ...(d.body ? [d.body] : []), ...(d.cta ? [d.cta.label] : []), ...(d.covers ?? []));
  }
  if (page.servicesList) {
    out.push(page.servicesList.label, page.servicesList.heading, page.servicesList.intro, page.servicesList.ctaLabel);
    for (const s of page.servicesList.items) out.push(s.title, s.body);
  }
  if (page.type === "hub") {
    out.push(page.whatWeDo);
    for (const s of page.serviceMap ?? []) out.push(s.role);
    out.push(page.engagement.heading, page.engagement.intro);
    for (const s of page.engagement.steps) out.push(s.week, s.title, s.what);
    out.push(...page.whatWeDontDo);
  } else {
    if (page.placeLayer) out.push(page.placeLayer);
    out.push(page.gradientLayer, page.whatWeDoAboutIt);
    if (page.engagement) {
      out.push(page.engagement.heading, page.engagement.intro);
      for (const st of page.engagement.steps) out.push(st.week, st.title, st.what);
    }
    if (page.placeLayerHeading) out.push(page.placeLayerHeading);
    if (page.gradientLayerHeading) out.push(page.gradientLayerHeading);
    if (page.searchIntent) out.push(page.searchIntent);
    if (page.howWeWork) {
      out.push(page.howWeWork.heading, page.howWeWork.intro);
      for (const i of page.howWeWork.items) out.push(i.title, i.body);
    }
  }
  const a = page.asset;
  out.push(a.title);
  if (a.intro) out.push(a.intro);
  out.push(a.method.howGathered, ...a.columns);
  for (const r of a.rows) {
    out.push(r.label, ...r.cells);
    if (r.note) out.push(r.note);
  }
  if (a.disclaimer) out.push(a.disclaimer);
  out.push(a.derived);
  if (a.derivedList) out.push(a.derivedList.title, ...a.derivedList.items);
  for (const b of a.supportingBlocks ?? []) out.push(b.heading, b.body);
  if (page.midCta) out.push(page.midCta.text, page.midCta.label);
  if (page.approach) out.push(page.approach.heading, page.approach.body);
  if (page.proofCta) out.push(page.proofCta.text, page.proofCta.label);
  if (page.closingCta) out.push(page.closingCta.text, page.closingCta.label);
  if (page.processCta) out.push(page.processCta.text, page.processCta.label);
  if (page.servicesCta) out.push(page.servicesCta.text, page.servicesCta.label);
  if (page.whatWeDoAboutItHeading) out.push(page.whatWeDoAboutItHeading);
  out.push(page.proofHeading, page.objectionsHeading);
  for (const p of page.proof) out.push(p.vertical, p.whatWasBuilt, p.outcome);
  for (const o of page.objections) out.push(o.objection, o.answer);
  for (const f of page.faqs) out.push(f.question, f.answer);
  out.push(page.conversion.whatYouGet, page.conversion.whatWeWillTellYouNotToDo, page.conversion.responseExpectation);
  // The free audit is visible body copy, so it counts toward length and is
  // scanned for banned words like everything else.
  if (page.conversion.audit) {
    const a = page.conversion.audit;
    out.push(a.transition, a.offer, ...a.parts, a.limit, a.noObligation);
    if (a.turnaround) out.push(a.turnaround);
  }
  return out;
}

/** Every human-authored string that SHIPS, for the banned-copy scan.
 *
 *  This is proseStrings plus the alt text, and the split matters. A word count
 *  should measure what a sighted reader actually reads, so alt text stays out
 *  of proseStrings; but a screen reader speaks alt text and Google reads it, so
 *  it is copy and has to be scanned like copy.
 *
 *  Added 2026-09-16. Alt text was the one authored string no guardrail saw,
 *  which is how "A subscription programme we built for Wild" reached a page
 *  with check-forbidden passing. Putting it through proseStrings instead would
 *  have worked for the scan and then pushed two PUBLISHED pages over their word
 *  ceilings, which is how the two jobs turned out to be different jobs. */
export function scannableStrings(page: GeoProgrammePage): string[] {
  const out = proseStrings(page);
  if (page.heroImage?.alt) out.push(page.heroImage.alt);
  for (const d of page.disciplines?.items ?? []) if (d.imageAlt) out.push(d.imageAlt);
  return out;
}

/** Every string on a page including structural ones (for schema-type and URL
 *  checks). */
export function allStrings(value: unknown, acc: string[] = []): string[] {
  if (typeof value === "string") acc.push(value);
  else if (Array.isArray(value)) for (const v of value) allStrings(v, acc);
  else if (value && typeof value === "object") for (const v of Object.values(value as Record<string, unknown>)) allStrings(v, acc);
  return acc;
}

/** Counts the words a reader actually sees. Unfilled markers contribute nothing,
 *  inline source markers render as a superscript rather than prose, and a link
 *  marker counts only its visible label. Without this normalization the count
 *  drifts upward as sources are cited, which would push a finished page out of
 *  its target range for no editorial reason. */
export function wordCount(strings: string[]): number {
  return strings
    .join(" ")
    .replace(/\[NEEDS INPUT[^\]]*\]/g, " ")
    .replace(/\[src:[a-z0-9-]+\]/gi, " ")
    .replace(/\[link:[^\]|]+\|([^\]]+)\]/g, "$1")
    .replace(/\*\*/g, "")
    .split(/\s+/)
    .filter(Boolean).length;
}
