import type { Metadata } from "next";
import { PolicyPage } from "@/components/layout/PolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How AjiraHub handles data: no job-seeker accounts, saved jobs stay on your device, analytics and advertising cookies explained.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="AjiraHub is designed to collect as little personal data as possible. This page explains what is stored, what is measured, and what advertising partners may do."
    >
      <section>
        <h2>What we do not collect</h2>
        <ul>
          <li>No job-seeker accounts and no application forms — you apply on the official employer or source website, under their privacy policy.</li>
          <li>We do not ask for your CV on this website. If you order optional CV help on WhatsApp, the details you share there are used only to prepare your documents.</li>
        </ul>
      </section>
      <section>
        <h2>Data stored on your device</h2>
        <p>
          Jobs you save with the heart icon are stored in your browser&apos;s
          local storage on your own device. They are not sent to AjiraHub and
          disappear if you clear your browser data.
        </p>
      </section>
      <section>
        <h2>Analytics</h2>
        <p>
          We use privacy-friendly visitor counting and Vercel Web Analytics to
          understand which pages are visited (page views, referrers, device
          type, country). This helps us improve the site and show employers
          that listings are seen. We do not sell personal data.
        </p>
      </section>
      <section>
        <h2>Advertising and cookies</h2>
        <p>
          AjiraHub shows advertising provided by Monetag on some pages (never
          on job detail pages, so apply buttons are not interrupted),
          including clearly labelled &quot;Sponsored / Tangazo&quot; direct-link
          offers that open the advertiser&apos;s website in a new tab only when
          you tap that button.
          Advertising partners may use cookies or similar technologies to
          deliver and measure ads, including personalised ads based on your
          visits to this and other websites. You can block or delete cookies
          in your browser settings; the site will still work.
        </p>
      </section>
      <section>
        <h2>External links</h2>
        <p>
          Listings link to employer and source websites. Those sites have
          their own privacy policies, which we do not control. Always check
          you are on the official employer site before submitting documents.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          Questions about privacy: message us on WhatsApp via the Contact
          page.
        </p>
      </section>
    </PolicyPage>
  );
}
