---
title: "robots.txt Explained: How to Control Search Crawlers"
seoTitle: "robots.txt Explained: Control Search Crawlers"
description: "What robots.txt does, the exact syntax (User-agent, Disallow, Sitemap), and the key gotcha: it controls crawling, not indexing. With a generator and examples."
pubDate: 2026-11-30
updatedDate: 2026-11-30
archetype: explainer
tools: ["/dev/robots-txt-generator/"]
keywords:
  - robots.txt
  - what is robots.txt
  - robots.txt syntax
  - disallow robots.txt
  - robots.txt vs noindex
  - robots.txt generator
heroImage: /blog/robots-txt-guide.png
heroAlt: "A robots.txt file with User-agent, Disallow and Sitemap lines controlling which URLs a crawler may visit"
faqs:
  - q: "What is a robots.txt file?"
    a: "A plain-text file at the root of your site (example.com/robots.txt) that tells search-engine crawlers which URLs they may or may not crawl. It uses User-agent lines to target specific crawlers and Disallow lines to block paths, and can list your sitemap. Crawlers check it before crawling your site."
  - q: "Does robots.txt stop a page being indexed?"
    a: "No, and this is the most common misunderstanding. robots.txt controls crawling, not indexing. A disallowed page can still appear in Google's results (without a description) if other pages link to it, because Google obeys the block but still knows the URL exists. To keep a page out of the index, use a noindex meta tag and allow crawling so Google can see it."
  - q: "Where does robots.txt go?"
    a: "At the very root of your domain, reachable at example.com/robots.txt. It only applies to that host and protocol, and crawlers ignore it if it is placed in a subfolder. Each subdomain needs its own robots.txt."
  - q: "What does Disallow: / mean?"
    a: "It blocks crawlers from the entire site. An empty Disallow: (or no Disallow line) allows everything. You block specific areas with lines like Disallow: /admin/ or patterns like Disallow: /*.pdf$."
  - q: "What is the difference between robots.txt and noindex?"
    a: "robots.txt tells crawlers not to crawl a URL; a noindex meta tag tells them not to index a page. They solve different problems. If you noindex a page, you must let robots.txt allow crawling of it, otherwise Google cannot see the noindex tag. Blocking in robots.txt alone does not reliably remove a page from results."
  - q: "Should I add my sitemap to robots.txt?"
    a: "Yes, it is good practice. A Sitemap: line pointing to your sitemap.xml helps crawlers find all your pages. It is independent of the User-agent rules and can appear anywhere in the file."
  - q: "Can robots.txt keep private pages secret?"
    a: "No. robots.txt is public (anyone can read example.com/robots.txt) and only polite crawlers obey it. Listing a secret path there actually advertises it. Protect private content with authentication, not robots.txt."
draft: false
---

**robots.txt is a plain-text file at your site's root that tells search-engine crawlers which URLs they may crawl, and its most important rule is that it controls crawling, not indexing.** It uses simple directives, `User-agent` to target a crawler, `Disallow` to block paths, and a `Sitemap` line to point at your sitemap. The classic mistake is assuming `Disallow` hides a page from Google; it does not, a blocked page can still appear in results. Build a correct file in seconds with the [robots.txt Generator](/dev/robots-txt-generator/), and read on for the syntax and the gotchas.

<aside class="key-takeaways">
<p class="kt-title">⚡ Key takeaways</p>
<ul>
<li><strong>Location:</strong> always at <code>example.com/robots.txt</code> (site root)</li>
<li><strong>Directives:</strong> <code>User-agent</code>, <code>Disallow</code>, <code>Allow</code>, <code>Sitemap</code></li>
<li><strong>Crawling, not indexing:</strong> blocked pages can still appear in results</li>
<li><strong>To remove a page from search,</strong> use <code>noindex</code> and <em>allow</em> crawling</li>
<li><strong>Not private:</strong> robots.txt is public; don't list secrets</li>
<li><strong>Add your sitemap</strong> with a <code>Sitemap:</code> line</li>
</ul>
</aside>

<figure>
<img src="/blog/infographic-robots.svg" alt="A robots.txt file with User-agent star, Disallow slash admin, and a Sitemap line, with a note that it controls crawling not indexing" width="1200" height="680" loading="lazy" />
<figcaption>A few lines decide what crawlers visit, but not what gets indexed.</figcaption>
</figure>

## What robots.txt is and where it goes

`robots.txt` is the first file most search-engine crawlers request when they visit your site. It is a simple text file that lives at the **root** of your domain, reachable at `https://example.com/robots.txt`. Put it anywhere else and crawlers ignore it, and each subdomain (and each protocol) needs its own.

Its job is to give crawlers **crawling instructions**: which paths they are welcome to fetch and which they should skip. It is a voluntary standard that well-behaved crawlers (Google, Bing and the rest) obey, documented in Google's [robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro).

## The syntax

A robots.txt file is made of groups. Each group starts with one or more `User-agent` lines and then lists rules:

```
User-agent: *
Disallow: /admin/
Disallow: /cart/
Allow: /cart/public/

Sitemap: https://example.com/sitemap.xml
```

- **`User-agent`** names the crawler the rules apply to. `*` means all crawlers; you can also target one, like `User-agent: Googlebot`.
- **`Disallow`** blocks a path. `Disallow: /admin/` blocks everything under `/admin/`. An empty `Disallow:` (or no line) allows everything; `Disallow: /` blocks the whole site.
- **`Allow`** carves an exception out of a `Disallow`, useful to block a folder but permit one file inside it.
- **`Sitemap`** points crawlers to your sitemap. It is independent of the groups and can go anywhere.

You can use simple patterns: `*` as a wildcard and `$` to match the end of a URL, so `Disallow: /*.pdf$` blocks all PDFs.

| Directive | Example | Effect |
|---|---|---|
| Allow everything | `Disallow:` (empty) | crawlers may crawl all |
| Block everything | `Disallow: /` | crawlers crawl nothing |
| Block a folder | `Disallow: /admin/` | skips that folder |
| Block a file type | `Disallow: /*.pdf$` | skips all PDFs |
| Point to sitemap | `Sitemap: …/sitemap.xml` | aids discovery |

## The big gotcha: crawling is not indexing

This trips up almost everyone. **robots.txt controls whether Google crawls a URL, not whether it indexes it.**

If you `Disallow` a page, Google will not fetch its content, but if other pages link to that URL, Google may **still list it in search results**, showing the bare URL with no description (because it could not read the page). So blocking in robots.txt does not reliably remove a page from search; it can even leave an ugly, descriptionless result.

To actually keep a page **out of the index**, use a `noindex` meta tag on the page:

```html
<meta name="robots" content="noindex">
```

And here is the catch within the catch: for Google to see that `noindex` tag, it must be **allowed to crawl the page**. If you both `Disallow` it in robots.txt and add `noindex`, Google never crawls it, never sees the `noindex`, and may keep the URL indexed. So:

- **Want a page crawled but not indexed?** Allow it in robots.txt, add `noindex`.
- **Want to save crawl budget on unimportant URLs** (filters, internal search)? `Disallow` them in robots.txt.

## What robots.txt is not for

- **It is not security.** `robots.txt` is public, anyone can read `example.com/robots.txt`, and only polite crawlers obey it. Listing `Disallow: /secret-admin/` just advertises that path to anyone curious. Protect private content with authentication, never robots.txt.
- **It is not a redirect tool.** To move URLs, use server redirects. On Apache or LiteSpeed hosting that means `.htaccess` rules, which you can build with the [.htaccess redirect generator](/dev/htaccess-redirect-generator/).
- **It is not a meta robots tag.** The page-level `<meta name="robots">` controls indexing per page; robots.txt controls crawling per path. They work together.

## A sensible default

For most sites, you want crawlers to access everything, skip a few private or low-value areas, and know where the sitemap is:

```
User-agent: *
Disallow: /admin/
Disallow: /cart/
Disallow: /*?*sort=

Sitemap: https://example.com/sitemap.xml
```

Keep it minimal, test it (Google Search Console has a robots.txt tester), and remember the golden rule: block what you do not want **crawled**, `noindex` what you do not want **indexed**.

## Generate yours

robots.txt is small but easy to get subtly wrong, and the crawling-versus-indexing distinction catches out even experienced developers. Get the syntax right, point to your sitemap, and reach for `noindex` when you actually want a page out of search.

Build a valid file in seconds with the [robots.txt Generator](/dev/robots-txt-generator/): choose what to allow or block, add your sitemap, and copy the result. For moving URLs the right way, pair it with the [.htaccess redirect generator](/dev/htaccess-redirect-generator/) and the [meta tag generator](/dev/meta-tag-generator/) in the [developer toolkit](/dev/).

*Google documents the standard in its [robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro).*
