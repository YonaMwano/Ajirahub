import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { isValidCompanyName } from "@/lib/utils";

function todayPlusDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

const DEFAULT_PROMPT = `You are an expert Tanzania job aggregator with knowledge of current openings.

Return ONLY a pure JSON array of real, currently open job openings in Tanzania.

STRICT RULES:
1. NEVER use company names like: Unknown, Unknown Company, N/A, NA, Company, Employer, Confidential, Private, TBD, None, or empty.
2. Every job MUST have a real Tanzanian company name (examples: Vodacom Tanzania, CRDB Bank, NMB Bank, TIGO, Airtel Tanzania, Ministry of Health, UNDP Tanzania, World Vision Tanzania, DHL Tanzania, Equity Bank Tanzania, Absa Bank Tanzania, Precision Air, Tanzania Ports Authority, Stanbic Bank, Azam Group, Bakhresa Group, NBC Bank, TPB Bank, TTCL, HALOTEL, etc.).
3. Focus on jobs posted in the LAST 7 DAYS that are STILL OPEN (deadline has not passed).
4. Deadline must be today or a future date (e.g. ${todayPlusDays(7)}, ${todayPlusDays(14)}, ${todayPlusDays(21)}).
5. Locations: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, Mbeya, Morogoro, Kilimanjaro, Tanga, Mtwara, or Remote.
6. original_url must start with https:// and look real (brightermonday.co.tz, zoomtanzania.com, ajira.go.tz, or company domain).
7. salary_text in TZS when possible, or "Negotiable".
8. description at least 2 short paragraphs. requirements as bullet text.
9. Return 12 to 18 jobs.
10. Categories: IT, Bank, Health, Teaching, Driver, Government, NGO, Accounting, Marketing, Engineering, Customer Service, Logistics.

Return ONLY the JSON array. No markdown, no explanation.

Each object:
{
  "title": "Job Title",
  "company_name": "Real Company Name",
  "location": "Dar es Salaam, Tanzania",
  "region": "Dar es Salaam",
  "salary_text": "800,000 - 1,500,000 TZS",
  "description": "About the role...",
  "requirements": "• Degree...\\n• Experience...",
  "how_to_apply": "Apply via the original link.",
  "original_url": "https://www.brightermonday.co.tz/jobs/example",
  "source": "BrighterMonday",
  "category": "IT",
  "deadline": "${todayPlusDays(14)}"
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

    // Always use strong default if settings prompt is empty or too short
    const userPrompt =
      settings?.ai_prompt && settings.ai_prompt.trim().length > 80
        ? settings.ai_prompt.trim()
        : DEFAULT_PROMPT;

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
              "You return ONLY a valid JSON array of Tanzania job objects. No markdown code fences. No commentary before or after the array. Every company_name must be a real organization name.",
          },
          {
            role: "user",
            content: userPrompt,
          },
        ],
        temperature: 0.45,
        max_tokens: 12000,
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      throw new Error(`Groq API error (${groqRes.status}): ${errText.slice(0, 300)}`);
    }

    const groqData = await groqRes.json();
    let content = groqData.choices?.[0]?.message?.content || "[]";

    // Strip markdown fences and common wrappers
    content = content
      .replace(/```json\s*/gi, "")
      .replace(/```\s*/g, "")
      .replace(/^\s*json\s*/i, "")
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

    const today = new Date().toISOString().slice(0, 10);

    // Quality filter – keep real companies, valid links, open deadlines
    const cleaned = jobs.filter((j) => {
      if (!j || typeof j !== "object") return false;
      if (!j.title || String(j.title).trim().length < 3) return false;
      if (!isValidCompanyName(j.company_name)) return false;
      if (!j.location || String(j.location).trim().length < 2) return false;
      if (!j.description || String(j.description).trim().length < 20) return false;

      const url = String(j.original_url || "").trim();
      if (!url.startsWith("http")) return false;

      // If deadline exists and is in the past → skip
      if (j.deadline) {
        const dl = String(j.deadline).slice(0, 10);
        if (dl < today) return false;
      }

      return true;
    });

    // Duplicates against published jobs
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
        const key = `${String(j.title).toLowerCase().trim()}|${String(j.company_name).toLowerCase().trim()}`;
        return !existingSet.has(key);
      })
      .map((j, i) => {
        // Ensure deadline is future if missing
        let deadline = j.deadline ? String(j.deadline).slice(0, 10) : null;
        if (!deadline || deadline < today) {
          deadline = todayPlusDays(14);
        }

        return {
          tempId: `temp-${Date.now()}-${i}`,
          title: String(j.title).trim(),
          company_name: String(j.company_name).trim(),
          location: String(j.location).trim(),
          region:
            j.region ||
            String(j.location).split(",")[0].trim() ||
            "Dar es Salaam",
          salary_text: j.salary_text || "Negotiable",
          description: String(j.description).trim(),
          requirements: j.requirements || "",
          how_to_apply:
            j.how_to_apply || "Apply through the original link provided.",
          original_url: String(j.original_url).trim(),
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
          after_quality_filter: cleaned.length,
          published_candidates: newJobs.length,
          rejected_bad_company: jobs.length - cleaned.length,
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
      message:
        newJobs.length === 0
          ? "No new jobs after filters. Try again or check Groq response."
          : `${newJobs.length} new jobs ready to publish.`,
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
