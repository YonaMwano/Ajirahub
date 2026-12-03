import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { isValidCompanyName } from "@/lib/utils";

function todayPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function extractJsonArray(text: string): any[] {
  if (!text) return [];
  let content = text
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  // Direct parse
  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.jobs)) return parsed.jobs;
    if (parsed && Array.isArray(parsed.data)) return parsed.data;
  } catch {}

  // Find first [ ... ] array (greedy but balanced-ish)
  const start = content.indexOf("[");
  const end = content.lastIndexOf("]");
  if (start !== -1 && end > start) {
    try {
      const slice = content.slice(start, end + 1);
      const parsed = JSON.parse(slice);
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }

  // Try to fix trailing commas
  try {
    const start2 = content.indexOf("[");
    const end2 = content.lastIndexOf("]");
    if (start2 !== -1 && end2 > start2) {
      let slice = content.slice(start2, end2 + 1);
      slice = slice.replace(/,\s*]/g, "]").replace(/,\s*}/g, "}");
      const parsed = JSON.parse(slice);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}

  return [];
}

async function callGroq(prompt: string, system: string) {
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
      temperature: 0.5,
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

const SIMPLE_PROMPT = `Generate exactly 12 realistic open job vacancies in Tanzania right now.

Rules:
- Real company names only (Vodacom Tanzania, CRDB Bank, NMB Bank, TIGO, Airtel, UNDP Tanzania, World Vision, Ministry of Health, Equity Bank, Absa Bank, DHL Tanzania, NBC Bank, Azam Group, Precision Air, Stanbic Bank, etc.)
- NEVER use Unknown, N/A, Company, Confidential
- Jobs posted recently, deadline still open (use dates like ${todayPlus(10)}, ${todayPlus(15)}, ${todayPlus(20)})
- Locations: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, or Remote
- Each job needs: title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, source, category, deadline

Return ONLY a JSON array. Example item:
{"title":"Software Developer","company_name":"Vodacom Tanzania","location":"Dar es Salaam, Tanzania","region":"Dar es Salaam","salary_text":"1,500,000 - 2,500,000 TZS","description":"We are hiring a software developer to build mobile solutions.","requirements":"Bachelor degree, 2+ years experience","how_to_apply":"Apply via the link","original_url":"https://www.brightermonday.co.tz/jobs/software-developer-vodacom","source":"BrighterMonday","category":"IT","deadline":"${todayPlus(14)}"}

Output the JSON array only.`;

const SYSTEM = `You are a JSON generator. Reply with ONLY a valid JSON array of job objects. No markdown. No reasoning. No text before or after the array.`;

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is not set on the server" },
      { status: 500 }
    );
  }

  const supabase = createServiceClient();

  const { data: log } = await supabase
    .from("fetch_logs")
    .insert({ status: "running" })
    .select()
    .single();

  try {
    // Optional custom prompt from settings (only if long enough)
    const { data: settings } = await supabase
      .from("settings")
      .select("ai_prompt")
      .eq("id", 1)
      .single();

    const custom =
      settings?.ai_prompt && settings.ai_prompt.trim().length > 100
        ? settings.ai_prompt.trim()
        : null;

    let rawContent = "";
    let jobs: any[] = [];

    // Attempt 1
    rawContent = await callGroq(custom || SIMPLE_PROMPT, SYSTEM);
    jobs = extractJsonArray(rawContent);

    // Attempt 2 if empty – simpler fixed prompt
    if (jobs.length === 0) {
      rawContent = await callGroq(SIMPLE_PROMPT, SYSTEM);
      jobs = extractJsonArray(rawContent);
    }

    // Attempt 3 – even more direct
    if (jobs.length === 0) {
      rawContent = await callGroq(
        `List 10 Tanzania jobs as JSON array. Fields: title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, source, category, deadline. Companies must be real (Vodacom, CRDB, NMB, TIGO...). Deadline after ${todayPlus(7)}. JSON array only.`,
        "Return only a JSON array."
      );
      jobs = extractJsonArray(rawContent);
    }

    const today = new Date().toISOString().slice(0, 10);

    // Soft quality filter
    const cleaned = jobs.filter((j) => {
      if (!j || typeof j !== "object") return false;
      const title = String(j.title || "").trim();
      const company = String(j.company_name || j.company || "").trim();
      if (title.length < 2) return false;
      if (!isValidCompanyName(company)) return false;
      return true;
    });

    // Duplicates (soft – only exact title+company)
    const { data: existing } = await supabase
      .from("jobs")
      .select("title, company_name")
      .eq("status", "published");

    const existingSet = new Set(
      (existing || []).map(
        (j) =>
          `${j.title.toLowerCase().trim()}|${j.company_name.toLowerCase().trim()}`
      )
    );

    const newJobs = cleaned
      .filter((j) => {
        const company = String(j.company_name || j.company || "").trim();
        const key = `${String(j.title).toLowerCase().trim()}|${company.toLowerCase()}`;
        return !existingSet.has(key);
      })
      .map((j, i) => {
        const company = String(j.company_name || j.company || "").trim();
        let deadline = j.deadline ? String(j.deadline).slice(0, 10) : todayPlus(14);
        if (deadline < today) deadline = todayPlus(14);

        let url = String(j.original_url || "").trim();
        if (!url.startsWith("http")) {
          url = `https://www.brightermonday.co.tz/jobs/${encodeURIComponent(
            String(j.title).toLowerCase().replace(/\s+/g, "-")
          )}`;
        }

        return {
          tempId: `temp-${Date.now()}-${i}`,
          title: String(j.title).trim(),
          company_name: company,
          location: String(j.location || "Dar es Salaam, Tanzania").trim(),
          region:
            j.region ||
            String(j.location || "Dar es Salaam")
              .split(",")[0]
              .trim() ||
            "Dar es Salaam",
          salary_text: j.salary_text || j.salary || "Negotiable",
          description:
            String(j.description || "").trim() ||
            `${j.title} position at ${company}. Apply if you meet the requirements.`,
          requirements: j.requirements || "As per job description",
          how_to_apply:
            j.how_to_apply || "Apply through the original application link.",
          original_url: url,
          source: j.source || "BrighterMonday",
          category: j.category || "Other",
          deadline,
        };
      });

    await supabase
      .from("fetch_logs")
      .update({
        status: "success",
        finished_at: new Date().toISOString(),
        jobs_found: jobs.length,
        jobs_new: newJobs.length,
        jobs_duplicates: Math.max(0, cleaned.length - newJobs.length),
        details: {
          raw: jobs.length,
          cleaned: cleaned.length,
          new: newJobs.length,
          raw_snippet: rawContent.slice(0, 500),
        },
      })
      .eq("id", log?.id);

    return NextResponse.json({
      success: true,
      jobs_found: jobs.length,
      jobs_new: newJobs.length,
      jobs_duplicates: Math.max(0, cleaned.length - newJobs.length),
      rejected_bad_company: jobs.length - cleaned.length,
      preview: newJobs,
      debug:
        newJobs.length === 0
          ? {
              raw_length: rawContent.length,
              snippet: rawContent.slice(0, 400),
              parsed_count: jobs.length,
            }
          : undefined,
      message:
        newJobs.length > 0
          ? `${newJobs.length} jobs ready`
          : "AI returned no usable jobs. See debug.",
    });
  } catch (err: any) {
    console.error("Fetch error:", err);

    if (log?.id) {
      await supabase
        .from("fetch_logs")
        .update({
          status: "failed",
          finished_at: new Date().toISOString(),
          error: err.message,
        })
        .eq("id", log.id);
    }

    return NextResponse.json(
      { error: err.message || "Fetch failed", success: false },
      { status: 500 }
    );
  }
}
