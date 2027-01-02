import type { Metadata } from "next";
import { KeywordLandingPage, landingMetadata } from "@/components/jobs/KeywordPage";

// Always fetch fresh jobs (no static cache), like the homepage.
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  return landingMetadata("ajira-mpya-2027");
}

export default function Page() {
  return <KeywordLandingPage landingKey="ajira-mpya-2027" />;
}
