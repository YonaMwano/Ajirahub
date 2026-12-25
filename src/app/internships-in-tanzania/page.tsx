import type { Metadata } from "next";
import { KeywordLandingPage, landingMetadata } from "@/components/jobs/KeywordPage";

// Always fetch fresh jobs (no static cache), like the homepage.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  return landingMetadata("internships-in-tanzania");
}

export default function Page() {
  return <KeywordLandingPage landingKey="internships-in-tanzania" />;
}
