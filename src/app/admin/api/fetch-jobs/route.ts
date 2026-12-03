import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";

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

    const prompt =
      settings?.ai_prompt ||
      `You are a job aggregator for Tanzania. 
Find the latest real job openings available in Tanzania right now.
Focus on: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, and Remote jobs.
Categories: IT, Banking, Health, Teaching, Driver, Government, NGO, Accounting, Marketing, Engineering.

Return ONLY a valid JSON array of jobs. Each job must have:
{
  "title": "Job Title",
  "company_name": "Company Name",
  "location": "City, Tanzania",
  "region": "Dar es Salaam",
  "salary_text": "500,000 - 800,000 TZS" or "Negotiable",
  "description": "Full job description (2-4 paragraphs)",
  "requirements": "Key requirements as bullet points",
  "how_to_apply": "How to apply instructions",
  "original_url": "https://example.com/job-link",
  "source": "ZoomTanzania" or "BrighterMonday" or "Ajira Portal" or "Company Website",
  "category": "IT" or "Bank" or "Health" etc,
  "deadline": "2026-12-20" or null
}

Return between 8 and 15 realistic current jobs. Make them high quality and realistic for the Tanzanian market.`;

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
              "You are a helpful assistant that returns only valid JSON arrays. Never add markdown, code fences, or explanations. Only the raw JSON array.",
          },
          { role: "user", content: prompt },
        ],
        temperature: 0.4,
        max_tokens: 8000,
      }),
    });

    if (!groqRes.ok) {
      const err = await groqRes.text();
      throw new Error(`Groq API error: ${err}`);
    }

    const groqData = await groqRes.json();
    let content = groqData.choices?.[0]?.message?.content || "[]";

    // Clean possible markdown
    content = content.replace(/```json\n?/gi, "").replace(/```\n?/g, "").trim();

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

    // Check duplicates
    const { data: existing } = await supabase
      .from("jobs")
      .select("title, company_name")
      .eq("status", "published");

    const existingSet = new Set(
      (existing || []).map(
        (j) => `${j.title.toLowerCase().trim()}|${j.company_name.toLowerCase().trim()}`
      )
    );

    const newJobs = jobs
      .filter((j) => {
        const key = `${(j.title || "").toLowerCase().trim()}|${(j.company_name || "").toLowerCase().trim()}`;
        return !existingSet.has(key);
      })
      .map((j, i) => ({
        ...j,
        tempId: `temp-${Date.now()}-${i}`,
        title: j.title || "Untitled Job",
        company_name: j.company_name || "Unknown Company",
        location: j.location || "Tanzania",
        region: j.region || j.location?.split(",")[0]?.trim() || "Dar es Salaam",
        source: j.source || "AI Fetched",
        category: j.category || "Other",
        description: j.description || "",
        requirements: j.requirements || "",
        how_to_apply: j.how_to_apply || "Apply via the original link.",
        original_url: j.original_url || "https://www.zoomtanzania.com",
        salary_text: j.salary_text || "Negotiable",
      }));

    if (log?.id) {
      await supabase
        .from("fetch_logs")
        .update({
          status: "success",
          finished_at: new Date().toISOString(),
          jobs_found: jobs.length,
          jobs_new: newJobs.length,
          jobs_duplicates: jobs.length - newJobs.length,
          details: { preview_count: newJobs.length },
        })
        .eq("id", log.id);
    }

    return NextResponse.json({
      jobs_found: jobs.length,
      jobs_new: newJobs.length,
      jobs_duplicates: jobs.length - newJobs.length,
      preview: newJobs,
    });
  } catch (err: any) {
    console.error(err);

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
