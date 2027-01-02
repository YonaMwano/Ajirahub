import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { GUIDES, getGuide, guideWordCount } from "@/lib/guides";
import { DirectAdCard } from "@/components/ads/DirectAdCard";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ajirahub.online";

export function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  const url = `${siteUrl}/guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      type: "article",
      locale: "en_TZ",
      url,
      siteName: "AjiraHub",
      title: `${guide.title} | AjiraHub`,
      description: guide.description,
      publishedTime: guide.datePublished,
      authors: ["AjiraHub"],
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${guide.title} | AjiraHub`,
      description: guide.description,
      images: ["/opengraph-image"],
    },
  };
}

function anchorId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = `${siteUrl}/guides/${guide.slug}`;
  const relatedGuides = guide.related
    .map((relatedSlug) => getGuide(relatedSlug))
    .filter((related): related is NonNullable<typeof related> => Boolean(related));

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    author: { "@type": "Organization", name: "AjiraHub", url: siteUrl },
    publisher: { "@type": "Organization", name: "AjiraHub", url: siteUrl },
    datePublished: guide.datePublished,
    dateModified: guide.datePublished,
    mainEntityOfPage: url,
    inLanguage: "en",
    wordCount: guideWordCount(guide),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Career Guides", item: `${siteUrl}/guides` },
      { "@type": "ListItem", position: 3, name: guide.title, item: url },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <TopBar />
      <main className="mx-auto max-w-3xl px-4 py-10 pb-24 md:pb-10">
        <nav className="text-sm text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#00A651]">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/guides" className="hover:text-[#00A651]">Career Guides</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{guide.title}</span>
        </nav>

        <article lang="en" className="mt-4">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
            {guide.title}
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            By AjiraHub · Published 25 December 2026 ·{" "}
            {Math.max(1, Math.round(guideWordCount(guide) / 200))} min read
          </p>
          <p className="mt-5 text-lg text-gray-700 dark:text-gray-200 leading-relaxed">
            {guide.intro}
          </p>
          <p className="mt-3 rounded-xl bg-[#00A651]/10 px-4 py-3 text-sm text-gray-700 dark:text-gray-200">
            <span className="font-semibold">Kwa ufupi:</span> {guide.swahiliSummary}
          </p>

          <nav
            aria-label="Table of contents"
            className="mt-8 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
          >
            <p className="font-bold text-gray-900 dark:text-white">In this guide</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm">
              {guide.sections.map((section) => (
                <li key={section.heading}>
                  <a href={`#${anchorId(section.heading)}`} className="text-[#00A651] hover:underline">
                    {section.heading}
                  </a>
                </li>
              ))}
              <li>
                <a href="#frequently-asked-questions" className="text-[#00A651] hover:underline">
                  Frequently asked questions
                </a>
              </li>
            </ol>
          </nav>

          {guide.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2
                id={anchorId(section.heading)}
                className="scroll-mt-24 text-2xl font-bold text-gray-900 dark:text-white"
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 60)}
                  className="mt-4 text-gray-700 dark:text-gray-200 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-gray-700 dark:text-gray-200 leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-10">
            <h2
              id="frequently-asked-questions"
              className="scroll-mt-24 text-2xl font-bold text-gray-900 dark:text-white"
            >
              Frequently asked questions
            </h2>
            {guide.faqs.map((faq) => (
              <div key={faq.question} className="mt-5">
                <h3 className="font-bold text-gray-900 dark:text-white">{faq.question}</h3>
                <p className="mt-2 text-gray-700 dark:text-gray-200 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </section>

          <section className="mt-10 rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              Next steps
            </h2>
            <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
              {guide.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-[#00A651] px-4 py-2 text-[#00A651] hover:bg-[#00A651]/10"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-300">
              Find work now:{" "}
              <Link href="/ajira-mpya" className="font-semibold text-[#00A651] hover:underline">
                Ajira Mpya
              </Link>
              {" · "}
              <Link href="/ajira-za-leo" className="font-semibold text-[#00A651] hover:underline">
                Ajira za Leo
              </Link>
              {" · "}
              <Link href="/nafasi-za-kazi" className="font-semibold text-[#00A651] hover:underline">
                Nafasi za Kazi Tanzania
              </Link>
              {" · "}
              <Link href="/category/it" className="font-semibold text-[#00A651] hover:underline">
                IT Jobs in Tanzania
              </Link>
            </p>
            <p className="mt-4 text-sm text-gray-500">
              Applying for jobs on AjiraHub is always free. Never pay anyone
              for a job, an interview, or a promise of employment.
            </p>
          </section>

          <DirectAdCard className="mt-10" />

          {relatedGuides.length > 0 && (
            <section className="mt-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Related guides
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedGuides.map((related) => (
                  <article
                    key={related.slug}
                    className="rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5"
                  >
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      <Link href={`/guides/${related.slug}`} className="hover:text-[#00A651]">
                        {related.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {related.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
