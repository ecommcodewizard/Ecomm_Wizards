import type { Metadata } from "next";
import Link from "next/link";

// Shown for any URL that doesn't exist (Next.js answers it with a 404 status).
// Before this file the visitor got Next's bare default page with no way back
// into the site; this one keeps them one click from a service or a booking.

export const metadata: Metadata = {
  title: { absolute: "Page not found | Ecomm Wizards" },
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/services/shopify-development-agency", label: "Shopify development" },
  { href: "/services/shopify-plus-development", label: "Shopify Plus development" },
  { href: "/services/migration", label: "Migration to Shopify" },
  { href: "/services/shopify-cro-agency", label: "Conversion rate optimization" },
  { href: "/case-studies", label: "Case studies" },
  { href: "/insights", label: "Insights" },
];

export default function NotFound() {
  return (
    <section
      aria-label="Page not found"
      style={{ background: "#FBF7ED", padding: "96px 20px 112px", fontFamily: "'Poppins', sans-serif" }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 14, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#334155", margin: 0 }}>
          404
        </p>
        <h1 style={{ fontSize: 36, lineHeight: 1.2, color: "#000000", margin: "12px 0 16px" }}>
          This page doesn&rsquo;t exist
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: "#334155", margin: "0 0 32px" }}>
          The link may be old or mistyped. Here is where most visitors were heading.
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 40px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 12,
          }}
        >
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                style={{
                  display: "block",
                  padding: "14px 18px",
                  minHeight: 48,
                  borderRadius: 12,
                  background: "#FFFFFF",
                  border: "1px solid rgba(0,0,0,0.08)",
                  color: "#000000",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/book-shopify-consultation"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 48,
            padding: "14px 28px",
            borderRadius: 999,
            background: "#000000",
            color: "#FFFFFF",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Book a 30-minute call
        </Link>
      </div>
    </section>
  );
}
