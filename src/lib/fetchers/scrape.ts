import * as cheerio from "cheerio";
import { callGroq, extractJsonArray, LONG_STYLE_RULES } from "./polish";
import { parseDeadlineFromText } from "@/lib/utils";
import {
  isBlockedApplyUrl,
  isUsefulApplyUrl,
  scoreApplyLink,
  stripBlockedUrlsFromText,
  pickPrimaryApplyUrl,
} from "@/lib/apply-url";

function asString(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return String(v);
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
  deadline: string | null;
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

  links.sort(
    (a, b) => scoreApplyLink(b.label, b.url) - scoreApplyLink(a.label, a.url)
  );

  return links
    .filter((l) => scoreApplyLink(l.label, l.url) >= 0)
    .slice(0, 20);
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

  // Prefer real page links / email; null if only fallback would be portal
  let primary_or_null: string | null = null;
  const ranked = apply_links
    .filter((l) => isUsefulApplyUrl(l.url))
    .map((l) => ({ ...l, score: scoreApplyLink(l.label, l.url) }))
    .filter((l) => l.score > 0)
    .sort((a, b) => b.score - a.score);
  if (ranked[0]) primary_or_null = ranked[0].url;
  else if (emails[0]) primary_or_null = `mailto:${emails[0]}`;

  const deadline = parseDeadlineFromText(text);
  return {
    source_page: url,
    title,
    text,
    emails,
    apply_links,
    primary_apply_url: primary_or_null,
    deadline,
  };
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
        deadline: null,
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
Deadline found in page text: ${a.deadline || "none — set null if unknown"}
Extracted text: ${asString(a.text).slice(0, 2800)}`;
    })
    .join("\n\n---\n\n");

  const prompt = `You are structuring REAL Tanzania job vacancies for AjiraHub.

${LONG_STYLE_RULES}

CRITICAL APPLY LINK RULES:
1. original_url MUST be the employer's real application link or mailto: email — NEVER careers.mitihani.co.tz or nectapastpapers.com if a real link/email was found.
2. If multiple application links exist, pick ONE best official apply portal/email as original_url. Optionally return SEPARATE job objects only when position titles are clearly different.
3. how_to_apply: short Mode of Application steps only. Do NOT list every URL. Users will use the single Apply button.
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
    // Restore priority: real scraped employer link → AI url if clean → email → portal
    let original = pickPrimaryApplyUrl(
      src?.apply_links || [],
      [
        asString(j?.application_email),
        ...(src?.emails || []),
      ].filter(Boolean) as string[],
      asString(j?.original_url).trim() || src?.primary_apply_url || null
    );

    if (isBlockedApplyUrl(original)) {
      original = src?.emails?.[0]
        ? `mailto:${src.emails[0]}`
        : "https://portal.ajira.go.tz";
    }

    let how = stripBlockedUrlsFromText(asString(j?.how_to_apply));
    if (how) {
      how = how.replace(/\n*All application links:[\s\S]*$/i, "").trim();
      how = how.replace(
        /This vacancy has multiple positions[\s\S]*?(?=\n\n|Submit before|$)/i,
        ""
      ).trim();
      // Keep one apply experience: no long URL lists in body
      how = how.replace(/https?:\/\/[^\s]+/gi, "").replace(/\n{3,}/g, "\n\n").trim();
    }
    if (!how || how.length < 40) {
      if (original.startsWith("mailto:")) {
        const em = original.replace(/^mailto:/i, "").split("?")[0];
        how = `Mode of Application\n\n1. Prepare your CV, cover letter and certificates.\n2. Email your application to ${em} with the job title in the subject line.\n3. Submit before the deadline. Only shortlisted candidates will be contacted.`;
      } else {
        how = `Mode of Application\n\n1. Prepare your CV, cover letter and certificates.\n2. Use the Apply button to open the official application page.\n3. Submit before the deadline. Only shortlisted candidates will be contacted.`;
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
      deadline: asString(j?.deadline).slice(0, 10) || src?.deadline || null,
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
