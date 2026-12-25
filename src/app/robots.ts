import type { MetadataRoute } from "next";

function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "https://www.ajirahub.online";
  const withProtocol = raw.startsWith("http") ? raw : `https://${raw}`;
  return withProtocol.replace(/\/$/, "");
}

export default function robots(): MetadataRoute.Robots {
  const site = siteUrl();

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/admin", "/saved", "/api/"],
    },
    sitemap: `${site}/sitemap.xml`,
    host: site,
  };
}
