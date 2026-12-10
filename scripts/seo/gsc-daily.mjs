/**
 * Daily Search Console snapshot for the SEO manager -> ./gsc-out/*.json
 *
 *   GSC_SERVICE_ACCOUNT_JSON='{"client_email":...,"private_key":...}' \
 *   node scripts/seo/gsc-daily.mjs
 *
 * No dependencies: signs the service-account JWT with node:crypto and calls the
 * Search Console API directly, so the workflow skips `npm ci` (Payload is heavy).
 * The workflow commits the output to the `seo-data` branch, never to main, so a
 * data refresh never triggers a Hostinger deploy.
 *
 * Writes:
 *   latest.json   28-day and previous-28-day totals, per-page rows (both
 *                 windows), query x page rows, 90-day daily totals,
 *                 striking-distance list (positions 4-20) and CTR gaps.
 *   inspect.json  URL Inspection for the money pages and recently redirected
 *                 URLs: verdict, coverage, last crawl, Google canonical.
 *   history.csv   one row per day of headline numbers (appended).
 *
 * Exits 0 on every failure (with a ::warning::) so a Search Console hiccup
 * never turns the workflow red; the manager notices a stale generatedAt.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SITE = process.env.GSC_SITE_URL || "sc-domain:ecommwizards.com";
const OUT = path.resolve(process.env.GSC_OUT_DIR || "gsc-out");
const ORIGIN = "https://ecommwizards.com";

// Pages the manager must always see crawl status for: booking path, money
// pages, and URLs 301'd recently (Google has to recrawl them to move signals).
const INSPECT = [
  "/",
  "/book-shopify-consultation",
  "/free-shopify-store-audit",
  "/services/shopify-development-agency",
  "/services/shopify-plus-development",
  "/services/shopify-cro-agency",
  "/services/ecommerce-seo-agency",
  "/services/shopify-seo-agency",
  "/services/migration",
  "/services/shopify-store-development",
  "/services/headless-shopify-agency",
  "/services/ecommerce-agency",
  "/insights/shopify-plus-development-agency",
  "/insights/shopify-cro-agency",
  "/insights/best-seo-agency-for-ecommerce",
];

function warn(msg) {
  console.log(`::warning::${msg}`);
}

function b64url(buf) {
  return Buffer.from(buf).toString("base64").replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function accessToken() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error("GSC_SERVICE_ACCOUNT_JSON is not set");
  const sa = JSON.parse(raw);
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/webmasters.readonly",
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const sig = crypto.createSign("RSA-SHA256").update(`${header}.${claim}`).sign(sa.private_key);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${b64url(sig)}`,
    }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`token: ${res.status} ${JSON.stringify(body).slice(0, 200)}`);
  return body.access_token;
}

function day(offset) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

async function query(token, body) {
  const rows = [];
  for (let startRow = 0; ; startRow += 25000) {
    const res = await fetch(
      `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITE)}/searchAnalytics/query`,
      {
        method: "POST",
        headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
        body: JSON.stringify({ ...body, rowLimit: 25000, startRow, dataState: "final" }),
      },
    );
    const json = await res.json();
    if (!res.ok) throw new Error(`searchAnalytics: ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
    const got = json.rows ?? [];
    rows.push(...got);
    if (got.length < 25000) break;
  }
  return rows;
}

const r1 = (n) => Math.round(n * 10) / 10;
const r4 = (n) => Math.round(n * 10000) / 10000;
const rel = (u) => u.replace(ORIGIN, "") || "/";

function totals(rows) {
  const clicks = rows.reduce((s, r) => s + r.clicks, 0);
  const impressions = rows.reduce((s, r) => s + r.impressions, 0);
  const pos = impressions ? rows.reduce((s, r) => s + r.position * r.impressions, 0) / impressions : 0;
  return { clicks, impressions, ctr: impressions ? r4(clicks / impressions) : 0, position: r1(pos) };
}

// Rough average CTR by position for organic results; used only to flag pages
// whose CTR is far below what their position normally earns.
function expectedCtr(pos) {
  if (pos <= 1.5) return 0.28;
  if (pos <= 2.5) return 0.15;
  if (pos <= 3.5) return 0.1;
  if (pos <= 5.5) return 0.06;
  if (pos <= 7.5) return 0.035;
  if (pos <= 10.5) return 0.02;
  if (pos <= 15.5) return 0.01;
  if (pos <= 20.5) return 0.006;
  return 0.002;
}

async function inspect(token, url) {
  const res = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ inspectionUrl: url, siteUrl: SITE }),
  });
  const json = await res.json();
  if (!res.ok) return { url, error: `${res.status} ${JSON.stringify(json).slice(0, 150)}` };
  const s = json.inspectionResult?.indexStatusResult ?? {};
  return {
    url: rel(url),
    verdict: s.verdict,
    coverage: s.coverageState,
    lastCrawl: s.lastCrawlTime ?? null,
    pageFetch: s.pageFetchState,
    googleCanonical: s.googleCanonical ? rel(s.googleCanonical) : null,
    userCanonical: s.userCanonical ? rel(s.userCanonical) : null,
  };
}

async function main() {
  let token;
  try {
    token = await accessToken();
  } catch (e) {
    warn(`Search Console auth failed: ${String(e).slice(0, 300)}`);
    return;
  }

  // Search Console data settles ~2-3 days late; end the window 3 days back.
  const cur = { startDate: day(-30), endDate: day(-3) };
  const prev = { startDate: day(-58), endDate: day(-31) };
  const series = { startDate: day(-92), endDate: day(-3) };

  let pagesCur, pagesPrev, queryPage, daily;
  try {
    [pagesCur, pagesPrev, queryPage, daily] = await Promise.all([
      query(token, { ...cur, dimensions: ["page"] }),
      query(token, { ...prev, dimensions: ["page"] }),
      query(token, { ...cur, dimensions: ["query", "page"] }),
      query(token, { ...series, dimensions: ["date"] }),
    ]);
  } catch (e) {
    warn(`Search Console query failed: ${String(e).slice(0, 300)}`);
    return;
  }

  const prevByPage = new Map(pagesPrev.map((r) => [r.keys[0], r]));
  const pages = pagesCur
    .map((r) => {
      const p = prevByPage.get(r.keys[0]);
      return {
        page: rel(r.keys[0]),
        clicks: r.clicks,
        impressions: r.impressions,
        ctr: r4(r.ctr),
        position: r1(r.position),
        prev: p ? { clicks: p.clicks, impressions: p.impressions, ctr: r4(p.ctr), position: r1(p.position) } : null,
      };
    })
    .sort((a, b) => b.impressions - a.impressions);

  const queries = queryPage
    .filter((r) => r.impressions >= 3)
    .map((r) => ({
      query: r.keys[0],
      page: rel(r.keys[1]),
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r4(r.ctr),
      position: r1(r.position),
    }))
    .sort((a, b) => b.impressions - a.impressions);

  // Queries where two or more of our URLs both show: cannibalisation candidates.
  const byQuery = new Map();
  for (const q of queries) {
    if (!byQuery.has(q.query)) byQuery.set(q.query, []);
    byQuery.get(q.query).push(q);
  }
  const cannibal = [...byQuery.entries()]
    .filter(([, rows]) => rows.length > 1 && rows.reduce((s, r) => s + r.impressions, 0) >= 30)
    .map(([query, rows]) => ({ query, pages: rows.map(({ page, impressions, position }) => ({ page, impressions, position })) }))
    .sort((a, b) => b.pages.reduce((s, r) => s + r.impressions, 0) - a.pages.reduce((s, r) => s + r.impressions, 0))
    .slice(0, 50);

  const striking = queries.filter((q) => q.position >= 4 && q.position <= 20 && q.impressions >= 10).slice(0, 100);

  const ctrGaps = pages
    .filter((p) => p.impressions >= 50 && p.position <= 20)
    .map((p) => ({ ...p, expectedCtr: expectedCtr(p.position), missedClicks: Math.round(p.impressions * expectedCtr(p.position) - p.clicks) }))
    .filter((p) => p.missedClicks >= 1)
    .sort((a, b) => b.missedClicks - a.missedClicks)
    .slice(0, 30);

  const latest = {
    generatedAt: new Date().toISOString(),
    site: SITE,
    window: cur,
    previousWindow: prev,
    totals: totals(pagesCur),
    previousTotals: totals(pagesPrev),
    daily: daily.map((r) => ({ date: r.keys[0], clicks: r.clicks, impressions: r.impressions, ctr: r4(r.ctr), position: r1(r.position) })),
    ctrGaps,
    striking,
    cannibal,
    pages,
    queries: queries.slice(0, 3000),
  };

  const inspections = [];
  for (const p of INSPECT) inspections.push(await inspect(token, ORIGIN + p));

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, "latest.json"), JSON.stringify(latest, null, 1) + "\n");
  fs.writeFileSync(
    path.join(OUT, "inspect.json"),
    JSON.stringify({ generatedAt: latest.generatedAt, results: inspections }, null, 1) + "\n",
  );

  const hist = path.join(OUT, "history.csv");
  const t = latest.totals;
  const line = [day(0), cur.startDate, cur.endDate, t.clicks, t.impressions, t.ctr, t.position, pages.length].join(",");
  if (!fs.existsSync(hist)) fs.writeFileSync(hist, "run_date,window_start,window_end,clicks_28d,impressions_28d,ctr_28d,position_28d,pages_with_impressions\n");
  const existing = fs.readFileSync(hist, "utf8");
  if (!existing.includes(`\n${day(0)},`)) fs.appendFileSync(hist, line + "\n");

  console.log(
    `28d ${cur.startDate}..${cur.endDate}: ${t.clicks} clicks, ${t.impressions} impressions, CTR ${(t.ctr * 100).toFixed(2)}%, pos ${t.position}; ` +
      `${pages.length} pages, ${striking.length} striking-distance queries, ${cannibal.length} shared queries, ${inspections.filter((i) => i.error).length} inspection errors`,
  );
}

await main();
