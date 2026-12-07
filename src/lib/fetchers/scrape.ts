import * as cheerio from "cheerio";
import { callGroq, extractJsonArray, LONG_STYLE_RULES } from "./polish";

function asString(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return String(v);
}

/** Aggregators, ads, CV mills — never use as Apply target */
const BLOCKED_APPLY_HOSTS = [
  "careers.mitihani.co.tz",
  "mitihani.co.tz",
  "nectapastpapers.com",
  "nectapastpaper.com",
  "job.nectapastpaper.com",
  "tengenezacv.co.tz",
  "tengeneza-cv.co.tz",
  "cv.co.tz",
  "ajirahub.online",
  "facebook.com",
  "fb.com",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "instagram.com",
  "youtube.com",
  "tiktok.com",
  "wa.me",
  "whatsapp.com",
  "api.whatsapp.com",
  "t.me",
  "telegram.me",
  "bit.ly",
  "tinyurl.com",
  "goo.gl",
  "google.com",
  "play.google.com",
  "apps.apple.com",
  "quge5.com",
  "nap5k.com",
  "n6wxm.com",
  "5gvci.com",
  "arwf.org",
  "afders.org",
  "bicea.org",
];

const BLOCKED_APPLY_PATH_HINTS = [
  "/cm",
  "tengenezacv",
  "create-cv",
  "make-cv",
  "build-cv",
];

export function isBlockedApplyUrl(url: string): boolean {
  if (!url) return true;
  const low = url.toLowerCase();
  if (BLOCKED_APPLY_PATH_HINTS.some((h) => low.includes(h) && !low.includes("career"))) {
    // tengenezacv paths etc.
    if (/tengenezacv|create-cv|make-cv|build-cv|\/cm(\?|$|\/)/i.test(low)) {
      return true;
    }
  }
  try {
    const host = new URL(url).hostname.replace(/^www\./, "").toLowerCase();
    if (BLOCKED_APPLY_HOSTS.some((h) => host === h || host.endsWith("." + h))) {
      return true;
    }
  } catch {
    return true;
  }
  return false;
}

function isMirrorHost(url: string): boolean {
  return isBlockedApplyUrl(url);
}

function isUsefulApplyUrl(url: string): boolean {
  if (!url || !/^https?:\/\//i.test(url)) return false;
  if (isBlockedApplyUrl(url)) return false;
  if (/\.(jpg|jpeg|png|gif|webp|css|js)(\?|$)/i.test(url)) return false;
  return true;
}

async function fetchHtml(url: string) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (compatible; AjiraHubBot/1.0; +https://ajirahub.online)",
      Accept: "text/html,application/xhtml+xml",
    },
    next: { revalidate: 0 },
  });
  if (!res.ok) throw new Error(`Failed ${url}: ${res.status}`);
  return asString(await res.text());
}

function absUrl(base: string, href: string) {
  try {
    return new URL(href, base).toString();
  } catch {
    return href;
  }
}

/** Latest job article links from Mitihani Careers homepage */
export async function scrapeMitihaniLinks(limit = 8): Promise<
  { url: string; title: string }[]
> {
  const base = "https://careers.mitihani.co.tz/";
  const html = await fetchHtml(base);
  const $ = cheerio.load(html);
  const seen = new Set<string>();
  const items: { url: string; title: string }[] = [];

  $("a[href]").each((_, el) => {
    const href = asString($(el).attr("href"));
    const title = asString($(el).text()).replace(/\s+/g, " ").trim();
    if (!href || title.length < 12) return;
    const full = absUrl(base, href);
    if (!full.includes("careers.mitihani.co.tz")) return;
    if (!/\/20\d{2}\/\d{2}\//.test(full)) return;
    if (seen.has(full)) return;
    seen.add(full);
    items.push({ url: full, title });
  });

  return items.slice(0, limit);
}

export async function scrapeNectaLinks(limit = 6): Promise<
  { url: string; title: string }[]
> {
  const bases = [
    "https://nectapastpapers.com/jobs/",
    "https://nectapastpapers.com/",
  ];
  const seen = new Set<string>();
  const items: { url: string; title: string }[] = [];

  for (const base of bases) {
    try {
      const html = await fetchHtml(base);
      const $ = cheerio.load(html);
      $("a[href]").each((_, el) => {
        const href = asString($(el).attr("href"));
        const title = asString($(el).text()).replace(/\s+/g, " ").trim();
        if (!href || title.length < 15) return;
        const full = absUrl(base, href);
        if (!full.includes("nectapastpapers.com")) return;
        if (
          full.includes("/category/") ||
          full.includes("/author/") ||
          full.includes("/tag/") ||
          full.includes("/page/")
        )
          return;
        if (
          !/job|vacancy|vacancies|ajira|career|position|hiring/i.test(
            full + " " + title
          ) &&
          !/\/20\d{2}\//.test(full)
        ) {
          return;
        }
        if (seen.has(full)) return;
        seen.add(full);
        items.push({ url: full, title });
      });
    } catch {
      // continue
    }
  }

  return items.slice(0, limit);
}

export type ExtractedArticle = {
  source_page: string;
  title: string;
  text: string;
  emails: string[];
  /** Real employer apply links found inside the article (not Mitihani/Necta) */
  apply_links: { label: string; url: string }[];
  primary_apply_url: string | null;
};

function extractEmails(text: string): string[] {
  const re = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
  const found = text.match(re) || [];
  const skip = /example\.com|domain\.com|sentry\.|wixpress|schema/i;
  const uniq: string[] = [];
  for (const e of found) {
    const low = e.toLowerCase();
    if (skip.test(low)) continue;
    if (!uniq.includes(low)) uniq.push(low);
  }
  return uniq.slice(0, 8);
}

function extractApplyLinks(
  $: cheerio.CheerioAPI,
  pageUrl: string
): { label: string; url: string }[] {
  const links: { label: string; url: string }[] = [];
  const seen = new Set<string>();

  $("a[href]").each((_, el) => {
    const href = asString($(el).attr("href")).trim();
    if (!href || href.startsWith("#") || href.startsWith("javascript:")) return;

    let full = href;
    if (href.toLowerCase().startsWith("mailto:")) {
      return; // handled via emails
    }
    full = absUrl(pageUrl, href);
    if (!isUsefulApplyUrl(full)) return;

    let label = asString($(el).text()).replace(/\s+/g, " ").trim();
    if (!label || label.length < 2) {
      label = "Application link";
    }
    // Prefer links that look like apply/career/portal
    const scoreText = (label + " " + full).toLowerCase();
    const looksApply =
      /apply|application|career|portal|vacancy|recruit|submit|form|job|position|post/i.test(
        scoreText
      ) || /\.pdf(\?|$)/i.test(full);

    // Keep employer domains even without keywords (e.g. company careers)
    if (!looksApply && links.length > 12) return;

    const key = full.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    links.push({ label: label.slice(0, 120), url: full });
  });

  // Rank apply-like first
  links.sort((a, b) => {
    const score = (x: { label: string; url: string }) => {
      const t = (x.label + " " + x.url).toLowerCase();
      let s = 0;
      if (/apply|application/.test(t)) s += 5;
      if (/career|portal|recruit/.test(t)) s += 3;
      if (/\.pdf/.test(t)) s += 2;
      if (/form|submit/.test(t)) s += 2;
      return s;
    };
    return score(b) - score(a);
  });

  return links.slice(0, 20);
}

async function extractArticle(url: string): Promise<ExtractedArticle> {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  $("script, style, nav, footer, aside, .ads, .advertisement, noscript").remove();

  const title =
    asString($("h1").first().text()).trim() ||
    asString($("title").text()).trim() ||
    "";

  const content = asString(
    $("article").text() ||
      $(".entry-content").text() ||
      $(".post-content").text() ||
      $("main").text() ||
      $("body").text() ||
      ""
  );
  const text = content.replace(/\s+/g, " ").trim().slice(0, 8000);

  const emails = extractEmails(text + " " + html);
  const apply_links = extractApplyLinks($, url);

  let primary_apply_url: string | null = null;
  if (apply_links.length > 0) {
    primary_apply_url = apply_links[0].url;
  } else if (emails.length > 0) {
    primary_apply_url = `mailto:${emails[0]}`;
  }

  return {
    source_page: url,
    title,
    text,
    emails,
    apply_links,
    primary_apply_url,
  };
}

function formatMultiLinksBlock(
  links: { label: string; url: string }[],
  emails: string[]
): string {
  const lines: string[] = ["Mode of Application", ""];

  if (links.length > 1) {
    lines.push("This vacancy has multiple positions / application links:");
    links.forEach((l, i) => {
      lines.push(`${i + 1}. ${l.label}`);
      lines.push(`   Apply: ${l.url}`);
    });
    lines.push("");
  } else if (links.length === 1) {
    lines.push(`1. Prepare your CV, cover letter and certificates.`);
    lines.push(`2. Apply via the official application channel.`);
    lines.push(`3. Application link: ${links[0].url}`);
    lines.push("");
  }

  if (emails.length) {
    lines.push("Application email(s):");
    emails.forEach((e) => lines.push(`• ${e}`));
    lines.push("");
  }

  lines.push(
    "Submit before the deadline. Only shortlisted candidates will be contacted."
  );
  return lines.join("\n");
}

/** Scrape sources, extract REAL apply links/emails, AI-format content. */
export async function runScrapeMethod() {
  let mitihani: { url: string; title: string }[] = [];
  let necta: { url: string; title: string }[] = [];

  try {
    mitihani = await scrapeMitihaniLinks(8);
  } catch (e: any) {
    console.error("Mitihani scrape failed", e?.message);
  }
  try {
    necta = await scrapeNectaLinks(6);
  } catch (e: any) {
    console.error("Necta scrape failed", e?.message);
  }

  const links = [...mitihani, ...necta];
  if (links.length === 0) {
    throw new Error(
      "Could not read job links from Mitihani or Necta. Sites may be down or blocked."
    );
  }

  const articles: ExtractedArticle[] = [];
  for (const link of links.slice(0, 10)) {
    try {
      const art = await extractArticle(link.url);
      if (!art.title) art.title = link.title;
      articles.push(art);
    } catch {
      articles.push({
        source_page: link.url,
        title: link.title,
        text: "",
        emails: [],
        apply_links: [],
        primary_apply_url: null,
      });
    }
  }

  const payload = articles
    .map((a, i) => {
      const linkLines =
        a.apply_links.length > 0
          ? a.apply_links
              .map((l, n) => `  ${n + 1}. ${l.label} → ${l.url}`)
              .join("\n")
          : "  (none found — use email if any, else leave original_url as mailto if possible)";
      return `JOB ${i + 1}
Source page (DO NOT use as original_url unless no real apply link exists): ${a.source_page}
Title hint: ${a.title}
Emails found: ${a.emails.join(", ") || "none"}
Real application links found:
${linkLines}
Primary apply URL to prefer: ${a.primary_apply_url || "none"}
Extracted text: ${asString(a.text).slice(0, 2800)}`;
    })
    .join("\n\n---\n\n");

  const prompt = `You are structuring REAL Tanzania job vacancies for AjiraHub.

${LONG_STYLE_RULES}

CRITICAL APPLY LINK RULES:
1. original_url MUST be the employer's real application link or mailto: email — NEVER careers.mitihani.co.tz or nectapastpapers.com if a real link/email was found.
2. If multiple application links exist (e.g. 11 Geita positions), do NOT invent one job only: either
   a) Prefer the main/general apply portal as original_url, AND list EVERY position with its own numbered link inside how_to_apply, OR
   b) If clearly separate roles with separate links, return SEPARATE job objects (one per distinct position title) each with its own original_url.
3. how_to_apply must list each position link in numbered plain text:
   1. Position name
      Apply: https://...
4. application_email: first real email found, else null.
5. application_address: multi-line P.O. Box block if present.
6. description/requirements are STRINGS with clear sections and • bullets.
7. source: "Mitihani Careers" or "Necta Jobs" based on source page host.
8. deadline: only if stated (YYYY-MM-DD), else null.

Return a JSON array of objects with fields:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline

Input:
${payload}`;

  const raw = await callGroq(
    prompt,
    "Return ONLY valid JSON array. original_url must be real employer apply link or mailto — never mirror aggregator pages when a better link exists. Multiple positions → list all links in how_to_apply."
  );

  const jobs = extractJsonArray(raw);

  return jobs.map((j: any, i: number) => {
    const src = articles[Math.min(i, articles.length - 1)] || articles[0];
    let original =
      asString(j?.original_url).trim() ||
      src?.primary_apply_url ||
      "";

    // Force-replace mirror URLs with extracted real apply target
    if (!original || isMirrorHost(original)) {
      if (src?.primary_apply_url) {
        original = src.primary_apply_url;
      } else if (src?.emails?.[0]) {
        original = `mailto:${src.emails[0]}`;
      } else if (src?.source_page) {
        // last resort: keep source only if nothing else
        original = src.source_page;
      }
    }

    // If AI returned mirror still, override
    if (original && isMirrorHost(original) && src?.primary_apply_url) {
      original = src.primary_apply_url;
    }

    let how = asString(j?.how_to_apply);
    if (
      src &&
      src.apply_links.length > 1 &&
      !/https?:\/\//i.test(how)
    ) {
      how = formatMultiLinksBlock(src.apply_links, src.emails);
    } else if (src && src.apply_links.length > 1) {
      // Append full link list if missing some URLs
      const missing = src.apply_links.filter(
        (l) => !how.includes(l.url)
      );
      if (missing.length) {
        how +=
          "\n\nAll application links:\n" +
          src.apply_links
            .map((l, n) => `${n + 1}. ${l.label}\n   Apply: ${l.url}`)
            .join("\n");
      }
    }

    const email =
      asString(j?.application_email) ||
      src?.emails?.[0] ||
      null;

    return {
      ...j,
      title: asString(j?.title) || src?.title,
      company_name: asString(j?.company_name || j?.company),
      description: asString(j?.description),
      requirements: asString(j?.requirements),
      how_to_apply: how,
      application_email: email,
      application_address: asString(j?.application_address) || null,
      original_url: original,
      source: String(src?.source_page || "").includes("mitihani")
        ? "Mitihani Careers"
        : String(src?.source_page || "").includes("necta")
          ? "Necta Jobs"
          : asString(j?.source) || "Scraped",
      _source_page: src?.source_page,
      _apply_links: src?.apply_links || [],
    };
  });
}
