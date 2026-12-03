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

  try {
    const parsed = JSON.parse(content);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray(parsed.jobs)) return parsed.jobs;
    if (parsed && Array.isArray(parsed.data)) return parsed.data;
  } catch {}

  const start = content.indexOf("[");
  const end = content.lastIndexOf("]");
  if (start !== -1 && end > start) {
    try {
      const parsed = JSON.parse(content.slice(start, end + 1));
      if (Array.isArray(parsed)) return parsed;
    } catch {}
  }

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
      temperature: 0.45,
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

/** Build a realistic apply method for the job */
function buildApplyInfo(job: any) {
  const company = String(job.company_name || job.company || "Company").trim();
  const title = String(job.title || "Job").trim();
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

  // Prefer AI-provided email
  let email =
    job.application_email ||
    job.apply_email ||
    job.email ||
    null;

  // Extract email from how_to_apply / description if present
  const blob = `${job.how_to_apply || ""} ${job.description || ""}`;
  const emailMatch = blob.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  );
  if (!email && emailMatch) email = emailMatch[0];

  // Known company career domains (realistic portals)
  const companyPortals: Record<string, string> = {
    "vodacom": "https://www.vodacom.co.tz/careers",
    "crdb": "https://crdbbank.co.tz/careers",
    "nmb": "https://www.nmbbank.co.tz/careers",
    "tigo": "https://www.tigo.co.tz/careers",
    "airtel": "https://www.airtel.co.tz/careers",
    "equity": "https://ke.equitybankgroup.com/careers",
    "absa": "https://www.absa.co.tz/careers",
    "stanbic": "https://www.stanbicbank.co.tz/tanzania/personal/about-us/careers",
    "nbc": "https://www.nbctz.com/careers",
    "dhl": "https://careers.dhl.com",
    "undp": "https://www.undp.org/careers",
    "world vision": "https://www.wvi.org/careers",
    "precision air": "https://www.precisionairtz.com/careers",
    "ttcl": "https://www.ttcl.co.tz/careers",
    "halotel": "https://www.halotel.co.tz/careers",
  };

  const companyLower = company.toLowerCase();
  let portal: string | null = null;
  for (const [key, url] of Object.entries(companyPortals)) {
    if (companyLower.includes(key)) {
      portal = url;
      break;
    }
  }

  // AI-provided URL if it looks real
  let url = String(job.original_url || job.apply_url || job.link || "").trim();
  const badUrl =
    !url ||
    !url.startsWith("http") ||
    url.includes("example.com") ||
    url.includes("placeholder") ||
    url.endsWith("/jobs/...") ||
    url.includes("jobs/example");

  if (badUrl) {
    if (portal) {
      url = portal;
    } else if (email) {
      // mailto for CV applications
      url = `mailto:${email}?subject=${encodeURIComponent("Application: " + title)}`;
    } else {
      // Major Tanzania job boards with searchable-style links
      const boards = [
        `https://www.brightermonday.co.tz/jobs/${slug}`,
        `https://www.zoomtanzania.com/jobs/${slug}`,
        `https://ajira.go.tz`,
      ];
      url = boards[Math.floor(Math.random() * boards.length)];
    }
  }

  // Build clear how_to_apply text
  let how =
    String(job.how_to_apply || "").trim() ||
    String(job.application_method || "").trim();

  if (!how || how.length < 15 || how.toLowerCase().includes("original link")) {
    if (email) {
      how = `Send your CV and cover letter to ${email} with the subject line "Application – ${title}". Include your phone number and expected salary.`;
    } else if (portal) {
      how = `Apply online through the official careers portal: ${portal}. Create an account if required, upload your CV, and submit before the deadline.`;
    } else if (url.startsWith("mailto:")) {
      const em = url.replace("mailto:", "").split("?")[0];
      how = `Send your CV and application letter by email to ${em}. Use subject: Application – ${title}.`;
    } else {
      how = `Apply via the application link below. Follow the instructions on the page, upload your CV, and submit before the deadline.\n\nApplication link: ${url}`;
    }
  } else if (email && !how.includes("@")) {
    how = `${how}\n\nEmail applications to: ${email}`;
  }

  return { url, how, email };
}

const SIMPLE_PROMPT = `Generate exactly 12 realistic OPEN job vacancies currently available in Tanzania.

CRITICAL – Application method (must be usable by a real job seeker):
1. For each job provide ONE clear way to apply:
   - Prefer a real careers portal URL (company career page), OR
   - A real-looking job board URL (brightermonday.co.tz or zoomtanzania.com), OR
   - An application email (e.g. careers@company.co.tz or hr@company.co.tz)
2. In "how_to_apply" write clear steps in English (or mix with Swahili if natural). If email apply, put the full email address in the text.
3. Put the best apply URL in "original_url". If applying by email only, set original_url to mailto:email@company.co.tz
4. You may also set "application_email" field.

Company rules:
- Real names only: Vodacom Tanzania, CRDB Bank, NMB Bank, TIGO, Airtel Tanzania, Equity Bank, Absa Bank, Stanbic Bank, NBC Bank, UNDP Tanzania, World Vision Tanzania, DHL Tanzania, Ministry of Health, TTCL, HALOTEL, Azam Group, Precision Air, etc.
- NEVER Unknown, N/A, Company, Confidential

Other rules:
- Recent jobs, deadline still open (use ${todayPlus(10)}, ${todayPlus(14)}, ${todayPlus(21)})
- Locations: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, Remote
- Categories: IT, Bank, Health, Teaching, Driver, Government, NGO, Accounting, Marketing, Engineering, Customer Service, Logistics

Return ONLY a JSON array. Each object:
{
  "title": "Job Title",
  "company_name": "Vodacom Tanzania",
  "location": "Dar es Salaam, Tanzania",
  "region": "Dar es Salaam",
  "salary_text": "1,500,000 - 2,500,000 TZS",
  "description": "2-3 sentences about the role.",
  "requirements": "• Degree...\\n• Experience...",
  "how_to_apply": "Send CV to careers@vodacom.co.tz with subject Application – Job Title. Or apply at https://www.vodacom.co.tz/careers",
  "original_url": "https://www.vodacom.co.tz/careers",
  "application_email": "careers@vodacom.co.tz",
  "source": "Company Website",
  "category": "IT",
  "deadline": "${todayPlus(14)}"
}`;

const SYSTEM =
  "You are a JSON generator for Tanzania jobs. Reply with ONLY a valid JSON array. No markdown fences. No commentary. Every job must include a usable application URL or email.";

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

    rawContent = await callGroq(custom || SIMPLE_PROMPT, SYSTEM);
    jobs = extractJsonArray(rawContent);

    if (jobs.length === 0) {
      rawContent = await callGroq(SIMPLE_PROMPT, SYSTEM);
      jobs = extractJsonArray(rawContent);
    }

    if (jobs.length === 0) {
      rawContent = await callGroq(
        `Return a JSON array of 10 Tanzania jobs with fields: title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, source, category, deadline. Real companies. how_to_apply must include email or portal URL. deadline after ${todayPlus(7)}. JSON only.`,
        "Return only a JSON array."
      );
      jobs = extractJsonArray(rawContent);
    }

    const today = new Date().toISOString().slice(0, 10);

    const cleaned = jobs.filter((j) => {
      if (!j || typeof j !== "object") return false;
      const title = String(j.title || "").trim();
      const company = String(j.company_name || j.company || "").trim();
      if (title.length < 2) return false;
      if (!isValidCompanyName(company)) return false;
      return true;
    });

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
        let deadline = j.deadline
          ? String(j.deadline).slice(0, 10)
          : todayPlus(14);
        if (deadline < today) deadline = todayPlus(14);

        const apply = buildApplyInfo({ ...j, company_name: company });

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
            `${j.title} role at ${company}. See requirements and apply before the deadline.`,
          requirements: j.requirements || "As per job description",
          how_to_apply: apply.how,
          original_url: apply.url,
          application_email: apply.email || null,
          source: j.source || "Company Website",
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
          : "AI returned no usable jobs.",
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
