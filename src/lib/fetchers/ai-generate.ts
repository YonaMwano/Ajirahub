import { callGroq, extractJsonArray, LONG_STYLE_RULES, todayPlus } from "./polish";

export async function runAiGenerateMethod(customPrompt?: string | null) {
  const prompt =
    customPrompt && customPrompt.trim().length > 120
      ? customPrompt
      : `Generate 10 realistic OPEN Tanzania job vacancies.

${LONG_STYLE_RULES}

Mix apply methods across jobs:
- some with company careers URLs
- some with https://portal.ajira.go.tz for government
- some with application_email + mailto style instructions

Real employers only (Vodacom, CRDB, NMB, Yas, Airtel, DHL, UNDP, World Vision, IOM, banks, NGOs, DIT, etc.).
deadline: use a realistic near-term date only when typical for that source type; prefer null if unsure. Prefer real closing dates.
Titles like Mitihani: "Role (N) Job Vacancy at Company – City Month Year"

Return JSON array with fields:
title, company_name, location, region, salary_text, description, requirements, how_to_apply, original_url, application_email, application_address, source, category, deadline`;

  const raw = await callGroq(
    prompt,
    "Return ONLY a valid JSON array of job objects with long professional descriptions."
  );
  return extractJsonArray(raw);
}
