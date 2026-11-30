import { notFound } from "next/navigation";

// This app has two root layouts, (frontend) and (payload), and no app/layout.tsx.
// With that setup Next doesn't use app/(frontend)/not-found.tsx for URLs that
// match no route; it falls back to its bare default 404. This catch-all sits
// below every real route, so it only receives unmatched URLs, and notFound()
// renders our not-found.tsx inside the frontend layout (header, footer, GTM)
// with a 404 status.
export default function CatchAllNotFound() {
  notFound();
}
