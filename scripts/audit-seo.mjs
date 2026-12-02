/**
 * Site-wide SEO + GEO audit for lazytools.io. Token-free, runs in CI.
 *
 * Complements the per-tool UX Auditor (scripts/audit-ux.mjs, 10 tools/day on the
 * LIVE site) with a WHOLE-SITE static pass over the freshly built dist/:
 *
 *   • Technical SEO  — unique title, unique meta description, self-canonical,
 *                      single H1, viewport, lang, no accidental noindex, OG image.
 *   • Thin content   — exact-duplicate titles / meta descriptions across pages
 *                      (Google's #1 doorway/near-dup signal). See
 *                      lazytools-adsense-thin-content + lazytools-spam-update-compliance.
 *   • GEO / AI SEO   — JSON-LD coverage, FAQPage / HowTo coverage on tool pages,
 *                      llms.txt presence (what ChatGPT / Perplexity / AI Overviews read).
 *   • Links          — broken INTERNAL links (href resolved against dist/).
 *   • A11y signals   — image alt coverage (static; full axe is the UX bot's job).
 *   • Infra          — robots.txt, sitemap.xml, llms.txt present and non-empty.
 *
 * Output (all git-tracked, public — no email, the files are the record):
 *   audits/seo/<date>.md   — that day's full report
 *   audits/seo/latest.md   — always the newest report (stable link)
 *   audits/seo/summary.json— machine-readable scorecard + counts + top issues
 *
 * Usage:   node scripts/audit-seo.mjs            # audits ./dist (build first)
 *          AUDIT_SEO_DIST=path node scripts/...  # audit a different build dir
 *          AUDIT_SEO_MAX_LIST=40 node ...        # rows per issue table (default 25)
 *
 * Exit code is always 0 (reporting tool, not a gate) unless dist/ is missing.
 */
import { readFile, writeFile, mkdir, readdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(fileURLToPath(new URL('../', import.meta.url)));
const DIST = process.env.AUDIT_SEO_DIST
  ? path.resolve(process.env.AUDIT_SEO_DIST)
  : path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'audits', 'seo');
const MAX_LIST = Number(process.env.AUDIT_SEO_MAX_LIST || 25);
const today = new Date().toISOString().slice(0, 10);

if (!existsSync(DIST)) {
  console.error(`audit-seo: dist not found at ${DIST} — run "npm run build" first.`);
  process.exit(1);
}

// ── recursively collect every .html file, mapped to its site path ──────────────
async function walk(dir, files = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, files);
    else if (entry.isFile() && entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const htmlFiles = await walk(DIST);

/** dist/a/b/index.html -> /a/b/ ; dist/a/b/c.html -> /a/b/c.html ; dist/index.html -> / */
function toSitePath(file) {
  let rel = '/' + path.relative(DIST, file).split(path.sep).join('/');
  if (rel.endsWith('/index.html')) rel = rel.slice(0, -'index.html'.length);
  else if (rel === '/index.html') rel = '/';
  return rel;
}

// quick, template-stable extractors (self-generated Astro output is consistent) ──
const pick = (re, s) => { const m = re.exec(s); return m ? m[1].trim() : ''; };
// Quote-aware tag matcher: a tag ends at the first `>` that is NOT inside a quoted
// attribute value. Astro emits descriptions with raw `<`/`>` in them (e.g.
// "data:<mime>", "P(X<x)"), so a naive `<meta[^>]*>` would terminate early and the
// attribute would look missing. This builds `<name ...attrs...>` respecting quotes.
const tagMatcher = (name) => new RegExp(`<${name}(?:[^>"']|"[^"]*"|'[^']*')*>`, 'i');
const attrOf = (html, tagRe, attr) => {
  const m = tagRe.exec(html);
  if (!m) return '';
  const a = new RegExp(`${attr}\\s*=\\s*("[^"]*"|'[^']*')`, 'i').exec(m[0]);
  return a ? a[1].slice(1, -1).trim() : '';
};
const decode = (s) => s
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const pages = [];
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const sitePath = toSitePath(file);
  const head = (/<head[\s\S]*?<\/head>/i.exec(html) || [html])[0];

  // Quote-aware tag collection (values may contain raw `<`/`>`).
  const metaTags = head.match(/<meta(?:[^>"']|"[^"]*"|'[^']*')*>/gi) || [];
  const linkTags = head.match(/<link(?:[^>"']|"[^"]*"|'[^']*')*>/gi) || [];
  const getAttr = (tag, attr) => { const a = new RegExp(`${attr}\\s*=\\s*("[^"]*"|'[^']*')`, 'i').exec(tag); return a ? a[1].slice(1, -1).trim() : ''; };
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const metaBy = (key, val) => metaTags.find((t) => new RegExp(`${key}\\s*=\\s*["']${esc(val)}["']`, 'i').test(t)) || '';
  const metaContent = (key, val) => { const t = metaBy(key, val); return t ? getAttr(t, 'content') : ''; };

  const title = decode(pick(/<title[^>]*>([\s\S]*?)<\/title>/i, head));
  const metaDesc = decode(metaContent('name', 'description'));
  const robots = metaContent('name', 'robots').toLowerCase();
  const viewport = !!metaBy('name', 'viewport');
  const ogImage = metaContent('property', 'og:image');
  const ogTitle = !!metaBy('property', 'og:title');
  const canonicalTag = linkTags.find((t) => /rel\s*=\s*["']canonical["']/i.test(t)) || '';
  const canonical = canonicalTag ? getAttr(canonicalTag, 'href') : '';
  const lang = attrOf(html, tagMatcher('html'), 'lang');
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  // JSON-LD @type(s)
  const ldTypes = [];
  for (const m of html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      let data = JSON.parse(m[1]);
      const arr = Array.isArray(data) ? data : [data];
      for (const node of arr) {
        const graph = node['@graph'] ? node['@graph'] : [node];
        for (const g of graph) {
          const t = g && g['@type'];
          if (Array.isArray(t)) ldTypes.push(...t); else if (t) ldTypes.push(t);
        }
      }
    } catch { /* malformed JSON-LD — counted as "present but broken" below */ }
  }
  const ldBlocks = (html.match(/type=["']application\/ld\+json["']/gi) || []).length;

  // images + alt coverage (only count content imgs, ignore decorative width/height icons? keep simple)
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const imgsNoAlt = imgs.filter((t) => !/\balt\s*=/i.test(t)).length;

  // internal links
  const links = [...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);

  pages.push({
    sitePath, file, title, metaDesc, canonical, robots, viewport, lang,
    ogImage, ogTitle, h1Count, ldTypes, ldBlocks, ldBroken: ldBlocks > 0 && ldTypes.length === 0,
    imgCount: imgs.length, imgsNoAlt, links,
  });
}

// ── classify pages: tool pages vs blog vs section/other ────────────────────────
let toolSlugs = [];
try { toolSlugs = JSON.parse(await readFile(path.join(ROOT, 'api', 'tools-allowlist.json'), 'utf8')); } catch {}
const toolSet = new Set(toolSlugs.map((s) => `/${s}/`));
const kindOf = (p) => toolSet.has(p) ? 'tool' : p.startsWith('/blog/') && p !== '/blog/' ? 'blog' : 'other';
// Non-content pages are intentionally noindex / canonical-free — not SEO defects.
const EXCLUDE = new Set(['/404.html']);

// ── build a set of resolvable internal targets for broken-link checking ────────
const existsAsFile = (p) => existsSync(path.join(DIST, p.replace(/\/$/, '/index.html').replace(/^\//, '')))
  || existsSync(path.join(DIST, p.replace(/^\//, '')));
function isInternal(href) {
  if (/^(mailto:|tel:|javascript:|data:|#)/i.test(href)) return null;
  let u = href;
  if (/^https?:\/\//i.test(href)) {
    try { const url = new URL(href); if (!/(^|\.)lazytools\.io$/i.test(url.hostname)) return null; u = url.pathname + url.search; }
    catch { return null; }
  }
  u = u.split('#')[0].split('?')[0];
  if (!u.startsWith('/')) return null; // relative links are rare in this build; skip
  return u;
}

// ── run checks, collect findings ───────────────────────────────────────────────
const findings = { critical: [], high: [], medium: [], low: [] };
const add = (sev, page, msg) => findings[sev].push({ path: page, msg });

const titleMap = new Map(), descMap = new Map();
for (const p of pages) {
  (titleMap.get(p.title) || titleMap.set(p.title, []).get(p.title)).push(p.sitePath);
  if (p.metaDesc) (descMap.get(p.metaDesc) || descMap.set(p.metaDesc, []).get(p.metaDesc)).push(p.sitePath);
}

let brokenLinks = [];
for (const p of pages) {
  if (EXCLUDE.has(p.sitePath)) continue;
  const kind = kindOf(p.sitePath);
  // technical
  if (!p.title) add('high', p.sitePath, 'missing <title>');
  else if (p.title.length > 65) add('low', p.sitePath, `title ${p.title.length} chars (>65, may truncate)`);
  else if (p.title.length < 15 && kind !== 'other') add('low', p.sitePath, `title only ${p.title.length} chars (thin)`);
  if (!p.metaDesc) add('medium', p.sitePath, 'missing meta description');
  else if (p.metaDesc.length > 165) add('low', p.sitePath, `meta description ${p.metaDesc.length} chars (>165, truncates)`);
  else if (p.metaDesc.length < 50 && kind !== 'other') add('low', p.sitePath, `meta description only ${p.metaDesc.length} chars`);
  if (!p.canonical) add('medium', p.sitePath, 'missing canonical');
  if (/noindex/.test(p.robots)) add('critical', p.sitePath, `robots meta contains noindex: "${p.robots}"`);
  if (p.h1Count === 0) add('high', p.sitePath, 'no <h1>');
  else if (p.h1Count > 1) add('low', p.sitePath, `${p.h1Count} <h1> tags (want 1)`);
  if (!p.viewport) add('medium', p.sitePath, 'missing viewport meta (mobile)');
  if (!p.lang) add('low', p.sitePath, 'missing <html lang>');
  if (!p.ogImage) add('low', p.sitePath, 'missing og:image');
  // GEO / structured data
  if (p.ldBroken) add('high', p.sitePath, 'JSON-LD present but failed to parse');
  if (kind === 'tool' && p.ldTypes.length === 0) add('medium', p.sitePath, 'tool page has no JSON-LD structured data');
  if (kind === 'blog' && p.ldTypes.length === 0) add('low', p.sitePath, 'blog post has no JSON-LD');
  // a11y signal
  if (p.imgsNoAlt > 0) add('low', p.sitePath, `${p.imgsNoAlt}/${p.imgCount} <img> without alt`);
  // broken internal links
  for (const href of p.links) {
    const u = isInternal(href);
    if (u && !existsAsFile(u)) brokenLinks.push({ from: p.sitePath, to: u });
  }
}

// duplicates (thin-content signal)
const dupTitles = [...titleMap.entries()].filter(([t, ps]) => t && ps.length > 1);
const dupDescs = [...descMap.entries()].filter(([, ps]) => ps.length > 1);
for (const [t, ps] of dupTitles) add('high', ps[0], `duplicate <title> "${t.slice(0, 60)}" shared by ${ps.length} pages`);
for (const [, ps] of dupDescs) add('medium', ps[0], `duplicate meta description shared by ${ps.length} pages`);

// de-dupe broken links by target, keep an example source
const brokenByTarget = new Map();
for (const b of brokenLinks) { if (!brokenByTarget.has(b.to)) brokenByTarget.set(b.to, { to: b.to, from: b.from, count: 0 }); brokenByTarget.get(b.to).count++; }
const brokenList = [...brokenByTarget.values()].sort((a, b) => b.count - a.count);
for (const b of brokenList.slice(0, 50)) add('high', b.from, `broken internal link → ${b.to} (${b.count} occurrence${b.count > 1 ? 's' : ''})`);

// infra files
const infra = {};
for (const [name, file] of [['robots.txt', 'robots.txt'], ['sitemap.xml', 'sitemap.xml'], ['llms.txt', 'llms.txt']]) {
  const f = path.join(DIST, file);
  let ok = false, size = 0;
  try { const s = await stat(f); ok = s.isFile() && s.size > 0; size = s.size; } catch {}
  infra[name] = { ok, size };
  if (!ok) add(name === 'sitemap.xml' ? 'critical' : 'medium', '/', `${name} missing or empty in build output`);
}

// ── scoring ────────────────────────────────────────────────────────────────────
const counts = { critical: findings.critical.length, high: findings.high.length, medium: findings.medium.length, low: findings.low.length };
const totalPages = pages.length;
const weighted = counts.critical * 10 + counts.high * 3 + counts.medium * 1 + counts.low * 0.25;
const score = Math.max(0, Math.round(100 - (weighted / Math.max(totalPages, 1)) * 100 * 0.6));
const grade = score >= 95 ? 'A' : score >= 85 ? 'B' : score >= 70 ? 'C' : score >= 50 ? 'D' : 'F';

const tools = pages.filter((p) => kindOf(p.sitePath) === 'tool');
const toolsWithLd = tools.filter((p) => p.ldTypes.length).length;
const faqCoverage = pages.filter((p) => p.ldTypes.some((t) => /FAQPage|HowTo/i.test(t))).length;

// ── render report ────────────────────────────────────────────────────────────
const tbl = (rows) => rows.length ? ['| Page | Issue |', '|---|---|', ...rows.slice(0, MAX_LIST).map((r) => `| \`${r.path}\` | ${r.msg} |`), rows.length > MAX_LIST ? `| … | +${rows.length - MAX_LIST} more |` : ''].filter(Boolean).join('\n') : '_none_ ✅';

const report = `# SEO & GEO Site Audit — ${today}

**Score: ${score}/100 (${grade})** · ${totalPages} pages scanned · ${tools.length} tools · ${pages.filter((p) => kindOf(p.sitePath) === 'blog').length} blog posts

> Token-free static audit of the built site (\`dist/\`). Complements the per-tool
> live UX auditor (\`audits/DASHBOARD.md\`). Regenerated each run — latest is always
> \`audits/seo/latest.md\`.

## Scorecard

| Severity | Count |
|---|---|
| 🔴 Critical | ${counts.critical} |
| 🟠 High | ${counts.high} |
| 🟡 Medium | ${counts.medium} |
| ⚪ Low | ${counts.low} |

| Signal | Value |
|---|---|
| Structured data on tool pages | ${toolsWithLd}/${tools.length} (${tools.length ? Math.round(toolsWithLd / tools.length * 100) : 0}%) |
| Pages with FAQPage/HowTo schema (GEO) | ${faqCoverage} |
| Duplicate titles | ${dupTitles.length} |
| Duplicate meta descriptions | ${dupDescs.length} |
| Broken internal link targets | ${brokenList.length} |
| robots.txt / sitemap.xml / llms.txt | ${infra['robots.txt'].ok ? '✅' : '❌'} / ${infra['sitemap.xml'].ok ? '✅' : '❌'} / ${infra['llms.txt'].ok ? '✅' : '❌'} |

## 🔴 Critical
${tbl(findings.critical)}

## 🟠 High
${tbl(findings.high)}

## 🟡 Medium
${tbl(findings.medium)}

## ⚪ Low
${tbl(findings.low)}

---
_Generated by \`scripts/audit-seo.mjs\`. This is a reporting tool, not a build gate._
`;

await mkdir(OUT_DIR, { recursive: true });
await writeFile(path.join(OUT_DIR, `${today}.md`), report);
await writeFile(path.join(OUT_DIR, 'latest.md'), report);
await writeFile(path.join(OUT_DIR, 'summary.json'), JSON.stringify({
  date: today, score, grade, totalPages, tools: tools.length,
  counts, toolsWithLd, faqCoverage, dupTitles: dupTitles.length, dupDescs: dupDescs.length,
  brokenLinkTargets: brokenList.length, infra,
}, null, 2));

const subject = `SEO audit ${today} — ${score}/100 (${grade}); ${counts.critical}C ${counts.high}H ${counts.medium}M ${counts.low}L on ${totalPages} pages`;
console.log(subject);
console.log(`  structured data: ${toolsWithLd}/${tools.length} tools · dup titles: ${dupTitles.length} · dup descs: ${dupDescs.length} · broken internal links: ${brokenList.length}`);
console.log(`  report: audits/seo/${today}.md (+ latest.md, summary.json)`);

// GitHub Actions step outputs + job summary
if (process.env.GITHUB_OUTPUT) {
  await writeFile(process.env.GITHUB_OUTPUT, `subject=${subject}\nscore=${score}\ngrade=${grade}\nreport=audits/seo/${today}.md\n`, { flag: 'a' });
}
if (process.env.GITHUB_STEP_SUMMARY) {
  await writeFile(process.env.GITHUB_STEP_SUMMARY, `### ${subject}\n\n${report.split('## 🔴 Critical')[0]}\n`, { flag: 'a' });
}
