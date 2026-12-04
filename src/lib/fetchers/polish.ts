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

export const LONG_STYLE_RULES =
  "Format EVERY job as clean plain text (NO markdown: no bold markers, no headings with #, no code fences).\n\n" +
  "DESCRIPTION structure (use blank lines between sections):\n" +
  "About the employer\n" +
  "Two to four sentences about the organisation in Tanzania.\n\n" +
  "Role overview\n" +
  "Two to three sentences on purpose of the role.\n\n" +
  "Key responsibilities\n" +
  "• duty one\n• duty two\n• duty three\n• duty four\n• duty five\n• duty six\n" +
  "(6–10 bullets, each on its own line starting with •)\n\n" +
  "REQUIREMENTS structure:\n" +
  "• requirement one\n• requirement two\n• requirement three\n• requirement four\n• requirement five\n• requirement six\n" +
  "(6–10 bullets only)\n\n" +
  "HOW_TO_APPLY structure:\n" +
  "Mode of Application\n" +
  "1. Step one\n2. Step two\n3. Step three\n" +
  "4. Submit before the deadline. Only shortlisted candidates will be contacted.\n\n" +
  "CONTENT RULES:\n" +
  "- description 180–350 words total.\n" +
  "- All fields must be STRINGS (never JSON arrays).\n" +
  "- Put portal URL only in original_url.\n" +
  "- application_email only if found in source.\n" +
  "- application_address: full multi-line block with line breaks if P.O. Box / office address exists.\n" +
  "- deadline: YYYY-MM-DD only if clearly stated; otherwise null (never invent).\n" +
  "- Never invent company names, emails, or addresses.\n";
