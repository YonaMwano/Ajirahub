import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { isValidCompanyName } from "@/lib/utils";

const DEFAULT_PROMPT = `You are an expert Tanzania job aggregator.

Your task: Return ONLY real, high-quality current job openings available in Tanzania.

STRICT RULES (must follow):
1. NEVER use "Unknown Company", "N/A", "Company", "Employer", "Confidential", or empty company names.
2. Every job MUST have a real company name (examples: Vodacom Tanzania, CRDB Bank, NMB Bank, TIGO, Airtel Tanzania, Ministry of Health, UNDP Tanzania, World Vision Tanzania, DHL Tanzania, Equity Bank, Absa Bank, Precision Air, Tanzania Ports Authority, etc.).
3. Prefer jobs from these sources:
   - BrighterMonday Tanzania
   - ZoomTanzania / ZoomTanzania Jobs
   - Ajira Portal (government)
   - Official company career pages
4. Locations must be real Tanzanian places: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, Mbeya, Morogoro, Kilimanjaro, Tanga, Mtwara, or Remote.
5. original_url must look like a real job link (https://... from brightermonday.co.tz, zoomtanzania.com, ajira.go.tz, or company domain).
6. Include realistic salary in TZS when possible (e.g. "800,000 - 1,500,000 TZS" or "Negotiable").
7. Description should be 2-4 clear paragraphs. Requirements as bullet-style text.
8. Return between 10 and 18 jobs maximum.
9. Categories: IT, Bank, Health, Teaching, Driver, Government, NGO, Accounting, Marketing, Engineering, Customer Service, Logistics.

Return ONLY a valid JSON array. No markdown, no explanation, no extra text.

Example format of one job:
{
  "title": "Senior Software Developer",
  "company_name": "Vodacom Tanzania",
  "location": "Dar es Salaam, Tanzania",
  "region": "Dar es Salaam",
  "salary_text": "2,000,000 - 3,500,000 TZS",
  "description": "Full description here...",
  "requirements": "• Bachelor degree...\\n• 3+ years experience...",
  "how_to_apply": "Apply via the official link or send CV to careers@company.co.tz",
  "original_url": "https://www.brightermonday.co.tz/jobs/...",
  "source": "BrighterMonday",
  "category": "IT",
  "deadline": "2026-12-25"
}`;

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient();

  const { data: log } = await supabase
    .from("fetch_logs")
    .insert({ status: "running" })
    .select()
    .single();

  try {
    const { data: settings } = await supabase
      .from("settings")
      .select("ai_prompt")
      .eq("id", 1)
      .single();

    const userPrompt = settings?.ai_prompt?.trim() || DEFAULT_PROMPT;

    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-120b",
        messages: [
          {
            role: "system",
            content:
              "You are a precise JSON generator for Tanzania job listings. You never invent placeholder companies. You only return a pure JSON array of real-looking jobs with real company names. No markdown fences, no commentary.",
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        temperature: 0.35,
        max_tokens: 10000,
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      throw new Error(`Groq API error: ${errText}`);
    }

    const groqData = await groqRes.json();
    let content = groqData.choices?.[0]?.message?.content || "[]";

    // Clean markdown if model adds it
    content = content
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/g, "")
      .trim();

    let jobs: any[] = [];
    try {
      jobs = JSON.parse(content);
    } catch {
      const match = content.match(/\[[\s\S]*\]/);
      if (match) {
        try {
          jobs = JSON.parse(match[0]);
        } catch {
          jobs = [];
        }
      }
    }

    if (!Array.isArray(jobs)) jobs = [];

    // Hard filter: remove bad companies and incomplete jobs
    const cleaned = jobs.filter((j) => {
      if (!j || typeof j !== "object") return false;
      if (!j.title || String(j.title).trim().length < 3) return false;
      if (!isValidCompanyName(j.company_name)) return false;
      if (!j.location || String(j.location).trim().length < 2) return false;
      if (!j.description || String(j.description).trim().length < 30) return false;
      if (!j.original_url || !String(j.original_url).startsWith("http")) return false;
      return true;
    });

    // Check duplicates against existing published jobs
    const { data: existing } = await supabase
      .from("jobs")
      .select("title, company_name")
      .eq("status", "published");

    const existingSet = new Set(
      (existing || []).map(
        (j) => `${j.title.toLowerCase().trim()}|${j.company_name.toLowerCase().trim()}`
      )
    );

    const newJobs = cleaned
      .filter((j) => {
        const key = `${String(j.title).toLowerCase().trim()}|${String(j.company_name).toLowerCase().trim()}`;
        return !existingSet.has(key);
      })
      .map((j, i) => ({
        tempId: `temp-${Date.now()}-${i}`,
        title: String(j.title).trim(),
        company_name: String(j.company_name).trim(),
        location: String(j.location).trim(),
        region: j.region || String(j.location).split(",")[0].trim() || "Dar es Salaam",
        salary_text: j.salary_text || "Negotiable",
        description: String(j.description).trim(),
        requirements: j.requirements || "",
        how_to_apply: j.how_to_apply || "Apply through the original link provided.",
        original_url: String(j.original_url).trim(),
        source: j.source || "BrighterMonday",
        category: j.category || "Other",
        deadline: j.deadline || null,
      }));

    await supabase
      .from("fetch_logs")
      .update({
        status: "success",
        finished_at: new Date().toISOString(),
        jobs_found: jobs.length,
        jobs_new: newJobs.length,
        jobs_duplicates: cleaned.length - newJobs.length,
        details: {
          raw: jobs.length,
          after_quality_filter: cleaned.length,
          published_candidates: newJobs.length,
        },
      })
      .eq("id", log?.id);

    return NextResponse.json({
      jobs_found: jobs.length,
      jobs_new: newJobs.length,
      jobs_duplicates: Math.max(0, cleaned.length - newJobs.length),
      rejected_bad_company: jobs.length - cleaned.length,
      preview: newJobs,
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
      { error: err.message || "Fetch failed" },
      { status: 500 }
    );
  }
}
