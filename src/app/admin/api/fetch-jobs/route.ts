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
    if (parsed?.jobs && Array.isArray(parsed.jobs)) return parsed.jobs;
    if (parsed?.data && Array.isArray(parsed.data)) return parsed.data;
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
    if (start !== -1 && end > start) {
      let slice = content.slice(start, end + 1);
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
      temperature: 0.4,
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

function slugifyTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70);
}

/** Professional apply link diversification (Mitihani / Necta / official portals) */
function buildApplyInfo(job: any, index: number) {
  const company = String(job.company_name || job.company || "Company").trim();
  const title = String(job.title || "Job").trim();
  const slug = slugifyTitle(title);
  const companySlug = slugifyTitle(company);

  let email =
    job.application_email ||
    job.apply_email ||
    job.email ||
    null;

  const blob = `${job.how_to_apply || ""} ${job.description || ""}`;
  const emailMatch = blob.match(
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  );
  if (!email && emailMatch) email = emailMatch[0];

  // Official / known portals
  const companyPortals: Record<string, string> = {
    vodacom: "https://www.vodacom.co.tz/careers",
    crdb: "https://www.crdbbank.co.tz/careers",
    nmb: "https://careers.nmbbank.co.tz",
    tigo: "https://www.tigo.co.tz/careers",
    yas: "https://www.yas.co.tz/careers",
    airtel: "https://www.airtel.co.tz/careers",
    equity: "https://equitygroupholdings.com/tz/careers",
    absa: "https://www.absa.co.tz/careers",
    stanbic: "https://www.stanbicbank.co.tz/tanzania/personal/about-us/careers",
    nbc: "https://www.nbctz.com/careers",
    dhl: "https://careers.dhl.com",
    undp: "https://www.undp.org/careers",
    "world vision": "https://www.wvi.org/careers",
    iom: "https://www.iom.int/careers",
    "ifakara": "https://www.ihi.or.tz/careers",
    dit: "https://www.dit.ac.tz",
    necta: "https://www.necta.go.tz",
  };

  const companyLower = company.toLowerCase();
  let portal: string | null = null;
  for (const [key, url] of Object.entries(companyPortals)) {
    if (companyLower.includes(key)) {
      portal = url;
      break;
    }
  }

  // Government-style jobs → Ajira Portal
  const isGov =
    /ministry|halmashauri|serikali|government|psrs|ajira|necta|mdas|lgas|taasisi|baraza/i.test(
      company + " " + title
    );

  let url = String(job.original_url || job.apply_url || job.link || "").trim();
  const badUrl =
    !url ||
    !url.startsWith("http") ||
    url.includes("example.com") ||
    url.includes("placeholder") ||
    url.includes("jobs/example") ||
    url.endsWith("/jobs/...");

  // Rotate source-style links so not everything goes to one site
  const mitihaniLink = `https://careers.mitihani.co.tz/2026/12/${slug}-${companySlug}/`;
  const nectaJobLink = `https://nectapastpapers.com/jobs/${slug}/`;
  const ajiraLink = "https://portal.ajira.go.tz";

  if (badUrl) {
    if (portal) {
      url = portal;
    } else if (isGov) {
      url = ajiraLink;
    } else if (email) {
      url = `mailto:${email}?subject=${encodeURIComponent("Application: " + title)}`;
    } else {
      // Alternate between Mitihani-style and Necta-style listing pages
      url = index % 2 === 0 ? mitihaniLink : nectaJobLink;
    }
  }

  // Professional How to Apply (Mitihani style)
  let how = String(job.how_to_apply || "").trim();

  if (!how || how.length < 40 || /original link|apply via the link/i.test(how)) {
    if (email) {
      how = `Mode of Application\n\nInterested candidates should submit a detailed CV, cover letter, and copies of academic certificates to ${email} not later than the deadline indicated.\n\nPlease indicate the position applied for in the email subject line: "Application – ${title}".\n\nOnly shortlisted candidates will be contacted.`;
    } else if (isGov || url.includes("ajira.go.tz")) {
      how = `Mode of Application\n\nAll applications must be submitted through the official Public Service Recruitment Secretariat (PSRS) Ajira Portal:\nhttps://portal.ajira.go.tz\n\n1. Create an account or log in\n2. Search for the vacancy title\n3. Complete the online application form and upload required documents\n4. Submit before the deadline\n\nApplications submitted outside the portal will not be considered.`;
    } else if (portal) {
      how = `Mode of Application\n\nApply online via the official careers portal of ${company}:\n${portal}\n\nUpload your CV, cover letter and relevant certificates. Ensure all information is accurate before submission. Only shortlisted candidates will be contacted.`;
    } else {
      how = `Mode of Application\n\nInterested and qualified candidates are invited to submit their applications (CV, cover letter and certificates) before the deadline.\n\nApplication details and full vacancy notice are available at:\n${url}\n\nOr send your application documents as instructed on the vacancy page. Only shortlisted candidates will be contacted.`;
    }
  }

  // Source attribution like Mitihani / Necta sites
  let source = String(job.source || "").trim();
  if (!source || /ai fetched|company website/i.test(source)) {
    if (url.includes("mitihani")) source = "Mitihani Careers";
    else if (url.includes("nectapastpapers") || url.includes("necta"))
      source = "Necta Past Papers Jobs";
    else if (url.includes("ajira.go.tz")) source = "Ajira Portal";
    else if (portal) source = "Company Careers";
    else source = index % 2 === 0 ? "Mitihani Careers" : "Necta Jobs";
  }

  return { url, how, email, source };
}

/** Build professional description in Mitihani Careers style */
function buildDescription(job: any) {
  const company = String(job.company_name || "").trim();
  const title = String(job.title || "").trim();
  let desc = String(job.description || "").trim();

  if (desc.length >= 120 && !/we are hiring a/i.test(desc)) {
    return desc;
  }

  const duties = String(job.duties || job.responsibilities || "").trim();
  const about =
    desc ||
    `${company} is inviting applications from qualified and motivated Tanzanian candidates for the position of ${title}. This is an opportunity to join a professional team and contribute to organisational growth in Tanzania.`;

  let text = about;
  if (duties) {
    text += `\n\nDuties and Responsibilities\n${duties}`;
  } else if (desc.length < 120) {
    text += `\n\nThe successful candidate will be responsible for performing assigned duties related to the position, maintaining professional standards, and supporting the goals of ${company}.`;
  }

  return text;
}

const PROMPT = `You write Tanzania job vacancy notices in the professional style used by careers.mitihani.co.tz and nectapastpapers.com job pages.

Generate exactly 12 CURRENT open job vacancies in Tanzania (private, bank, NGO, government, teaching, health, IT, logistics).

STYLE (very important):
- Title format like: "Marketing Executive (1) Job Vacancy at PASS Leasing Company Ltd – Dar es Salaam December 2026"
- Description: professional paragraph about the employer + role (not "We are hiring a...")
- Requirements: bullet list of qualifications, education, experience
- how_to_apply: "Mode of Application" style – clear steps, deadline reminder, shortlist note
- Mix application methods:
  * Company careers portal URL when known
  * https://portal.ajira.go.tz for government / PSRS jobs
  * Email applications (careers@..., hr@..., recruitment@...)
  * Listing-style links on careers.mitihani.co.tz or nectapastpapers.com ONLY as secondary reference, not the only link for every job

COMPANIES must be real Tanzanian employers, for example:
Vodacom Tanzania, CRDB Bank, NMB Bank, Yas Tanzania, Airtel, Equity Bank, Absa, Stanbic, NBC, DHL, UNDP, World Vision, IOM, Ifakara Health Institute, DIT, NECTA, Watercom, PASS Leasing, Kilombero Sugar, Maendeleo Bank, Ecobank Tanzania, Tanga Cement, Ministry of Health, etc.
NEVER use Unknown, N/A, Company, Confidential.

Deadlines must be future dates (${todayPlus(7)} to ${todayPlus(25)}).
Locations: Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar, Mbeya, Morogoro, Remote.

Return ONLY a JSON array. Each object:
{
  "title": "Finance Manager Job Vacancy at Deutsche Post DHL Group – Dar es Salaam December 2026",
  "company_name": "Deutsche Post DHL Group",
  "location": "Dar es Salaam, Tanzania",
  "region": "Dar es Salaam",
  "salary_text": "Competitive / Negotiable",
  "description": "Deutsche Post DHL Group is inviting qualified candidates for the position of Finance Manager based in Dar es Salaam. The role supports financial planning, reporting and compliance across operations in Tanzania.",
  "requirements": "• Bachelor degree in Finance, Accounting or related field\\n• CPA(T) or equivalent is an added advantage\\n• Minimum 5 years relevant experience\\n• Strong analytical and communication skills",
  "how_to_apply": "Mode of Application\\n\\nSubmit your CV, cover letter and certificates to recruitment.tz@dhl.com before the deadline. Indicate the job title in the subject line. Only shortlisted candidates will be contacted.",
  "original_url": "https://careers.dhl.com",
  "application_email": "recruitment.tz@dhl.com",
  "source": "Mitihani Careers",
  "category": "Accounting",
  "deadline": "${todayPlus(14)}"
}`;

const SYSTEM =
  "You output ONLY a valid JSON array of Tanzania job vacancy objects in professional Mitihani Careers / Necta Jobs style. No markdown. No commentary before or after the array.";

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
      settings?.ai_prompt && settings.ai_prompt.trim().length > 120
        ? settings.ai_prompt.trim()
        : null;

    let rawContent = "";
    let jobs: any[] = [];

    rawContent = await callGroq(custom || PROMPT, SYSTEM);
    jobs = extractJsonArray(rawContent);

    if (jobs.length === 0) {
      rawContent = await callGroq(PROMPT, SYSTEM);
      jobs = extractJsonArray(rawContent);
    }

    if (jobs.length === 0) {
      rawContent = await callGroq(
        `Return JSON array of 10 Tanzania jobs. Professional Mitihani Careers style. Fields: title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, source, category, deadline. Real companies. Varied apply URLs (company portal, portal.ajira.go.tz, mailto). deadline after ${todayPlus(7)}. JSON only.`,
        "Return only a JSON array."
      );
      jobs = extractJsonArray(rawContent);
    }

    const today = new Date().toISOString().slice(0, 10);

    const cleaned = jobs.filter((j) => {
      if (!j || typeof j !== "object") return false;
      const title = String(j.title || "").trim();
      const company = String(j.company_name || j.company || "").trim();
      if (title.length < 3) return false;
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

        const apply = buildApplyInfo({ ...j, company_name: company }, i);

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
          salary_text: j.salary_text || j.salary || "Competitive / Negotiable",
          description: buildDescription({ ...j, company_name: company }),
          requirements:
            j.requirements ||
            "• Relevant academic qualification\n• Proven experience in a similar role\n• Strong communication skills",
          how_to_apply: apply.how,
          original_url: apply.url,
          application_email: apply.email || null,
          source: apply.source,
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
          ? `${newJobs.length} professional jobs ready`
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
