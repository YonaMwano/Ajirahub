import { callGroq, extractJsonArray, LONG_STYLE_RULES, todayPlus } from "./polish";

async function fetchText(url: string) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; AjiraHubBot/1.0)",
      Accept: "application/rss+xml, application/xml, text/xml, */*",
    },
  });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

function parseRssItems(xml: string, limit = 12) {
  const items: { title: string; link: string; description: string }[] = [];
  const blocks = xml.split(/<item[\s>]/i).slice(1);
  for (const block of blocks) {
    const title =
      block.match(/<title[^>]*><!\[CDATA\[(.*?)\]\]><\/title>/i)?.[1] ||
      block.match(/<title[^>]*>([^<]*)<\/title>/i)?.[1] ||
      "";
    const link =
      block.match(/<link[^>]*><!\[CDATA\[(.*?)\]\]><\/link>/i)?.[1] ||
      block.match(/<link[^>]*>([^<]*)<\/link>/i)?.[1] ||
      block.match(/<guid[^>]*>([^<]*)<\/guid>/i)?.[1] ||
      "";
    const description =
      block.match(
        /<description[^>]*><!\[CDATA\[([\s\S]*?)\]\]><\/description>/i
      )?.[1] ||
      block.match(/<description[^>]*>([\s\S]*?)<\/description>/i)?.[1] ||
      "";
    const cleanTitle = title.replace(/<[^>]+>/g, "").trim();
    const cleanLink = link.trim();
    const cleanDesc = description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (cleanTitle && cleanLink) {
      items.push({
        title: cleanTitle,
        link: cleanLink,
        description: cleanDesc.slice(0, 3000),
      });
    }
    if (items.length >= limit) break;
  }
  return items;
}

const FEEDS = [
  "https://careers.mitihani.co.tz/feed/",
  "https://careers.mitihani.co.tz/feed",
  "https://nectapastpapers.com/feed/",
  "https://nectapastpapers.com/jobs/feed/",
];

export async function runRssMethod() {
  let items: { title: string; link: string; description: string }[] = [];
  const errors: string[] = [];

  for (const feed of FEEDS) {
    try {
      const xml = await fetchText(feed);
      const parsed = parseRssItems(xml, 12);
      if (parsed.length) {
        items = items.concat(parsed);
      }
    } catch (e: any) {
      errors.push(`${feed}: ${e.message}`);
    }
  }

  // de-dupe by link
  const seen = new Set<string>();
  items = items.filter((it) => {
    if (seen.has(it.link)) return false;
    seen.add(it.link);
    return true;
  });

  if (items.length === 0) {
    throw new Error(
      `No RSS items found. ${errors.join(" | ") || "Feeds empty or blocked."}`
    );
  }

  const payload = items
    .slice(0, 12)
    .map(
      (it, i) =>
        `JOB ${i + 1}\nLink (MUST use as original_url): ${it.link}\nTitle: ${it.title}\nSummary: ${it.description}`
    )
    .join("\n\n---\n\n");

  const prompt = `Format these REAL RSS job items into AjiraHub vacancy JSON.

${LONG_STYLE_RULES}

- original_url MUST equal the Link given for each item.
- Long descriptions 180–350 words.
- source: Mitihani Careers or Necta Jobs based on domain.
- deadline: only if stated in feed/text; otherwise null. NEVER invent dates.

Return JSON array with:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline

${payload}`;

  const raw = await callGroq(
    prompt,
    "Return ONLY a valid JSON array. Preserve each original_url exactly."
  );
  const jobs = extractJsonArray(raw);

  return jobs.map((j, i) => ({
    ...j,
    original_url: items[i]?.link || j.original_url,
    source: String(items[i]?.link || "").includes("mitihani")
      ? "Mitihani Careers"
      : String(items[i]?.link || "").includes("necta")
        ? "Necta Jobs"
        : j.source || "RSS",
  }));
}
