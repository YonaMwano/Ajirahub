/**
 * Central rules for Apply / original_url targets.
 * Blocks CV mills, mirrors, social, ads — keeps real employer links.
 */

const BLOCKED_HOSTS = [
  "careers.mitihani.co.tz",
  "mitihani.co.tz",
  "nectapastpapers.com",
  "nectapastpaper.com",
  "job.nectapastpaper.com",
  "tengenezacv.co.tz",
  "tengeneza-cv.co.tz",
  "tengenezacv.com",
  "cv.co.tz",
  "ajirahub.online",
  "quge5.com",
  "nap5k.com",
  "n6wxm.com",
  "5gvci.com",
  "arwf.org",
  "afders.org",
  "bicea.org",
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
  "bit.ly",
  "tinyurl.com",
  "goo.gl",
  "t.co",
  "ow.ly",
  "google.com",
  "google.co.tz",
];

const BLOCKED_HOST_PARTS = [
  "tengenezacv",
  "tengeneza-cv",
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
  "mitihani",
  "nectapastpaper",
];

const BLOCKED_URL_PARTS = [
  "tengenezacv",
  "tengeneza-cv",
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

export function isBlockedApplyUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const raw = String(url).trim();
  if (!raw) return true;
  if (raw.toLowerCase().startsWith("mailto:")) return false;

  const low = raw.toLowerCase();

  // Specific CV product paths
  if (/tengenezacv|tengeneza-cv|\/cm(\?|\/|$)/i.test(low)) return true;
  for (const part of BLOCKED_URL_PARTS) {
    if (low.includes(part)) return true;
  }

  const host = hostnameOf(raw);
  if (!host) return true;

  if (BLOCKED_HOSTS.some((h) => host === h || host.endsWith("." + h))) {
    return true;
  }
  if (BLOCKED_HOST_PARTS.some((p) => host.includes(p))) {
    return true;
  }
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

export function scoreApplyLink(label: string, url: string): number {
  if (!isUsefulApplyUrl(url)) return -100;
  const t = `${label} ${url}`.toLowerCase();
  let s = 1; // any real external employer link starts positive
  if (/apply|application|how to apply/.test(t)) s += 8;
  if (/career|vacancy|recruit|portal|jobs?\//.test(t)) s += 5;
  if (/submit|form|online application/.test(t)) s += 4;
  if (/\.pdf(\?|$)/i.test(url)) s += 3;
  if (/position|post|opening/.test(t)) s += 2;
  if (/click here|read more|learn more|download app/.test(t)) s -= 2;
  if (
    /cv|resume|tengeneza/.test(t) &&
    !/submit.*(cv|resume)|attach.*(cv|resume)|send.*(cv|resume)/.test(t)
  ) {
    s -= 15;
  }
  return s;
}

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

/**
 * Choose the best apply URL from scraped links + emails.
 * Does NOT invent Mitihani. Portal is only last resort when nothing else exists.
 */
export function pickPrimaryApplyUrl(
  links: { label: string; url: string }[],
  emails: string[] = [],
  explicitUrl?: string | null
): string {
  const ranked = [...links]
    .filter((l) => l?.url && isUsefulApplyUrl(l.url))
    .map((l) => ({ ...l, score: scoreApplyLink(l.label || "", l.url) }))
    .filter((l) => l.score > 0)
    .sort((a, b) => b.score - a.score);

  // 1) Explicit AI/field URL if clean
  if (explicitUrl && isUsefulApplyUrl(explicitUrl)) {
    return explicitUrl.trim();
  }

  // 2) Best ranked employer link from page
  if (ranked[0]) return ranked[0].url;

  // 3) Email
  const em = emails.map((e) => String(e || "").trim()).filter(Boolean)[0];
  if (em) return `mailto:${em}`;

  // 4) Last resort
  return "https://portal.ajira.go.tz";
}
