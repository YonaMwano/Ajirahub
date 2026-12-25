import type { Metadata } from "next";
import { TaxonomyPage, taxonomyMetadata } from "@/components/jobs/TaxonomyPage";

// Always fetch fresh jobs (no static cache), like the homepage.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return taxonomyMetadata("category", slug);
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <TaxonomyPage kind="category" slug={slug} />;
}
