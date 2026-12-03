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


/** Remove AI markdown fences and decorative markers from job text */
export function stripAiMarkdown(input: string): string {
  if (!input) return "";
  return input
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
