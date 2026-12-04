import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
export const revalidate = 3600;

function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "https://ajirahub.online";
  const withProtocol = raw.startsWith("http") ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, "");
}

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const site = siteUrl();
  const urls: { loc: string; lastmod?: string; changefreq: string; priority: string }[] = [
    { loc: site, lastmod: new Date().toISOString(), changefreq: "hourly", priority: "1.0" },
    { loc: `${site}/saved`, lastmod: new Date().toISOString(), changefreq: "weekly", priority: "0.3" },
  ];

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const today = new Date().toISOString().slice(0, 10);
      const { data: jobs } = await supabase
        .from("jobs")
        .select("slug, updated_at, posted_at")
        .eq("status", "published")
        .or(`deadline.is.null,deadline.gte.${today}`)
        .order("posted_at", { ascending: false })
        .limit(5000);

      for (const job of jobs || []) {
        if (!job.slug) continue;
        urls.push({
          loc: `${site}/jobs/${job.slug}`,
          lastmod: new Date(job.updated_at || job.posted_at || Date.now()).toISOString(),
          changefreq: "daily",
          priority: "0.8",
        });
      }
    }
  } catch (e) {
    console.error("api sitemap error", e);
  }

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n` +
          (u.lastmod ? `    <lastmod>${u.lastmod}</lastmod>\n` : "") +
          `    <changefreq>${u.changefreq}</changefreq>\n` +
          `    <priority>${u.priority}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
