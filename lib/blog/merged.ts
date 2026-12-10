// Blog posts folded into a service page and 301-redirected there (1 Dec 2026,
// owner-approved). Google ranked these posts above their own service pages for
// the money queries ("shopify plus agency", "shopify cro agency"), so the two
// pages split the signals and neither reached page 1. Their useful parts now
// live on the service page; see the "How to judge ..." section there.
//
// next.config.ts turns this map into permanent redirects, and listPosts() skips
// these slugs so the /insights listing, related posts and sitemap never link to
// a redirect, even while the post is still published in Payload.
export const MERGED_POSTS: Record<string, string> = {
  "shopify-plus-development-agency": "/services/shopify-plus-development",
  "shopify-cro-agency": "/services/shopify-cro-agency",
  // 10 Dec 2026, owner-approved: the post held all of "ecommerce seo agency"
  // (1,465 impressions in 28 days, p52.7) while the service page had 40.
  "best-seo-agency-for-ecommerce": "/services/ecommerce-seo-agency",
};
