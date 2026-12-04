import * as cheerio from "cheerio";
import { callGroq, extractJsonArray, LONG_STYLE_RULES, todayPlus } from "./polish";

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
  const html = await res.text();
  return asString(html);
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

async function extractArticleText(url: string) {
  const html = await fetchHtml(url);
  const $ = cheerio.load(html);
  $("script, style, nav, footer, aside, .ads, .advertisement").remove();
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
  const text = content.replace(/\s+/g, " ").trim().slice(0, 6000);
  return { title, text };
}

/** Scrape sources then AI polish into long structured jobs. Keeps REAL page URLs. */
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
      "Could not read job links from Mitihani or Necta. Sites may be down or blocked from the server."
    );
  }

  const articles: { url: string; title: string; text: string }[] = [];
  for (const link of links.slice(0, 10)) {
    try {
      const art = await extractArticleText(link.url);
      articles.push({
        url: link.url,
        title: art.title || link.title,
        text: art.text || "",
      });
    } catch {
      articles.push({ url: link.url, title: link.title, text: "" });
    }
  }

  const payload = articles
    .map(
      (a, i) =>
        `JOB ${i + 1}\nSource URL (MUST keep as original_url): ${a.url}\nTitle: ${a.title}\nExtracted text: ${asString(a.text).slice(0, 2500)}`
    )
    .join("\n\n---\n\n");

  const prompt = `You are formatting REAL Tanzania job vacancy pages into structured JSON for AjiraHub.

${LONG_STYLE_RULES}

CRITICAL:
- original_url MUST be exactly the Source URL given for each job (do not change domain).
- Expand into LONG descriptions (180–350 words) using the extracted text. Do not invent a different employer.
- If text is thin, expand professionally but keep the same company and role.
- application_email only if an email appears in the text.
- application_address: full multi-line block if P.O. Box or office address appears (keep line breaks with \\n).
- deadline: ONLY if a clear closing date appears in the text (YYYY-MM-DD). If unknown, set deadline to null. NEVER invent a date.
- source: "Mitihani Careers" if URL has mitihani, else "Necta Jobs".
- description, requirements, how_to_apply must be STRINGS (not arrays).

Return a JSON array of objects with fields:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline

Input vacancies:
${payload}`;

  const raw = await callGroq(
    prompt,
    "Return ONLY a valid JSON array. Keep each original_url exactly as provided. All text fields must be strings."
  );
  const jobs = extractJsonArray(raw);

  return jobs.map((j: any, i: number) => {
    const src = articles[i] || articles[0];
    return {
      ...j,
      title: asString(j?.title),
      company_name: asString(j?.company_name || j?.company),
      description: asString(j?.description),
      requirements: asString(j?.requirements),
      how_to_apply: asString(j?.how_to_apply),
      application_email: asString(j?.application_email) || null,
      application_address: asString(j?.application_address) || null,
      original_url: src?.url || asString(j?.original_url),
      source: String(src?.url || "").includes("mitihani")
        ? "Mitihani Careers"
        : String(src?.url || "").includes("necta")
          ? "Necta Jobs"
          : asString(j?.source) || "Scraped",
    };
  });
}
