import type { Metadata } from "next";
import ServicePageTemplate from "@/components/sections/geo/ServicePageTemplate";
import { EMAIL_LOS_ANGELES as page } from "@/lib/geo/pages/ecommerce-email-marketing-agency-los-angeles";
import { canonicalUrl } from "@/lib/geo/registry";
import { og } from "@/lib/og";

// Geo v5.1 S3 email city page 1. Content lives in
// lib/geo/pages/ecommerce-email-marketing-agency-los-angeles.ts.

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

export default function Page() {
  return <ServicePageTemplate page={page} />;
}
