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
