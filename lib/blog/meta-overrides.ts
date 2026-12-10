// Search-result title and description overrides for blog posts, keyed by slug.
//
// Posts live in Payload, which the scheduled SEO manager can't sign in to. This
// map lets a title/description change (a CTR fix) ship as a reviewable,
// revertable commit instead. An entry here wins over the post's SEO tab in
// /insights/[slug] generateMetadata; leave a field out to keep the CMS value.
//
// Each entry: why it changed and the numbers before, so the 4-week review can
// compare (Change Log in seo/SEO-GEO-Site-Tracker.xlsx).
export type MetaOverride = { title?: string; description?: string; reason: string };

export const META_OVERRIDES: Record<string, MetaOverride> = {
  "shopify-plus-consultants": {
    // 57 characters. Was "Shopify Plus Consultants: What They Do and How to Hire".
    title: "Shopify Plus Consultants: Costs, 4 Types, How to Hire One",
    reason:
      "10 Dec 2026, owner approved. GSC 28d: p9.1-13.4 for 'shopify plus consultants' (226 impr) and 'shopify plus marketing consultant' (89 impr), 0 clicks. SERP is hire-intent, so the title leads with cost and hiring.",
  },
};
