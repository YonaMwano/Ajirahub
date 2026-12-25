import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";
import { whatsappLink } from "@/lib/funnel";

export const metadata: Metadata = {
  title: "Contact AjiraHub",
  description:
    "Contact AjiraHub on WhatsApp to report a wrong or expired listing, ask about featured jobs for employers, or order CV help.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PolicyPage
      title="Contact AjiraHub"
      intro="The fastest way to reach AjiraHub is WhatsApp. We reply during Tanzania daytime hours."
    >
      <section>
        <h2>WhatsApp</h2>
        <p>
          <a
            href={whatsappLink("Habari AjiraHub, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white hover:bg-[#1ebe57] transition"
          >
            Message AjiraHub on WhatsApp
          </a>
        </p>
      </section>
      <section>
        <h2>What to contact us about</h2>
        <ul>
          <li>A listing that is wrong, expired, duplicated, or looks fake — send the job title and link.</li>
          <li>Someone asking you to pay for a job or interview (a scam — applying is always free).</li>
          <li>Employers: featured job listings and posting a vacancy.</li>
          <li>Job seekers: optional CV writing help.</li>
        </ul>
        <p className="mt-3">
          Please do not send job applications to AjiraHub — apply through the
          official employer or source link on each listing.
        </p>
      </section>
    </PolicyPage>
  );
}
