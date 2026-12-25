import type { Metadata } from "next";
import { CompanyPage, companyMetadata } from "@/components/jobs/KeywordPage";

// Always fetch fresh jobs (no static cache), like the homepage.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return companyMetadata(slug);
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CompanyPage slug={slug} />;
}
