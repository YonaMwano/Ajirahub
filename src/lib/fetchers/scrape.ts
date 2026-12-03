import * as cheerio from "cheerio";
import { callGroq, extractJsonArray, LONG_STYLE_RULES, todayPlus } from "./polish";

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
  return res.text();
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
    const href = $(el).attr("href") || "";
    const title = $(el).text().replace(/\s+/g, " ").trim();
    if (!href || title.length < 12) return;
    const full = absUrl(base, href);
    if (!full.includes("careers.mitihani.co.tz")) return;
    // typical post URLs /2026/12/slug or /2025/
    if (!/\/20\d{2}\/\d{2}\//.test(full)) return;
    if (seen.has(full)) return;
    seen.add(full);
    items.push({ url: full, title });
  });

  return items.slice(0, limit);
}

/** Latest job links from nectapastpapers jobs area */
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
        const href = $(el).attr("href") || "";
        const title = $(el).text().replace(/\s+/g, " ").trim();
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
        // prefer job-looking paths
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

async function extractArticleText(url: string) {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  $("script, style, nav, footer, aside, .ads, .advertisement").remove();
  const title =
    $("h1").first().text().trim() ||
    $("title").text().trim() ||
    "";
  // main content heuristics
  const content =
    $("article").text() ||
    $(".entry-content").text() ||
    $(".post-content").text() ||
    $("main").text() ||
    $("body").text();
  const text = content.replace(/\s+/g, " ").trim().slice(0, 6000);
  return { title, text };
}

/** Scrape sources then AI polish into long structured jobs. Keeps REAL page URLs. */
export async function runScrapeMethod() {
  const links = [
    ...(await scrapeMitihaniLinks(8)),
    ...(await scrapeNectaLinks(6)),
  ];

  if (links.length === 0) {
    throw new Error(
      "Could not read job links from Mitihani or Necta. Sites may be down or blocked."
    );
  }

  // Fetch a subset of articles for body text
  const articles: { url: string; title: string; text: string }[] = [];
  for (const link of links.slice(0, 10)) {
    try {
      const art = await extractArticleText(link.url);
      articles.push({
        url: link.url,
        title: art.title || link.title,
        text: art.text,
      });
    } catch {
      articles.push({ url: link.url, title: link.title, text: "" });
    }
  }

  const payload = articles
    .map(
      (a, i) =>
        `JOB ${i + 1}\nSource URL (MUST keep as original_url): ${a.url}\nTitle: ${a.title}\nExtracted text: ${a.text.slice(0, 2500)}`
    )
    .join("\n\n---\n\n");

  const prompt = `You are formatting REAL Tanzania job vacancy pages into structured JSON for AjiraHub.

${LONG_STYLE_RULES}

CRITICAL:
- original_url MUST be exactly the Source URL given for each job (do not change domain).
- Expand into LONG descriptions (180–350 words) using the extracted text. Do not invent a different employer.
- If text is thin, expand professionally but keep the same company and role.
- application_email only if an email appears in the text.
- deadline: use date from text if present and future, else ${todayPlus(14)}.
- source: "Mitihani Careers" if URL has mitihani, else "Necta Jobs".

Return a JSON array of objects with fields:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline

Input vacancies:
${payload}`;

  const raw = await callGroq(
    prompt,
    "Return ONLY a valid JSON array. Keep each original_url exactly as provided."
  );
  const jobs = extractJsonArray(raw);

  // Force real URLs from scrape
  return jobs.map((j, i) => {
    const src = articles[i] || articles[0];
    return {
      ...j,
      original_url: src?.url || j.original_url,
      source: String(src?.url || "").includes("mitihani")
        ? "Mitihani Careers"
        : String(src?.url || "").includes("necta")
          ? "Necta Jobs"
          : j.source || "Scraped",
    };
  });
}
