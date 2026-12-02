# audits/

Autonomous, token-free audit-and-fix output for lazytools.io. Generated daily by
GitHub Actions (`.github/workflows/audit.yml`). Full spec:
[`docs/AUDIT-SYSTEM.md`](../docs/AUDIT-SYSTEM.md).

- **`dashboard.html`** — the **command deck**: a future-tech HUD showing all
  three agents (Manager / Auditor / Fixer) with live tasks, star ratings, the
  recommendation-ETA timeline, build pipeline, and findings charts.
  Self-contained (no external requests), regenerated every run. View it rendered
  (fresh from git):
  <https://htmlpreview.github.io/?https://github.com/Synth88Labs/lazytools.io/blob/main/audits/dashboard.html>
  (githack also works but its CDN can lag a push by a few minutes).
- **`DASHBOARD.md`** — the same progress as plain markdown (renders inline on
  GitHub): counts, coverage, score trend, recent fixes, challenges, top open
  findings.
- **`ledger.json`** — every finding, its severity, fix type and lifecycle
  (`open` → `verifying` → `complete` / `challenged`) with history.
- **`recommendations.md`** — open findings that need a human or AI (things the
  deterministic Fixer can't safely change), grouped by severity.
- **`reports/<date>.md`** — that day's audit; **`reports/<date>-fixes.md`** — that
  day's fixes.

Two bots: **Auditor** (`scripts/audit-ux.mjs`) tests the live tools; **Fixer**
(`scripts/audit-fix.mjs`) applies safe fixes and files the rest as
recommendations. The Auditor re-tests fixed tools the next day to confirm.

## `seo/` — site-wide SEO & GEO audit

A separate, **whole-site** static audit (`scripts/audit-seo.mjs`, run weekly by
`.github/workflows/seo-audit.yml`, or locally with `npm run audit:seo` after a
build). Where the UX bots test 10 live tools a day for *functionality*, this pass
scans **every** built page in `dist/` for SEO/GEO defects:

- unique `<title>` + meta description (exact-duplicate detection = thin-content signal),
  self-canonical, single `<h1>`, viewport, `lang`, no accidental `noindex`, `og:image`;
- JSON-LD structured-data coverage and FAQPage/HowTo (GEO / AI-answer) coverage;
- broken **internal** links (resolved against `dist/`);
- `robots.txt` / `sitemap.xml` / `llms.txt` presence.

Output: `seo/<date>.md`, `seo/latest.md` (stable link), `seo/summary.json`
(scorecard). It is a **reporting** tool, not a build gate — it never fails CI or
changes source.
