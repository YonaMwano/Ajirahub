/** Shared helpers to turn scraped/manual text into long professional job posts */

export function todayPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

export async function callGroq(prompt: string, system: string) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "openai/gpt-oss-120b",
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
      temperature: 0.35,
      max_tokens: 16000,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Groq ${res.status}: ${errText.slice(0, 400)}`);
  }

  const data = await res.json();
  return data.choices?.[0]?.message?.content || "";
}

export function extractJsonArray(text: string): any[] {
  if (!text) return [];
  let content = text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
    if (parsed?.jobs && Array.isArray(parsed.jobs)) return parsed.jobs;
    if (parsed?.data && Array.isArray(parsed.data)) return parsed.data;
    if (parsed && typeof parsed === "object" && parsed.title) return [parsed];
  } catch {}

  const start = content.indexOf("[");
  const end = content.lastIndexOf("]");
  if (start !== -1 && end > start) {
    try {
      return JSON.parse(content.slice(start, end + 1));
    } catch {}
  }

  // single object
  const oStart = content.indexOf("{");
  const oEnd = content.lastIndexOf("}");
  if (oStart !== -1 && oEnd > oStart) {
    try {
      const obj = JSON.parse(content.slice(oStart, oEnd + 1));
      if (obj?.title) return [obj];
    } catch {}
  }

  return [];
}

export const LONG_STYLE_RULES = `
Write LONG professional vacancy notices in the style of careers.mitihani.co.tz:

DESCRIPTION must be 180–350 words covering:
1) About the employer (2–4 sentences)
2) Role purpose and context (2–3 sentences)
3) Key duties / responsibilities (6–10 bullet points as plain text lines starting with •)
4) What success looks like (1–2 sentences)

REQUIREMENTS must list 6–10 bullets (education, experience, skills, soft skills, other).

HOW_TO_APPLY must use "Mode of Application" heading style with clear steps.
Do NOT dump raw URLs alone. Write: "Apply via the official careers portal" or "Send your CV by email to ..." and put the actual URL only in original_url field.

ALWAYS extract application contacts when present in the source:
- application_email: any careers@, hr@, recruitment@, or other apply email
- application_address: FULL multi-line postal / office block when the vacancy lists where to send hard copies. Prefer this formal style when available:

The Managing Director
Bank of India (T) Ltd
Maktaba Square Building
Azikiwe Street
P.O. Box 7581
Dar es Salaam, Tanzania

Keep line breaks in application_address (use \n between lines). Do not compress into one line.
- original_url: online application portal or vacancy page URL

Also put the same address under Mode of Application when relevant.
Never invent fake emails or addresses — only use what appears in the source (or a clearly matching employer HQ address only if the source implies hard-copy delivery there).
Never invent fake company names. Prefer real Tanzania employers.
Deadlines must be in the future.
`;
