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
Format EVERY job as clean plain text (NO markdown: no **, no #, no ```).

DESCRIPTION structure (use blank lines between sections):
About the employer
Two to four sentences about the organisation in Tanzania.

Role overview
Two to three sentences on purpose of the role.

Key responsibilities
• duty one
• duty two
• duty three
• duty four
• duty five
• duty six
(6–10 bullets, each on its own line starting with •)

REQUIREMENTS structure:
• requirement one
• requirement two
• requirement three
• requirement four
• requirement five
• requirement six
(6–10 bullets only — no intro paragraph unless needed)

HOW_TO_APPLY structure:
Mode of Application
1. Step one
2. Step two
3. Step three
4. Submit before the deadline. Only shortlisted candidates will be contacted.

CONTENT RULES:
- description 180–350 words total.
- All fields must be STRINGS (never JSON arrays).
- Put portal URL only in original_url.
- application_email only if found in source.
- application_address: full multi-line block with \n if P.O. Box / office address exists.
- deadline: YYYY-MM-DD only if clearly stated; otherwise null (never invent).
- Never invent company names, emails, or addresses.
`;
