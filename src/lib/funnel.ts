// AjiraHub money funnel config — single place to edit prices and packages.
// Launch prices set 2026-12-25 from Tanzania market check (CV services
// commonly TZS 5,000–15,000; single job posts ~TZS 20,000–50,000 on
// established boards). Change a price here and every page, CTA and
// WhatsApp order message updates with it.

/** Existing AjiraHub WhatsApp number (same one used in TopBar/Footer). */
export const WHATSAPP = "255768942522";

export function formatTzs(amount: number): string {
  return `TZS ${amount.toLocaleString("en-US")}`;
}

/** WhatsApp deep link with a prefilled order message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

export interface FunnelPackage {
  id: string;
  name: string;
  priceTzs: number;
  tagline: string;
  includes: string[];
  popular?: boolean;
  whatsappMessage: string;
}

export const CV_PACKAGES: FunnelPackage[] = [
  {
    id: "cv",
    name: "CV Writing / Rewrite",
    priceTzs: 10000,
    tagline: "A clean, professional CV that employers can read in seconds.",
    includes: [
      "Professional CV written or rewritten from your details",
      "Clear layout that works for online applications (ATS-friendly)",
      "Experience and skills written to show your strengths",
      "Spelling and grammar checked",
      "Delivered as a PDF on WhatsApp or email",
      "One free correction round after delivery",
    ],
    whatsappMessage:
      "Habari AjiraHub, I want the CV Writing package (TZS 10,000). My name is ___. The job I am targeting is ___.",
  },
  {
    id: "cv-cover-letter",
    name: "CV + Cover Letter",
    priceTzs: 15000,
    tagline: "CV plus a cover letter written for the specific job you want.",
    includes: [
      "Everything in the CV Writing package",
      "Cover letter tailored to one job advert you choose",
      "Letter matched to the employer's requirements",
      "Both documents delivered as PDF on WhatsApp or email",
      "One free correction round after delivery",
    ],
    popular: true,
    whatsappMessage:
      "Habari AjiraHub, I want the CV + Cover Letter package (TZS 15,000). My name is ___. The job I am targeting is ___.",
  },
];

export const FEATURED_PACKAGES: FunnelPackage[] = [
  {
    id: "featured-7",
    name: "Featured Job — 7 Days",
    priceTzs: 15000,
    tagline: "Your vacancy pinned at the top of AjiraHub for one week.",
    includes: [
      "Top placement on the AjiraHub homepage for 7 days",
      "FEATURED badge on your job listing",
      "One Facebook post sharing your vacancy",
      "Candidates apply through your official route (link or email)",
    ],
    whatsappMessage:
      "Hello AjiraHub, I want the Featured Job 7 days package (TZS 15,000). Company: ___. Job title: ___. Location: ___. Deadline: ___.",
  },
  {
    id: "featured-14",
    name: "Featured Job — 14 Days",
    priceTzs: 25000,
    tagline: "Two full weeks at the top — best for hard-to-fill roles.",
    includes: [
      "Top placement on the AjiraHub homepage for 14 days",
      "FEATURED badge on your job listing",
      "One Facebook post sharing your vacancy",
      "Candidates apply through your official route (link or email)",
    ],
    popular: true,
    whatsappMessage:
      "Hello AjiraHub, I want the Featured Job 14 days package (TZS 25,000). Company: ___. Job title: ___. Location: ___. Deadline: ___.",
  },
];

/** Trust lines shown across the funnel. Applying is always free. */
export const TRUST_LINES = [
  "Applying for jobs on AjiraHub is always free.",
  "CV help is optional — you never need it to apply.",
  "Never pay anyone for a job, an interview, or a promise of employment.",
  "We do not guarantee a job or an interview. A strong CV improves your presentation; employers decide.",
] as const;

/**
 * A job counts as featured only while its paid period is still running.
 * featured_until may be a timestamp or a plain date (YYYY-MM-DD); a plain
 * date stays featured through the end of that day.
 */
export function isFeaturedActive(
  job: { is_featured: boolean; featured_until: string | null },
  now: Date = new Date()
): boolean {
  if (!job.is_featured) return false;
  if (!job.featured_until) return true;
  const until = job.featured_until;
  if (/^\d{4}-\d{2}-\d{2}$/.test(until)) {
    return until >= now.toISOString().slice(0, 10);
  }
  const untilTime = new Date(until).getTime();
  return Number.isNaN(untilTime) ? true : untilTime >= now.getTime();
}
