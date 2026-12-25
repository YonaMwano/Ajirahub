import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "AjiraHub terms: free job aggregation with original summaries, apply on official sites, never pay to apply, no job guarantee.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Use"
      intro="By using AjiraHub you agree to these terms. AjiraHub is a job information service for Tanzania — we summarise public vacancies and link to official application routes."
    >
      <section>
        <h2>The service</h2>
        <ul>
          <li>Listings are original AjiraHub summaries of vacancies published by employers and public sources. Details can change; the official advert on the employer or source site is the authoritative version.</li>
          <li>We verify employer, location, deadline and apply route before listing, but we cannot guarantee a listing is still open — check the deadline and apply early.</li>
          <li>We may remove or correct any listing at any time, including expired or inaccurate ones.</li>
        </ul>
      </section>
      <section>
        <h2>Job seekers</h2>
        <ul>
          <li>Applying is always free. Never pay anyone for a job, an interview, or a promise of employment.</li>
          <li>AjiraHub does not guarantee a job, an interview, or a response from any employer.</li>
          <li>Optional CV help is a document-writing service only; it does not include applying on your behalf or any hiring promise.</li>
        </ul>
      </section>
      <section>
        <h2>Employers</h2>
        <ul>
          <li>Featured listings are pinned placement for the paid period (7 or 14 days). Candidates apply through your official route.</li>
          <li>Vacancies must be real, with a genuine employer, location, deadline and application route. We refuse or remove misleading, discriminatory or pay-to-apply postings.</li>
        </ul>
      </section>
      <section>
        <h2>Acceptable use</h2>
        <p>
          Do not scrape AjiraHub at scale, republish our summaries as your
          own, or use the site to defraud job seekers. We may block abusive
          access.
        </p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>
          AjiraHub is provided &quot;as is&quot;. We are not responsible for
          employer decisions, external websites, or losses from fake adverts
          elsewhere. Report suspicious listings via the Contact page and we
          will review them.
        </p>
      </section>
    </PolicyPage>
  );
}
