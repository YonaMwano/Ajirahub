import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatSalary(min?: number | null, max?: number | null, text?: string | null) {
  if (text) return text;
  if (!min && !max) return "Negotiable";
  if (min && max) return `${(min / 1000).toFixed(0)}k - ${(max / 1000).toFixed(0)}k`;
  if (min) return `From ${(min / 1000).toFixed(0)}k`;
  return `Up to ${(max! / 1000).toFixed(0)}k`;
}

export function timeAgo(date: string | Date) {
  const now = new Date();
  const past = new Date(date);
  const seconds = Math.floor((now.getTime() - past.getTime()) / 1000);
  if (seconds < 60) return "Just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
  return past.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function isValidCompanyName(name?: string | null): boolean {
  if (!name) return false;
  const n = name.trim().toLowerCase();
  if (n.length < 2) return false;
  const bad = [
    "unknown",
    "unknown company",
    "n/a",
    "na",
    "none",
    "not specified",
    "company",
    "employer",
    "tbd",
    "to be confirmed",
    "confidential",
    "private",
    "-",
    "—",
  ];
  return !bad.includes(n);
}


/** Coerce any AI field to plain text */
export function asText(input: unknown): string {
  if (input == null) return "";
  if (typeof input === "string") return input;
  if (Array.isArray(input)) {
    return input
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          return Object.values(item as Record<string, unknown>)
            .filter((v) => typeof v === "string")
            .join(" ");
        }
        return String(item ?? "");
      })
      .filter(Boolean)
      .join("\n");
  }
  if (typeof input === "object") {
    try {
      return JSON.stringify(input);
    } catch {
      return String(input);
    }
  }
  return String(input);
}

/** Remove AI markdown fences and decorative markers from job text */
export function stripAiMarkdown(input: unknown): string {
  const text = asText(input);
  if (!text) return "";
  return text
    .replace(/```[\w]*\n?/g, "")
    .replace(/```/g, "")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/__([^_]+)__/g, "$1")
    .replace(/(?<![\w])\*([^*]+)\*(?![\w])/g, "$1")
    .replace(/^[-*]{3,}$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}


/** Map free-text category to public filter pills */
export function normalizeCategory(raw?: string | null, title = "", description = ""): string {
  const s = `${raw || ""} ${title} ${description}`.toLowerCase();
  if (/\b(bank|banking|microfinance|micro-finance|treasury|liability officer|credit officer)\b/.test(s)) return "Bank";
  if (/\b(account|finance manager|cpa|auditor|bookkeep)\b/.test(s) && !/\bbank\b/.test(s)) return "Accounting";
  if (/\b(health|nurse|medical|hospital|clinical|pharmacy|doctor)\b/.test(s)) return "Health";
  if (/\b(teach|teacher|lecturer|tutor|education|school|university)\b/.test(s)) return "Teaching";
  if (/\b(driver|driving|transport officer)\b/.test(s)) return "Driver";
  if (/\b(it\b|ict|software|developer|programmer|network|system admin|cyber|data scientist)\b/.test(s)) return "IT";
  if (/\b(government|ministry|halmashauri|psrs|public service|civil servant|ajira portal)\b/.test(s)) return "Government";
  if (/\b(ngo|non-?profit|humanitarian|world vision|undp|unicef|care international)\b/.test(s)) return "NGO";
  if (/\b(market|sales|brand|communication)\b/.test(s)) return "Marketing";
  if (/\b(engineer|engineering|mechanical|electrical|civil)\b/.test(s)) return "Engineering";
  if (/\b(customer service|call centre|call center|front desk|receptionist)\b/.test(s)) return "Customer Service";
  if (/\b(logistics|warehouse|supply chain|procurement)\b/.test(s)) return "Logistics";
  const known = [
    "Bank", "Health", "Teaching", "Driver", "IT", "Government", "NGO",
    "Accounting", "Marketing", "Engineering", "Customer Service", "Logistics", "Other",
  ];
  if (raw) {
    const hit = known.find((k) => k.toLowerCase() === raw.trim().toLowerCase());
    if (hit) return hit;
  }
  return "Other";
}


/** Clean and arrange job body text for readable sections and bullets */
export function arrangeJobText(input: unknown): string {
  let t = stripAiMarkdown(input);
  if (!t) return "";
  // Normalize bullet markers
  t = t
    .replace(/^\s*[-–—]\s+/gm, "• ")
    .replace(/^\s*\*\s+/gm, "• ")
    .replace(/^\s*\d+[\)\.]\s+/gm, (m) => m.trim() + " ");
  // Ensure blank line before section-like headings
  t = t.replace(
    /\n(?=(About the employer|Role overview|Key responsibilities|Mode of Application|Duties|Responsibilities)\b)/gi,
    "\n\n"
  );
  // Ensure each bullet on its own line
  t = t.replace(/\s*•\s*/g, "\n• ").replace(/^\n+/, "");
  // Collapse excess blank lines
  t = t.replace(/\n{3,}/g, "\n\n").trim();
  return t;
}


const MONTHS: Record<string, string> = {
  january: "01", jan: "01",
  february: "02", feb: "02",
  march: "03", mar: "03",
  april: "04", apr: "04",
  may: "05",
  june: "06", jun: "06",
  july: "07", jul: "07",
  august: "08", aug: "08",
  september: "09", sep: "09", sept: "09",
  october: "10", oct: "10",
  november: "11", nov: "11",
  december: "12", dec: "12",
};

/** Extract a future deadline date (YYYY-MM-DD) from vacancy text when present */
export function parseDeadlineFromText(input: unknown): string | null {
  const text = asText(input);
  if (!text) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = today.toISOString().slice(0, 10);

  const candidates: string[] = [];

  // ISO / numeric: 2026-12-31, 31/12/2026, 31-12-2026, 31.12.2026
  const numeric = text.matchAll(
    /\b(20\d{2})[-\/.](\d{1,2})[-\/.](\d{1,2})\b|\b(\d{1,2})[-\/.](\d{1,2})[-\/.](20\d{2})\b/g
  );
  for (const m of numeric) {
    let y: string, mo: string, d: string;
    if (m[1]) {
      y = m[1];
      mo = m[2].padStart(2, "0");
      d = m[3].padStart(2, "0");
    } else {
      // assume D/M/Y (common in TZ)
      d = m[4].padStart(2, "0");
      mo = m[5].padStart(2, "0");
      y = m[6];
    }
    if (+mo >= 1 && +mo <= 12 && +d >= 1 && +d <= 31) {
      candidates.push(`${y}-${mo}-${d}`);
    }
  }

  // 31 December 2026 / December 31, 2026 / 31st Dec 2026
  const named = text.matchAll(
    /\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9}),?\s+(20\d{2})\b|\b([A-Za-z]{3,9})\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d{2})\b/g
  );
  for (const m of named) {
    let y: string, mo: string, d: string;
    if (m[1]) {
      d = m[1].padStart(2, "0");
      mo = MONTHS[m[2].toLowerCase()] || "";
      y = m[3];
    } else {
      mo = MONTHS[m[4].toLowerCase()] || "";
      d = m[5].padStart(2, "0");
      y = m[6];
    }
    if (mo && +d >= 1 && +d <= 31) candidates.push(`${y}-${mo}-${d}`);
  }

  // Prefer dates near "deadline" / "closing" / "not later than"
  const lower = text.toLowerCase();
  const scored = candidates.map((c) => {
    const idx = lower.indexOf(c.slice(0, 4)); // rough
    let score = 0;
    const window = 80;
    for (const key of ["deadline", "closing date", "closing", "not later than", "submit before", "applications close"]) {
      const k = lower.indexOf(key);
      if (k >= 0) {
        // if date appears near keyword in original text
        const around = lower.slice(Math.max(0, k - 20), k + window);
        if (around.includes(c.replace(/-/g, "/")) || around.includes(c) || around.match(new RegExp(c.slice(8)))) {
          score += 5;
        }
        score += 1;
      }
    }
    return { c, score };
  });

  scored.sort((a, b) => b.score - a.score || a.c.localeCompare(b.c));

  for (const { c } of scored) {
    if (c >= todayStr) return c;
  }
  return null;
}
