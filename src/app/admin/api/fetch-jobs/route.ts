import { NextRequest, NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { getAdminSession } from "@/lib/auth";
import { isValidCompanyName, stripAiMarkdown, arrangeJobText, normalizeCategory, asText, parseDeadlineFromText } from "@/lib/utils";
// parseDeadlineFromText used below
import {
  isBlockedApplyUrl,
  isUsefulApplyUrl,
  stripBlockedUrlsFromText,
  pickPrimaryApplyUrl,
} from "@/lib/apply-url";
import { runScrapeMethod } from "@/lib/fetchers/scrape";
import { runRssMethod } from "@/lib/fetchers/rss";
import { runManualMethod } from "@/lib/fetchers/manual";
import { runAiGenerateMethod } from "@/lib/fetchers/ai-generate";

function normalizeJobs(jobs: any[]) {
  const today = new Date().toISOString().slice(0, 10);

  return jobs
    .filter((j) => {
      if (!j || typeof j !== "object") return false;
      const title = String(j.title || "").trim();
      const company = String(j.company_name || j.company || "").trim();
      if (title.length < 3) return false;
      if (!isValidCompanyName(company)) return false;
      return true;
    })
    .map((j, i) => {
      const company = String(j.company_name || j.company || "").trim();
      // Real future deadline only — never invent "14 days"
      let deadline: string | null = null;
      if (j.deadline) {
        const d = String(j.deadline).slice(0, 10);
        if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d >= today) {
          deadline = d;
        }
      }
      if (!deadline) {
        deadline = parseDeadlineFromText(
          `${j.deadline || ""} ${j.how_to_apply || ""} ${j.description || ""} ${j.requirements || ""}`
        );
      }

      const blob = `${j.how_to_apply || ""} ${j.description || ""} ${j.requirements || ""}`;
      const email =
        j.application_email ||
        j.apply_email ||
        j.email ||
        (blob.match(
          /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
        ) || [])[0] ||
        null;

      const httpLinks = Array.from(
        blob.matchAll(/https?:\/\/[^\s<>"'\]]+/gi)
      )
        .map((m) => m[0].replace(/[.,);]+$/, ""))
        .filter((u) => isUsefulApplyUrl(u));

      let url = pickPrimaryApplyUrl(
        [
          { label: "field", url: String(j.original_url || "").trim() },
          ...httpLinks.map((u) => ({ label: "body", url: u })),
        ].filter((l) => l.url),
        email ? [String(email)] : [],
        null
      );

      if (isBlockedApplyUrl(url)) {
        url = email
          ? `mailto:${email}?subject=${encodeURIComponent("Application: " + (j.title || ""))}`
          : "https://portal.ajira.go.tz";
      }

      // Physical / postal application address (keep multi-line blocks)
      let address =
        j.application_address ||
        j.apply_address ||
        j.postal_address ||
        j.address ||
        null;
      if (!address) {
        // Formal block: title line + company + P.O. Box
        const block = blob.match(
          /((?:The\s+)?(?:Managing\s+Director|Human\s+Resources?\s+Manager|Chief\s+Executive|Director|HR\s+Manager|Recruitment)[^\n]*\n[\s\S]{10,220}?P\.?\s*O\.?\s*Box[^\n]+(?:\n[^\n]{3,60}){0,3})/i
        );
        const boxOnly = blob.match(
          /P\.?\s*O\.?\s*Box\s*[\d\w\/\-]+[^\n]*(?:\n[^\n]{3,80}){0,2}/i
        );
        address = (block && block[1]) || (boxOnly && boxOnly[0]) || null;
      }
      if (address) {
        address = String(address)
          .replace(/\r/g, "")
          .split("\n")
          .map((l: string) => l.trim())
          .filter(Boolean)
          .join("\n")
          .slice(0, 500);
      }
      // Always try to attach P.O. Box if present in text but missing from address
      const poMatch = blob.match(/P\.?\s*O\.?\s*Box\s*[\d][\d\w\/\-]*/i);
      if (poMatch) {
        if (!address) {
          // Expand a few lines around P.O. Box if possible
          const idx = blob.toLowerCase().indexOf(poMatch[0].toLowerCase());
          const slice = blob.slice(Math.max(0, idx - 120), idx + 160);
          const lines = slice.split(/\n/).map((l: string) => l.trim()).filter(Boolean);
          address = lines.slice(0, 8).join("\n").slice(0, 500) || poMatch[0];
        } else if (!/p\.?\s*o\.?\s*box/i.test(address)) {
          address = `${address}\n${poMatch[0]}`.slice(0, 500);
        }
      }

      if (!url.startsWith("http") && !url.startsWith("mailto:")) {
        url = email
          ? `mailto:${email}?subject=${encodeURIComponent("Application: " + j.title)}`
          : "https://portal.ajira.go.tz";
      }
      if (isBlockedApplyUrl(url)) {
        url = email
          ? `mailto:${email}?subject=${encodeURIComponent("Application: " + j.title)}`
          : "https://portal.ajira.go.tz";
      }

      let how = String(j.how_to_apply || "").trim();
      if (how.length < 40) {
        if (email && address) {
          how = `Mode of Application\n\n1. Prepare your CV, cover letter and copies of certificates.\n2. Email applications to ${email} with the job title in the subject line.\n3. Or deliver hard copies to: ${address}\n4. Submit before the deadline. Only shortlisted candidates will be contacted.`;
        } else if (email) {
          how = `Mode of Application\n\nInterested candidates should submit a detailed CV, cover letter and copies of relevant certificates to ${email} before the deadline.\n\nIndicate the position applied for in the email subject line.\n\nOnly shortlisted candidates will be contacted.`;
        } else if (address) {
          how = `Mode of Application\n\nSubmit a hard-copy application (CV, cover letter and certificates) to:\n${address}\n\nApplications must reach this address before the deadline. Only shortlisted candidates will be contacted.`;
        } else if (url.includes("ajira.go.tz")) {
          how = `Mode of Application\n\nApply through the official Ajira Portal. Create an account, search for this vacancy, upload your documents and submit before the deadline.\n\nOnly applications submitted via the portal will be considered.`;
        } else {
          how = `Mode of Application\n\nApply through the official application channel for this vacancy before the deadline. Prepare your CV, cover letter and certificates. Only shortlisted candidates will be contacted.`;
        }
      } else {
        // Enrich existing how_to_apply if contacts missing from text
        if (email && !how.includes(email)) {
          how += `\n\nApplication email: ${email}`;
        }
        if (address && !how.toLowerCase().includes(address.toLowerCase().slice(0, 20))) {
          how += `\n\nApplication address: ${address}`;
        }
      }

      const description = asText(j.description).trim();
      const longDescription =
        description.length >= 160
          ? description
          : `${description}\n\n${company} is seeking a qualified professional for the position of ${j.title}. The role contributes to organisational objectives in Tanzania and requires commitment, integrity and relevant skills. Candidates should carefully review the requirements and submit a complete application before the stated deadline.`.trim();

      return {
        tempId: `temp-${Date.now()}-${i}`,
        title: String(j.title).trim(),
        company_name: company,
        location: String(j.location || "Dar es Salaam, Tanzania").trim(),
        region:
          j.region ||
          String(j.location || "Dar es Salaam").split(",")[0].trim() ||
          "Dar es Salaam",
        salary_text: j.salary_text || j.salary || "Competitive / Negotiable",
        description: arrangeJobText(longDescription),
        requirements: arrangeJobText(
          j.requirements ||
            "• Relevant academic qualification from a recognised institution\n• Proven experience in a related role\n• Strong communication and interpersonal skills\n• Ability to work independently and in a team\n• Computer literacy\n• High integrity and professionalism"
        ),
        how_to_apply: arrangeJobText(
          stripBlockedUrlsFromText(how)
            // Hide raw URL list from How to Apply — Apply button carries the link
            .replace(/https?:\/\/[^\s]+/gi, "")
            .replace(/\n{3,}/g, "\n\n")
            .trim()
        ),
        original_url: url,
        application_email: email,
        application_address: address,
        source: j.source || "AjiraHub",
        category: normalizeCategory(j.category, String(j.title || ""), String(j.description || "")),
        deadline,
      };
    });
}

export async function POST(req: NextRequest) {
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

  const body = await req.json().catch(() => ({}));
  const method = (body.method || "scrape") as
    | "scrape"
    | "rss"
    | "manual"
    | "ai";

  const supabase = createServiceClient();
  const { data: log } = await supabase
    .from("fetch_logs")
    .insert({ status: "running" })
    .select()
    .single();

  try {
    let rawJobs: any[] = [];

    if (method === "scrape") {
      rawJobs = await runScrapeMethod();
    } else if (method === "rss") {
      rawJobs = await runRssMethod();
    } else if (method === "manual") {
      rawJobs = await runManualMethod({
        text: body.text,
        url: body.url,
      });
    } else {
      const { data: settings } = await supabase
        .from("settings")
        .select("ai_prompt")
        .eq("id", 1)
        .single();
      rawJobs = await runAiGenerateMethod(settings?.ai_prompt);
    }

    const cleaned = normalizeJobs(rawJobs);

    // soft duplicate filter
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

    const newJobs = cleaned.filter((j) => {
      const key = `${j.title.toLowerCase().trim()}|${j.company_name.toLowerCase().trim()}`;
      return !existingSet.has(key);
    });

    await supabase
      .from("fetch_logs")
      .update({
        status: "success",
        finished_at: new Date().toISOString(),
        jobs_found: rawJobs.length,
        jobs_new: newJobs.length,
        jobs_duplicates: Math.max(0, cleaned.length - newJobs.length),
        details: { method, raw: rawJobs.length, new: newJobs.length },
      })
      .eq("id", log?.id);

    return NextResponse.json({
      success: true,
      method,
      jobs_found: rawJobs.length,
      jobs_new: newJobs.length,
      jobs_duplicates: Math.max(0, cleaned.length - newJobs.length),
      preview: newJobs,
      message:
        newJobs.length > 0
          ? `${newJobs.length} jobs ready (${method})`
          : "No new jobs from this method.",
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
