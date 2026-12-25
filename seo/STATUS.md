# SEO + GEO work — current status & how to resume
*Read this first in any new session or on any machine. Update it at the end of every working session.*
**Last updated:** 26 Dec 2026 · **Owner:** Mateen (GitHub `ecommcodewizard`) · **Operator:** Claude Code

---

## 1. Where we are (26 Dec 2026)
| Item | Status |
|---|---|
| Email city pages (26 Dec) | v5.1 S3 started. Page 1 of 23, `/services/ecommerce-email-marketing-agency/los-angeles` (GEO-EMAIL-01), is in a PR waiting for the owner's merge. Every page follows the 10-step location method and **stops at step 7** for owner answers before any copy. Research docs live in `docs/seo/locations/` (untracked). Max 5 a week (plan section 8) |
| Blog (24 Dec) | Daily publishing from owner drafts: research + optimise + CMS draft, owner adds the featured image, one post a day. Live: SEO checklist (22 Dec), Magento to Shopify migration guide (23 Dec), How to choose a Shopify migration agency (24 Dec). Draft waiting for its image: Shopify Schema Markup (#35). CMS edits go through the live Payload REST API (`/cms-api`), not the local DB |
| Blog internal links (24 Dec) | BLOG-LINK-01 live: 29 new in-body links + 11 fixes on 20 posts (old `/blog/` links that 308'd, 3 links to a 404, a link to the merged CRO post). Sources picked by GSC impressions |
| Geo city pages (24 Dec) | 75 geo pages live (42 v4 + 33 v5: dev Phase 1 + 2a, app Phase 1). First monthly check: 32/33 new pages have impressions (Ohio none); 12 rank under 30 for their own primary, so the S2→S3 gate (email city pages) is already met. Cannibalisation on Milwaukee/Denver/Charlotte fixed with in-body links, GEO-LINK-01 (PR #280, live) |
| Email hub | `/services/ecommerce-email-marketing-agency` live since 15 Dec; 2 of 7 CRO fixes applied (owner's choice) |
| GSC data route | Ahrefs GSC import still stuck at July; `seo-data` branch does not exist (AWAY-01 secret not set), Porter GSC only has 100xelevate. Checks run from owner CSV exports for now |
| Master rulebook | [MASTER-SEO-GEO-PLAN.md](MASTER-SEO-GEO-PLAN.md) — copied from the owner's file |
| Site plan | [ECOMM-WIZARDS-SEO-PLAN.md](ECOMM-WIZARDS-SEO-PLAN.md) v1.2 (PR #231, merged) — **north star: qualified calls held per week** |
| Tracker | [SEO-GEO-Site-Tracker.xlsx](SEO-GEO-Site-Tracker.xlsx) — intake filled, Weekly Bookings tab, Nov KPIs, Change Log |
| PR #224 (plan + tracker) | **Merged** to `main` |
| PRs #225, #227, #231–#238 | **All merged and live** (verified on the live site 1 Dec): booking-path fixes, branded 404 (catch-all route, #236), Plus/CRO blog posts merged into service pages + 301s (#234), 150+ Plus stores (#235), booking `?intent=` button tag in /admin/bookings (#237), admin times in PKT (#238) |
| PRs #240–#248 | **All merged.** #242 profile pack + pitch drafts, #243 migration "150+ stores built", #244 llms.txt lists the guides, #245 day-0 KPIs + AI-features baseline, #246 booking page = one offer (30-min call + free Loom audit, live 10 Dec), #247 Link Intersect, #248 "Book a 30-minute call" on 39 service-page buttons; #248 missed 7 "Book a Free Discovery Call" buttons on the development hub and CRO page (fixed, #249); #250 city pages + homepage CRO card. All verified live 10 Dec in Chrome; Hostinger does not cache these pages (DYNAMIC), so no CDN purge needed |
| Day-0 audit | Done: health **66/100** → [reports/ecommwizards.com-audit/](reports/ecommwizards.com-audit/) (FULL-AUDIT-REPORT, ACTION-PLAN, findings, screenshots, HTML report) |
| Ahrefs baseline | Done: DR 15, 888 ref. domains (~850 spam since May 2026), 0 organic keywords est. → [baseline/ahrefs-2026-11-16.md](baseline/ahrefs-2026-11-16.md) |
| GSC | **Direct access since 1 Dec** (mateen.asghar.14@gmail.com, Full). 168/179 sitemap URLs indexed; 32K impr / 50 clicks / avg. pos. 55 over 3 months; no manual actions. See plan A.5. Ahrefs GSC Insights import stalled since ~8 Jul; owner reconnected Google in Ahrefs (Ownership verification, mateen.ecommwizards@gmail.com) 10 Dec 16:10 PKT — API still returned "no GSC data" right after; recheck scheduled. Ahrefs is the chosen data route for the daily report (not Porter) |
| Disavow | **Uploaded to Google 1 Dec 03:00 PKT: 884 domains** on the new URL-prefix property `https://ecommwizards.com/` (disavow tool rejects domain properties; added by mateen.ecommwizards@gmail.com, auto-verified by DNS). 4 domains still in `disavow/review.txt`. Re-check DR/ref. domains early Jan |
| GTM | Version 7 published 1 Dec: GA4 event tag + trigger for cta_click, contact_click, lead_submit, cal_view (6 data-layer variables) |
| GA4 | Property G-GQPC42CFFW is owned by another Google account; Haseeb to grant Admin to both Mateen accounts. Then: key events, Realtime check, GSC/Ads links |
| Bookings | Website calendar capture works (test bookings 1 Dec). Only **1 real website booking ever** (5 Nov, before tracking) — the website is one of several booking sources (owner, 1 Dec), so the daily report counts **website bookings** separately. Source column shows channel, first landing page, booking page and `Button: <intent>` |
| Hosting | Live site is served by **Hostinger** (`server: hcdn`), which builds ~5 min after a merge. Vercel also builds every merge (deployments by vercel[bot]) but does not serve the domain |
| Cal.com plan | Free (no webhooks) — bookings are captured from the browser event |

## 2. Owner decisions so far
- Gymshark ("Ben Francis, Founder, Gymshark") **is a real client** → testimonials stay.
- Urgency countdown on `/services/shopify-store-audit` **stays** (owner's choice).
- Shopify Plus partner badge **valid until 2030** → make wording consistent; fix the CMS article `/insights/shopify-plus-development-agency` that says it was retired (content is in Payload DB, not code).
- No links were ever bought → spam links get disavowed.
- Markets: US, UK, Canada, Australia. Bookings today: 3–10/week.
- Risky tactics (Master Plan §2): **none approved**.
- **2 Dec 2026:** no public Shopify Partner Directory listing; partner account unknown (ask Haseeb). App partnerships: **Klaviyo, Recharge, Rebuy** (none of their directories list us yet). Toronto office is real and staffed; team also in the US (founder), Ukraine and Malaysia. Homepage hidden testimonials: **keep**. "Award-Winning": real award (name pending). Directory profiles on Clutch/DesignRush/GoodFirms/Sortlist: yes, later.
- **10 Dec 2026:** also app partners with **Nosto, Okendo, Gorgias**. Recharge listing: not now (all directory listings and listicle pitches parked). Banned booking-button wording: change it (done, #248). Daily report data: via **Ahrefs** GSC Insights.

## 3. Waiting on the owner
00. **New 26 Dec:** (a) merge the GEO-EMAIL-01 PR, then purge the CDN; (b) whether to add `WebPage` to `ALLOWED_SCHEMA_TYPES` (for a dateModified freshness signal; the template supports it, but no page sets it); (c) optional contrast fixes: the pale grey process step numbers (#E0E0E0), and the same small green text on the hand-built hubs and older geo blocks.
0. **New 24 Dec:** (a) featured image for Schema Markup (#35), then publish; (b) Request Indexing for `/services/shopify-development-agency/ohio` (0 impressions in 3 months); (c) start the email city pages now or in January (gate met); (d) remove partner claims from 4 old blog posts? (Plus consultants says the badge was "retired in December 2024", which conflicts with section 2; also BigCommerce migration, Theme vs Headless, ERP guide); (e) Everlast/BARK claims on the headless hub (blocks the headless test pages); (f) fix the GSC data feed (AWAY-01 secret, or reconnect Ahrefs, or add ecommwizards.com to Porter) so monthly checks don't need manual exports; (g) CDN purge + Request Indexing for each new blog post.
1. ~~Ahrefs export, PR #232/#233 merges, disavow upload~~ all done 1 Dec.
2. ★ Search Console → Pages → filter "Sitemap: sitemap.xml" → export the **not-indexed** list (why only 120 pages are indexed).
3a. Optional: delete the old red "Deploy to production" runs (Sep 5–17) in GitHub Actions; the workflow file no longer exists, so they are harmless.
3. ★ Real **Cal.com** booking link (one place now: `CAL_LINK` in `lib/cal.ts`).
3b. ★ Exact **Shopify partner tier** name (site currently mixes "Plus Partner", "Plus Certified", "Platinum Partner") — needed before making the wording consistent.
3c. PR #227 merged — after deploy: purge Hostinger CDN, add GTM tags for the new events, one test booking, resubmit sitemap in GSC (steps in the PR).
4. ★ Real **phone + email** for the site (WhatsApp optional).
5. ★ Google Business Profile office: real & staffed? Address (Toronto?).
6. Access: GSC ✓, GTM ✓ (published v7), **GA4 pending Haseeb**, Bing WMT. CMS admin for the article fix and the blog merges.
8. ~~Approve blog merges~~ approved and live (#234). In Payload, set `shopify-plus-development-agency` and `shopify-cro-agency` posts to draft; GSC → Request indexing on both service pages.
9. ~~Test booking~~ done; capture works. ★ Cancel the 2 test bookings (Cal.com) and delete them in /admin/bookings. ★ Check the Google Ads "Book a Call" conversion registered (3–6 h delay). Optional: one booking via a migration "Try it Free" button to see `Button: migration-test-drive`.
10. Remove the unverified `https://ecommwizards.com/` property added by mistake under mateen.asghar.14@gmail.com (GSC → Settings → Remove property).
7. Team bios, founder name, review profile links (Clutch, Google, Trustpilot), competitors per market (or "you propose").

## 4. Next steps for Claude (in order)
00. **Set 24 Dec:** publish Schema Markup when its image lands, then add its 3 planned links (BigCommerce migration "structured data", Shopify SEO agency post "FAQ schema", SEO checklist "Product schema"). ~20 Jan–3 Feb: GSC check Magento guide vs `/services/migration/magento-to-shopify` (baseline 0 clicks, 635 impr, p70.5) and the migration agency guide vs `/services/migration` ("shopify migration agency" 1,259 impr, p65). ~21 Jan: recheck GEO-LINK-01 searches (Milwaukee, Denver, Charlotte; before numbers in Change Log) and BLOG-LINK-01 (`/insights/` export). Email city pages (v5.1, 23 Phase 1, max 5 a week): LA built (GEO-EMAIL-01). Next is Chicago: steps 0–6 (about 600–800 Ahrefs units; keep a summary of the AI answers, not the raw text), then stop at step 7 for owner answers. After LA is deployed: live check, then Request Indexing. Recheck LA ~23 Jan (Change Log row 34). Late Feb: day-90 review of the v5 city pages.
0. **Earned links (started 2 Dec):** prospects in tracker tab *Link Prospects*; profile pack `seo/profiles/directory-profile-pack.md`; pitch drafts `seo/outreach/listicle-pitches.md`. Blocked on the partner-tier contradiction (site says "Shopify Platinum Partner" with no directory listing). After 10 Dec (Ahrefs API units reset): Link Intersect vs Swanky, Craftberry, Velstar, Domaine, Avex.
1. ~~Code PR 1~~ → **PR #227 merged** 17 Nov. Verify live: sitemap has /insights, home schema logo is ImageObject, test booking shows a Source. Partner wording postponed until the tier is confirmed.
1b. ~~Booking-path UX~~ → **PR #233**. Still open from that list: real `/reviews` content, contact details, Organization contactPoint + fuller sameAs (all need owner inputs). Sitemap lastmod skipped on purpose (see `app/sitemap.ts`).
2. ~~Disavow rebuild~~ → PR #232. Decide the 4 domains in `disavow/review.txt`.
2b. ~~Blog merges~~ live (#234). Compare service-page positions for "shopify plus agency" (was 77.6) and "shopify cro agency" (was 69.3) in GSC after 4–6 weeks (Change Log row). Next cannibalisation pairs: plan P1 map (development-agency vs store-development vs 2-0, store-audit vs free audit, cro vs a-b-testing).
2c. Re-check the Ahrefs GSC import (reconnected 10 Dec); when data flows, set up the daily manager report (gsc-* tools cost 0 API units), website bookings first.
3. When item 3.2 arrives: diagnose the not-indexed real pages.
3b. ~~Booking page wording~~ done (#246, #248). City template and homepage card done (#250). Left (blog sidebar/CTA "Book a free call", shared CTASection "Book a Call", "strategy session" x4, "Discovery call" x2): **PR #256, waiting on the owner's yes** (board COPY-02).
3d. **10 Dec GSC (28 days to ~8 Dec): 29 clicks, 45.7K impressions, avg pos 45.5.** Google had not recrawled the two 301'd blog URLs since 18 Nov (old Plus post: 3,455 impr at p27 last 7 days; Plus service page p71.7) → indexing requested on both 10 Dec. Re-check ~17 Dec. Next cannibalisation candidate: `/insights/best-seo-agency-for-ecommerce` (1,762 impr/7d, p32.8) vs `/services/ecommerce-seo-agency` ("ecommerce seo agency" 1,486 impr/28d at p52.6) — merge needs owner approval. Near page 1: "shopify agency" 351 impr p18.3, "shopify plus consultants" 353 p21.3.
3c. ~5–12 Jan: GSC check of the Plus/CRO merge (Change Log) and first 4-week read of the booking-page change.
4. Then follow the site plan roadmap (section K) and the audit [ACTION-PLAN.md](reports/ecommwizards.com-audit/ACTION-PLAN.md); weekly rhythm in plan section J.

---

## 5. Resume on a new machine (one-time setup)
1. **Clone:** `git clone https://github.com/ecommcodewizard/Ecomm_Wizards.git` (sign in as **ecommcodewizard**; another saved login `fivefoldgrowth-source` gets 403 on this repo — if pushes fail, run `git config --local credential.https://github.com.username ecommcodewizard`).
2. **Node deps:** `npm ci` (uses the lockfile; Node 24.22+ recommended for Payload). Copy `.env` values from Hostinger/owner (see `.env.example`) only if you need the CMS/database locally; `npm run build` works without them.
3. **Claude Code:** VS Code extension or CLI. Open the repo folder; `CLAUDE.md` loads automatically and points here.
4. **GitHub CLI:** `winget install GitHub.cli` → `gh auth login --hostname github.com --git-protocol https --web` → choose ecommcodewizard.
5. **claude-seo skills** (the `/seo …` commands): install Python 3.11–3.14 (tick "Add to PATH"), then
   `git clone https://github.com/AgriciDaniel/claude-seo.git` and run
   `powershell -ExecutionPolicy Bypass -File claude-seo\install.ps1` (Windows) or `bash claude-seo/install.sh` (Mac/Linux). Reload the editor.
6. **Ahrefs connector:** enabled in claude.ai connector settings (same Anthropic account). Plan: Lite, 200,000 API units/month, resets on the 10th — check units before big pulls.
7. Optional for real Core Web Vitals: a free Google PageSpeed Insights API key (claude-seo `google_auth.py`).

## 6. Start prompt for a new session
> "Read seo/STATUS.md and continue the SEO work for ecommwizards.com from section 4."

## 7. Session log
| Date | What happened |
|---|---|
| 2026-11-16 | Plan + tracker created (PR #224 merged). claude-seo installed. Day-0 audit + Ahrefs baseline + disavow tooling (PR #225 open). Owner answered audit questions. |
| 2026-12-01 | GSC access granted; Search Console check (plan A.5): indexed but ranking too low, blog posts cannibalising Shopify Plus and CRO service pages. Plan v1.2 PR #231. Claude GitHub app installed on ecommcodewizard. |
| 2026-12-01 (2) | GTM v7 published (site events → GA4). Full Ahrefs export → disavow rebuilt to 884 domains (PR #232). Booking-path fixes PR #233. Blog/service cannibalisation confirmed in GSC; merge awaits owner approval. GA4 access pending Haseeb. |
| 2026-12-01 (3) | Merged & verified live: #234 blog→service merges + 301s, #235 150+, #236 404 fix (catch-all; #233's not-found.tsx alone didn't render with two root layouts), #237 booking button tag, #238 admin PKT. Disavow uploaded (884 domains) via new URL-prefix property. Test bookings confirm capture; website is one of several booking sources. Lesson: owner merges fast — never push follow-up commits to an open PR after saying it's ready; open a new PR. |
| 2026-12-02 | Quick-wins pass: titles already right, pages sit at 50–78 → authority problem; internal links PR #240 (merged). Payload: Plus/CRO posts set to Draft, theme post links to theme service. Earned links started: SERPs dominated by agency listicles; no profiles on Shopify Partner Directory, Clutch, DesignRush, GoodFirms, Klaviyo/Recharge/Rebuy directories. Profile pack + pitch drafts. Flag: "Shopify Platinum Partner" claim vs no directory listing. |
| 2026-12-10 | Ahrefs units reset → Link Intersect vs 5 agencies: 55 gap domains (PR #247); app directories are the biggest group (Recharge 5/5). Owner: Nosto/Okendo/Gorgias partners; listings parked. Booking page one-offer rewrite (#246) and 39 button labels (#248) merged; booking page verified live. Old red GitHub Actions runs explained (deleted workflow). Owner reconnected Google in Ahrefs; GSC data not flowing yet. |
| 2026-12-10 (manager) | First manager run (19:00 PKT). Owner merged #254 (ecommerce SEO post → service page, 301) and #255 (manager setup); live check passed for both, incl. CTR-01 title on /insights/shopify-plus-consultants and the 301. No Search Console data yet (AWAY-01 secret pending; Ahrefs GSC import still "no GSC data"). Opened #256 (booking copy pass 2, needs yes). |
| 2026-12-22 → 24 | Blog: SEO checklist, Magento guide and migration agency guide researched, optimised and published via the CMS API; Schema Markup drafted. Email hub fixes 4+5 and NY dev keyword live. First monthly city-page check from a GSC export: gate for email city pages met; Milwaukee/Denver/Charlotte cannibalisation fixed with in-body links (GEO-LINK-01, PR #280, live). Blog interlinking BLOG-LINK-01 live (29 links + 11 fixes). Change Log rows 32–33. |
| 2026-12-25 → 26 | Email city pages started (v5.1 S3). The owner set the mandatory 10-step location method (stop at step 7). LA research: Ahrefs keywords and search results, 7 competitor pages, ChatGPT/Perplexity answers from a US VPN (summary only). The owner answered the step-7 questions. Built LA (GEO-EMAIL-01): hero from our own emails; shared template gets per-card industry labels, the industry chip hidden on mobile, and darker small green text for contrast. Manual drift compare: no SEO changes on 3 existing template pages. Change Log row 34; fixed the mangled path in row 32. |
| 2026-11-17 | PR #227 opened: booking/lead attribution + tracking, sitemap blog + lastmod, blog schema fixes. Tested: typecheck, build, geo:check 5/5, local smoke test, headless-browser check of first touch + cta_click. `npm ci` run locally (node_modules now installed). |

## 8. Scheduled manager (set up 10 Dec 2026)
Runs while the owner is away, asleep or busy. Owner decisions 10 Dec: small changes may go live without waiting (CLAUDE.md exception, Approvals SA-01), direct Search Console data via a service account, a Google Sheet board for yes/no answers, daily summary at 20:53 PKT.

| Piece | Where |
|---|---|
| Manager runs | Scheduled task "Ecomm Wizards SEO manager": 13:53 PKT (work) and 20:53 PKT (work + daily summary push) |
| Watchdog | Scheduled task "Ecomm Wizards SEO watchdog", 09:53 PKT: restarts the manager once if it skipped a day; alerts only on problems |
| Board | Google Sheet "Ecomm Wizards SEO Manager board" (`1n6p6UO9HcOaULMpNeo8eWDSXP6LJkIR-r4cRwac36Uw`): tabs Manager (owner types yes/no in column M), Plan, Approvals, Manager Log |
| Search Console data | `.github/workflows/gsc-daily.yml` (06:23 PKT) runs `scripts/seo/gsc-daily.mjs` and commits `gsc/latest.json`, `gsc/inspect.json`, `gsc/history.csv` to the **`seo-data` branch** (never main, so no deploy). Needs repo secret `GSC_SERVICE_ACCOUNT_JSON` (owner setup, board row AWAY-01) |
| Blog CTR fixes | `lib/blog/meta-overrides.ts` (beats the Payload SEO tab), because the manager can't sign in to /cms |
| Change record | Tracker Change Log (repo xlsx) + one PR per change |

What it can't do alone: earned links (parked by owner), new pages/merges/redirects (owner yes on the board), anything in Chrome (Search Console "Request indexing", CMS edits), bookings counts until GA4 access lands.
