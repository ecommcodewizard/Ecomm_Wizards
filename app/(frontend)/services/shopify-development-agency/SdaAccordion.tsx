"use client";
import { useState } from "react";
import Link from "next/link";

// href is optional: the development hub links each service to its own page; the
// geo ServicePageTemplate passes items without href and renders exactly as before.
// Closed panels stay in the DOM, so the links are crawlable either way.
type AccItem = { title: string; body: string; href?: string; linkLabel?: string };

export default function SdaAccordion({ items }: { items: AccItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="std-acc">
      {items.map((s, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={s.title}
            className="std-acc-item"
            style={{ borderTop: i === 0 ? "1px solid rgba(17,17,17,.14)" : undefined }}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : i)}
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "20px 0",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <span style={{ flex: 1, fontFamily: "'Poppins', sans-serif", fontSize: 18, fontWeight: 600, color: "#000000", lineHeight: 1.4 }}>
                {s.title}
              </span>
              <span
                className={`std-acc-icon${isOpen ? " std-acc-icon--open" : ""}`}
                style={{ flexShrink: 0, color: "#000000", transition: "transform .3s ease", display: "block" }}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                  <path d="M4 6L9 12L14 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>

            <div
              style={{
                display: "grid",
                gridTemplateRows: isOpen ? "1fr" : "0fr",
                opacity: isOpen ? 1 : 0,
                transition: "grid-template-rows 0.28s ease, opacity 0.22s ease",
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <p style={{ margin: "0 0 20px", fontFamily: "'Poppins', sans-serif", fontSize: 16, color: "#334155", lineHeight: "28px" }}>
                  {s.body}
                </p>
                {s.href ? (
                  <p style={{ margin: "-8px 0 20px", fontFamily: "'Poppins', sans-serif", fontSize: 15, fontWeight: 600 }}>
                    <Link href={s.href} style={{ color: "#1f7a2e", textDecoration: "underline", textUnderlineOffset: 3 }}>
                      {s.linkLabel ?? s.title}
                    </Link>
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
