/**
 * Central rules: what may never be used as an Apply / original_url target.
 * CV builders, aggregators, social, ads, trackers.
 */

const BLOCKED_HOSTS = [
  // Job mirrors / scrapers
  "careers.mitihani.co.tz",
  "mitihani.co.tz",
  "nectapastpapers.com",
  "nectapastpaper.com",
  "job.nectapastpaper.com",
  // CV creation / resume mills (Tanzania + common)
  "tengenezacv.co.tz",
  "tengeneza-cv.co.tz",
  "tengenezacv.com",
  "cv.co.tz",
  "mycv.tz",
  "cvbuilder",
  "resume.io",
  "resume-now.com",
  "myperfectresume.com",
  "zety.com",
  "novoresume.com",
  "canva.com",
  // Our site + ads
  "ajirahub.online",
  "quge5.com",
  "nap5k.com",
  "n6wxm.com",
  "5gvci.com",
  "arwf.org",
  "afders.org",
  "bicea.org",
  // Social / chat / stores
  "facebook.com",
  "fb.com",
  "fb.me",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "instagram.com",
  "youtube.com",
  "youtu.be",
  "tiktok.com",
  "wa.me",
  "whatsapp.com",
  "api.whatsapp.com",
  "t.me",
  "telegram.me",
  "play.google.com",
  "apps.apple.com",
  // Shorteners / generic
  "bit.ly",
  "tinyurl.com",
  "goo.gl",
  "t.co",
  "ow.ly",
  "google.com",
  "google.co.tz",
];

/** Substring match on hostname (catches tengenezacv.co.tz, my-cv-builder.com, etc.) */
const BLOCKED_HOST_PARTS = [
  "tengenezacv",
  "tengeneza-cv",
  "tengeneza",
  "cvbuilder",
  "cv-builder",
  "buildcv",
  "build-cv",
  "createcv",
  "create-cv",
  "makecv",
  "make-cv",
  "resumebuilder",
  "resume-builder",
  "cvmaker",
  "cv-maker",
  "onlinecv",
  "mycv.",
  "mitihani",
  "nectapastpaper",
];

const BLOCKED_URL_PARTS = [
  "tengenezacv",
  "tengeneza-cv",
  "/cm?",
  "/cm/",
  "/cm",
  "create-cv",
  "make-cv",
  "build-cv",
  "cv-builder",
  "resume-builder",
];

export function hostnameOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "").toLowerCase();
  } catch {
    return "";
  }
}

/** True if this must never be original_url or an apply CTA */
export function isBlockedApplyUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const raw = String(url).trim();
  if (!raw) return true;

  // mailto is always allowed as apply target
  if (raw.toLowerCase().startsWith("mailto:")) return false;

  const low = raw.toLowerCase();

  for (const part of BLOCKED_URL_PARTS) {
    if (low.includes(part)) {
      // allow legitimate careers PDFs that mention cv in path rarely —
      // still block if host is clearly CV product
      if (part.startsWith("/") || part.includes("tengeneza") || part.includes("builder")) {
        return true;
      }
    }
  }

  const host = hostnameOf(raw);
  if (!host) return true;

  if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith("." + h))) {
    return true;
  }

  if (BLOCKED_HOST_PARTS.some((p) => host.includes(p))) {
    return true;
  }

  // Host starts with or is exactly something like "cv.something" product sites
  if (/^(cv|resume|mycv)[\.-]/.test(host)) return true;

  return false;
}

export function isUsefulApplyUrl(url: string): boolean {
  if (!url) return false;
  if (url.toLowerCase().startsWith("mailto:")) return true;
  if (!/^https?:\/\//i.test(url)) return false;
  if (isBlockedApplyUrl(url)) return false;
  if (/\.(jpg|jpeg|png|gif|webp|css|js|svg|ico)(\?|$)/i.test(url)) return false;
  return true;
}

/** Score higher for real application destinations */
export function scoreApplyLink(label: string, url: string): number {
  if (isBlockedApplyUrl(url)) return -100;
  const t = `${label} ${url}`.toLowerCase();
  let s = 0;
  if (/apply|application|how to apply/.test(t)) s += 8;
  if (/career|vacancy|recruit|portal|jobs?\//.test(t)) s += 5;
  if (/submit|form|online application/.test(t)) s += 4;
  if (/\.pdf(\?|$)/i.test(url)) s += 3;
  if (/position|post|opening/.test(t)) s += 2;
  // Penalize generic “click here” without apply context
  if (/click here|read more|learn more|download app/.test(t)) s -= 3;
  if (/cv|resume|tengeneza/.test(t) && !/submit.*(cv|resume)|attach.*(cv|resume)/.test(t)) {
    s -= 10;
  }
  return s;
}

/** Remove blocked URLs from free text (how_to_apply etc.) */
export function stripBlockedUrlsFromText(text: string): string {
  if (!text) return text;
  return text
    .replace(/https?:\/\/[^\s<>"']+/gi, (match) => {
      const clean = match.replace(/[.,);\]}]+$/, "");
      const trailing = match.slice(clean.length);
      if (isBlockedApplyUrl(clean)) return "";
      return clean + trailing;
    })
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Pick best apply target from candidates + email */
export function pickPrimaryApplyUrl(
  links: { label: string; url: string }[],
  emails: string[] = [],
  fallback?: string | null
): string {
  const ranked = [...links]
    .filter((l) => isUsefulApplyUrl(l.url))
    .map((l) => ({ ...l, score: scoreApplyLink(l.label, l.url) }))
    .filter((l) => l.score >= 0)
    .sort((a, b) => b.score - a.score);

  if (ranked[0]) return ranked[0].url;
  if (emails[0]) {
    return `mailto:${emails[0]}`;
  }
  if (fallback && isUsefulApplyUrl(fallback)) return fallback;
  return "https://portal.ajira.go.tz";
}
