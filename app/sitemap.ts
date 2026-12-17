import type { MetadataRoute } from "next";
import { CASE_STUDIES } from "@/lib/case-studies";
import { APP_CASE_STUDIES } from "@/lib/shopify-app-studies";
import { KLAVIYO_CASE_STUDIES } from "@/lib/klaviyo-studies";
import { CREATIVE_CASE_STUDIES } from "@/lib/creative-studies";
import { geoRoutes } from "@/lib/geo/registry";
import { listPosts } from "@/lib/blog/cms";

const SITE_URL = "https://ecommwizards.com";

// Regenerated hourly so a newly published /insights article reaches the sitemap
// without a redeploy (posts live in Payload, not in the build).
export const revalidate = 3600;

// URL-only sitemap. lastmod/priority/changefreq are intentionally omitted:
// Google ignores priority and changefreq, and an accurate lastmod can't be
// produced reliably on the production build, so a clean list of canonical URLs
// is the honest choice.
//
// Canonical routes only. Redirect sources from next.config.ts are intentionally
// excluded (they 308 to /services/*): /shopify-development-agency,
// /shopify-conversion-rate-optimization-cro-agency, /headless-shopify-agency,
// /shopify-seo-agency, /shopify-maintenance-and-support,
// /shopify-analytics-and-tracking-setup, /shopify-app-setup-and-app-optimization,
// /services/shopify-integrations.
const ROUTES: string[] = [
  "/",

  // Core
  "/about-shopify-agency",
  "/contact-shopify-agency",
  "/services",
  "/case-studies",
  "/reviews",
  "/faqs",
  "/partners",
  "/partner-program",

  // Lead gen
  "/book-shopify-consultation",
  "/free-shopify-store-audit",
  "/services/klaviyo-audit",

  // Service pages (/services/*)
  "/services/shopify-development-agency",
  "/services/shopify-cro-agency",
  "/services/headless-shopify-agency",
  "/services/ecommerce-email-marketing-agency",
  "/services/klaviyo-agency",
  "/services/shopify-seo-agency",
  "/services/shopify-agentic-commerce",
  "/services/creative-strategy",
  "/services/shopify-cart-gamification",
  "/services/shopify-plus-development",
  "/services/shopify-theme-development",
  "/services/shopify-2-0-development",
  "/services/shopify-landing-page-design",
  "/services/shopify-app-setup-and-app-optimization",
  "/services/shopify-analytics-and-tracking-setup",
  "/services/shopify-maintenance-and-support",
  "/services/shopify-integration-services",

  // Standalone service / topic pages
  "/services/shopify-store-development",
  "/services/shopify-app-development",
  "/services/shopify-b2b-store-setup",
  "/services/shopify-pos-setup",
  "/services/shopify-store-audit",
  "/services/shopify-speed-optimization",
  "/services/shopify-ux-and-ui-design",
  "/services/erp-connections-to-shopify",
  "/services/a-b-testing",

  // Migration / platform-to-Shopify (nested under /services/migration)
  "/services/migration",
  "/services/figma-to-shopify-conversion",
  "/services/migration/amazon-to-shopify",
  "/services/migration/woocommerce-to-shopify",
  "/services/migration/magento-to-shopify",
  "/services/migration/bigcommerce-to-shopify",
  "/services/migration/prestashop-to-shopify",
  "/services/migration/salesforce-to-shopify",
  "/services/migration/liquid-to-shopify-hydrogen",

  // Campaign
  "/q4-breakthrough-journey",

  // Other
  "/bulk-hours",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  const caseStudySlugs = [
    ...CASE_STUDIES.map((c) => c.slug),
    ...APP_CASE_STUDIES.map((c) => c.slug),
    ...KLAVIYO_CASE_STUDIES.map((c) => c.slug),
    ...CREATIVE_CASE_STUDIES.map((c) => c.slug),
  ];

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudySlugs.map((slug) => ({
    url: `${SITE_URL}/case-studies/${slug}`,
  }));

  // Geo programme hubs + geo pages (lib/geo/registry.ts). Derived from the same
  // registry that gates rendering, so only pages with status "published" are
  // listed; drafts never reach the sitemap.
  const geoEntries: MetadataRoute.Sitemap = geoRoutes().map((path) => ({
    url: `${SITE_URL}${path}`,
  }));

  // Blog (/insights): published Payload posts only. Unlike the static routes,
  // these carry a real lastmod: the CMS records when each article was published
  // and last edited. listPosts() returns [] if the database is unreachable, and
  // /insights itself is noindex when empty, so it is listed only with posts.
  const posts = await listPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.length
    ? [
        { url: `${SITE_URL}/insights`, lastModified: posts.map((p) => p.updated ?? p.date).sort().at(-1) },
        ...posts.map((p) => ({
          url: `${SITE_URL}/insights/${p.slug}`,
          lastModified: p.updated ?? p.date,
        })),
      ]
    : [];

  return [...staticEntries, ...caseStudyEntries, ...geoEntries, ...blogEntries];
}
