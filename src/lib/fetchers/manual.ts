import { callGroq, extractJsonArray, LONG_STYLE_RULES, todayPlus } from "./polish";

export async function runManualMethod(input: {
  text?: string;
  url?: string;
}) {
  const text = (input.text || "").trim();
  const url = (input.url || "").trim();

  if (!text && !url) {
    throw new Error("Paste job text or a vacancy URL.");
  }

  let pageText = text;
  let pageUrl = url;

  if (url) {
    try {
      const res = await fetch(url, {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; AjiraHubBot/1.0)",
        },
      });
      if (res.ok) {
        const html = await res.text();
        pageText =
          (text ? text + "\n\n" : "") +
          html
            .replace(/<script[\s\S]*?<\/script>/gi, " ")
            .replace(/<style[\s\S]*?<\/style>/gi, " ")
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 7000);
        pageUrl = url;
      }
    } catch {
      // use pasted text only
    }
  }

  const prompt = `Turn the following raw vacancy content into ONE professional AjiraHub job object (JSON).

${LONG_STYLE_RULES}

- description: 180–350 words, Mitihani Careers style
- If a source URL is given, set original_url to it exactly: ${pageUrl || "(none)"}
- Extract application email if present
- deadline: only if stated in the pasted text; otherwise null. NEVER invent dates
- how_to_apply: Mode of Application with steps; do not only paste a bare URL

Raw content:
${pageText.slice(0, 6500)}

Return a JSON array with a single object:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline`;

  const raw = await callGroq(
    prompt,
    "Return ONLY a JSON array with one job object."
  );
  const jobs = extractJsonArray(raw);
  if (!jobs.length) throw new Error("AI could not format this vacancy. Try more text.");

  return jobs.map((j) => ({
    ...j,
    original_url: pageUrl || j.original_url,
    source: j.source || "Manual",
  }));
}
