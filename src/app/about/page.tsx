import type { Metadata } from "next";
import Link from "next/link";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const metadata: Metadata = {
  title: "About AjiraHub",
  description:
    "AjiraHub collects Tanzania job vacancies daily, summarises them in our own words, and links you to the official employer or source to apply. Applying is always free.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PolicyPage
      title="About AjiraHub"
      intro="AjiraHub is a free Tanzania job board. We collect fresh vacancies from official employer pages, government portals and trusted public sources, summarise each one in our own words, and send you to the official employer or source to apply."
    >
      <section>
        <h2>How AjiraHub works</h2>
        <ul>
          <li>We check public vacancy sources daily and verify the employer, location, deadline and official application route before listing a job.</li>
          <li>Each listing is an original summary written by AjiraHub — we do not copy full advert text.</li>
          <li>You always apply on the official employer or source website, or by the application email shown on the listing. AjiraHub does not collect applications.</li>
          <li>Expired jobs are removed from listings after their deadline.</li>
        </ul>
      </section>
      <section>
        <h2>Our promise to job seekers</h2>
        <ul>
          <li>Applying for jobs found on AjiraHub is always free. We never charge job seekers.</li>
          <li>Never pay anyone for a job, an interview, or a promise of employment. If someone asks for money, it is a scam — report it to us on WhatsApp.</li>
          <li>We do not guarantee any job or interview. Employers make their own hiring decisions.</li>
          <li>Optional paid services (CV help for job seekers, featured listings for employers) are clearly labelled and are never required to apply.</li>
        </ul>
      </section>
      <section>
        <h2>For employers</h2>
        <p>
          Employers can reach Tanzania job seekers with a featured listing.
          See <Link href="/for-employers" className="text-[#00A651] underline">For Employers</Link> for
          packages, or message us on WhatsApp.
        </p>
      </section>
    </PolicyPage>
  );
}
