import { createClient } from "@/lib/supabase/server";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { AlertsCta } from "@/components/alerts/AlertsCta";
import { JobCard } from "@/components/jobs/JobCard";
import {
  MapPin,
  Briefcase,
  Building2,
  GraduationCap,
  Truck,
  Laptop,
  Landmark,
  Leaf,
} from "lucide-react";
import Link from "next/link";
import type { Job } from "@/types";
import { openSeedJobs, seedJobKey } from "@/lib/seed-jobs";
import { FunnelCtaStrip } from "@/components/funnel/Funnel";
import { DirectAdCard } from "@/components/ads/DirectAdCard";
import { isFeaturedActive } from "@/lib/funnel";
import {
  categoryCounts,
  categoryEntryBySlug,
  locationCounts,
  locationEntryBySlug,
  slugify,
} from "@/lib/taxonomy";
import { LANDING_PAGES, companyCounts } from "@/lib/landing";
import { fetchOpenJobs } from "@/lib/open-jobs";
import type { Metadata } from "next";

// Always fetch fresh jobs (no static cache)
export const dynamic = "force-dynamic";
export const revalidate = 0;

const REGIONS = [
  "Dar es Salaam",
  "Arusha",
  "Mwanza",
  "Dodoma",
  "Zanzibar",
  "Remote",
  "Morogoro",
  "Mbeya",
  "Tanga",
  "Kilimanjaro",
];

const CATEGORIES = [
  { name: "All", icon: Briefcase, value: "" },
  { name: "Bank", icon: Building2, value: "Bank" },
  { name: "IT", icon: Laptop, value: "IT" },
  { name: "Health", icon: Briefcase, value: "Health" },
  { name: "Teaching", icon: GraduationCap, value: "Teaching" },
  { name: "Government", icon: Landmark, value: "Government" },
  { name: "NGO", icon: Leaf, value: "NGO" },
  { name: "Driver", icon: Truck, value: "Driver" },
  { name: "Accounting", icon: Building2, value: "Accounting" },
  { name: "Marketing", icon: Briefcase, value: "Marketing" },
  { name: "Engineering", icon: Laptop, value: "Engineering" },
  { name: "Logistics", icon: Truck, value: "Logistics" },
];

interface SearchParams {
  q?: string;
  region?: string;
  category?: string;
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const parts = [params.category, params.region, params.q].filter(Boolean);
  if (parts.length === 0) {
    const count = (await fetchOpenJobs()).length;
    const description = `Ajira Tanzania: ${count} nafasi za kazi zilizo wazi leo. Ajira mpya na ajira za leo Dar es Salaam, Arusha, Mwanza, Dodoma na mikoani, pamoja na tarehe za mwisho na jinsi ya kuomba. Kuomba ni bure.`;
    return {
      title: { absolute: "Ajira Tanzania – Nafasi za Kazi Leo | AjiraHub" },
      description,
      alternates: { canonical: "/" },
      openGraph: {
        title: "Ajira Tanzania – Nafasi za Kazi Leo | AjiraHub",
        description,
        url: "https://www.ajirahub.online",
        type: "website",
        siteName: "AjiraHub",
        images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Ajira Tanzania – Nafasi za Kazi" }],
      },
      twitter: {
        card: "summary_large_image",
        title: "Ajira Tanzania – Nafasi za Kazi Leo | AjiraHub",
        description,
        images: ["/opengraph-image"],
      },
    };
  }
  const label = parts.join(" · ");
  // Old filter URLs canonicalise to the clean SEO pages so they never
  // duplicate-index; free-text searches stay out of the index entirely.
  const categoryEntry = params.category
    ? categoryEntryBySlug(slugify(params.category))
    : null;
  const locationEntry = params.region
    ? locationEntryBySlug(slugify(params.region))
    : null;
  const canonical = params.q
    ? "/"
    : categoryEntry
      ? `/category/${categoryEntry.slug}`
      : locationEntry
        ? `/location/${locationEntry.slug}`
        : `/?${new URLSearchParams(
            Object.entries(params).filter(([, v]) => v) as [string, string][]
          ).toString()}`;
  return {
    title: `${label} Jobs in Tanzania`,
    description: `Latest ${label} job vacancies in Tanzania on AjiraHub. Updated daily, applying is always free — never pay anyone for a job.`,
    ...(params.q ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical },
  };
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const today = new Date().toISOString().slice(0, 10);

  // Show published jobs that are still open (deadline null OR deadline >= today)
  let query = supabase
    .from("jobs")
    .select("*")
    .eq("status", "published")
    .or(`deadline.is.null,deadline.gte.${today}`)
    .order("is_featured", { ascending: false })
    .order("posted_at", { ascending: false })
    .limit(50);

  if (params.q) {
    query = query.or(
      `title.ilike.%${params.q}%,company_name.ilike.%${params.q}%,location.ilike.%${params.q}%`
    );
  }
  if (params.region) {
    query = query.ilike("region", `%${params.region}%`);
  }
  if (params.category) {
    // Exact match on normalized category (Bank, IT, Health, ...)
    query = query.eq("category", params.category);
  }

  const { data: jobs } = await query;

  const { count: totalJobs } = await supabase
    .from("jobs")
    .select("*", { count: "exact", head: true })
    .eq("status", "published")
    .or(`deadline.is.null,deadline.gte.${today}`);

  // Merge curated seed jobs (owner-approved pack) with database jobs.
  // Dedupe by title+company against all open database jobs so a seed job
  // never duplicates a database copy; expired seed jobs drop out by deadline.
  const { data: existing } = await supabase
    .from("jobs")
    .select("title, company_name, category, region, location, posted_at, updated_at")
    .eq("status", "published")
    .or(`deadline.is.null,deadline.gte.${today}`)
    .limit(5000);

  const existingKeys = new Set(
    (existing || []).map((j) => seedJobKey(j.title, j.company_name))
  );
  const seedOpen = openSeedJobs(existingKeys, today);
  const seedFiltered = seedOpen.filter((job) => {
    if (params.q) {
      const q = params.q.toLowerCase();
      const haystack =
        `${job.title} ${job.company_name} ${job.location}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (
      params.region &&
      !(job.region || "").toLowerCase().includes(params.region.toLowerCase())
    ) {
      return false;
    }
    if (params.category && job.category !== params.category) return false;
    return true;
  });

  const typedJobs = [...((jobs || []) as Job[]), ...seedFiltered]
    .sort((a, b) => {
      const aFeatured = isFeaturedActive(a);
      const bFeatured = isFeaturedActive(b);
      if (aFeatured !== bFeatured) return aFeatured ? -1 : 1;
      return (
        new Date(b.posted_at).getTime() - new Date(a.posted_at).getTime()
      );
    })
    .slice(0, 50);

  const totalOpenJobs = (totalJobs || 0) + seedOpen.length;

  // Live counts for clean category/location links (reuses the dedupe scan).
  const allOpenForCounts = [
    ...((existing || []) as Job[]),
    ...seedOpen,
  ];
  const topCategories = categoryCounts(allOpenForCounts).slice(0, 10);
  const topLocations = locationCounts(allOpenForCounts).slice(0, 10);
  const topCompanies = companyCounts(allOpenForCounts as Job[]).slice(0, 6);
  const locationCountBySlug = new Map(
    locationCounts(allOpenForCounts).map((l) => [l.entry.slug, l.count])
  );
  const isFiltered = Boolean(params.q || params.region || params.category);
  const filteredCount = isFiltered
    ? (jobs || []).length + seedFiltered.length
    : totalOpenJobs;

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />

      <main className="mx-auto max-w-7xl px-4 pt-6">
        <section className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Ajira Tanzania – Nafasi za Kazi Leo
          </h1>
          <p className="mt-1.5 text-sm text-gray-500">
            {isFiltered
              ? `${filteredCount.toLocaleString()} open jobs matching your filters`
              : `${totalOpenJobs.toLocaleString()} open jobs`}{" "}
            • Updated{" "}
            {new Date().toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "Africa/Dar_es_Salaam",
            })}{" "}
            • Dar es Salaam, Mwanza, Arusha...
          </p>
          {!isFiltered && (
            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
              AjiraHub ni ukuta wa ajira Tanzania unaosasishwa kila siku:{" "}
              <Link href="/ajira-mpya" className="font-semibold text-[#00A651] hover:underline">
                ajira mpya
              </Link>{" "}
              zilizoongezwa hivi karibuni,{" "}
              <Link href="/ajira-za-leo" className="font-semibold text-[#00A651] hover:underline">
                ajira za leo
              </Link>{" "}
              zinazofungwa hivi karibuni, na{" "}
              <Link href="/nafasi-za-kazi" className="font-semibold text-[#00A651] hover:underline">
                nafasi zote za kazi
              </Link>{" "}
              kutoka benki, NGO, serikali, afya, elimu na{" "}
              <Link href="/category/it" className="font-semibold text-[#00A651] hover:underline">
                IT jobs in Tanzania
              </Link>
              . Kila tangazo linaonyesha mwajiri, mahali, tarehe ya mwisho na njia
              rasmi ya kuomba. Kuomba kazi ni bure kabisa, usilipe mtu yeyote kwa
              kazi au usaili.
            </p>
          )}

          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {REGIONS.map((region) => {
              const active = params.region === region;
              return (
                <Link
                  key={region}
                  href={`/location/${slugify(region)}`}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#00A651] text-white"
                      : "bg-white dark:bg-[#141414] border border-[#E5E5E0] dark:border-[#2A2A2A] text-gray-700 dark:text-gray-300 hover:border-[#00A651]"
                  }`}
                >
                  {region}
                </Link>
              );
            })}
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => {
              const active = (params.category || "") === cat.value;
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={
                    cat.value
                      ? `/category/${slugify(cat.value)}`
                      : `/?${new URLSearchParams({
                          ...(params.q && { q: params.q }),
                          ...(params.region && { region: params.region }),
                        }).toString()}`
                  }
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                    active
                      ? "bg-[#00A651] text-white"
                      : "bg-white dark:bg-[#141414] border border-[#E5E5E0] dark:border-[#2A2A2A] text-gray-700 dark:text-gray-300 hover:border-[#00A651]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {cat.name}
                </Link>
              );
            })}
          </div>

          <nav
            aria-label="Popular job searches"
            className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
          >
            {LANDING_PAGES.map((page) => (
              <Link
                key={page.key}
                href={page.path}
                className="shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition bg-[#00A651]/10 text-[#008C44] dark:text-[#00A651] hover:bg-[#00A651] hover:text-white"
              >
                {page.linkLabel}
              </Link>
            ))}
          </nav>
        </section>

        <FunnelCtaStrip />

        <DirectAdCard className="mb-8" />

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 min-w-0">
            {typedJobs.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-20 text-center">
                <p className="text-gray-500">
                  No open jobs found. Try different filters or check back soon.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {typedJobs.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>

          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
                <h3 className="font-bold text-sm mb-3 flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#00A651]" />
                  Jobs by Region
                </h3>
                <div className="space-y-1.5">
                  {REGIONS.slice(0, 6).map((r) => (
                    <Link
                      key={r}
                      href={`/location/${slugify(r)}`}
                      className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 hover:text-[#00A651] py-1"
                    >
                      <span>Jobs in {r}</span>
                      <span className="text-xs text-gray-400">
                        {locationCountBySlug.get(slugify(r)) || 0}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5">
                <h3 className="font-bold text-sm mb-3">Top Companies Hiring</h3>
                <div className="space-y-1.5">
                  {topCompanies.map((company) => (
                    <Link
                      key={company.slug}
                      href={`/company/${company.slug}`}
                      className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-300 hover:text-[#00A651] py-1"
                    >
                      <span>{company.name} jobs</span>
                      <span className="text-xs text-gray-400">{company.count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        <AlertsCta className="mt-12" />

        <section className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Browse jobs by category
            </h2>
            <ul className="space-y-1.5 text-sm">
              {topCategories.map(({ entry, count }) => (
                <li key={entry.slug}>
                  <Link
                    href={`/category/${entry.slug}`}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    {entry.name} jobs in Tanzania ({count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Browse jobs by location
            </h2>
            <ul className="space-y-1.5 text-sm">
              {topLocations.map(({ entry, count }) => (
                <li key={entry.slug}>
                  <Link
                    href={`/location/${entry.slug}`}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    Jobs in {entry.name} ({count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Popular job searches
            </h2>
            <ul className="space-y-1.5 text-sm">
              {LANDING_PAGES.map((page) => (
                <li key={page.key}>
                  <Link
                    href={page.path}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">
              Companies hiring
            </h2>
            <ul className="space-y-1.5 text-sm">
              {topCompanies.map((company) => (
                <li key={company.slug}>
                  <Link
                    href={`/company/${company.slug}`}
                    className="text-gray-600 dark:text-gray-300 hover:text-[#00A651]"
                  >
                    {company.name} jobs ({company.count})
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  );
}
