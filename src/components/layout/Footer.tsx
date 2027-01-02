import Link from "next/link";
import { WHATSAPP } from "@/lib/funnel";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#0A0A0A] mt-16">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="font-bold text-lg text-gray-900 dark:text-white">
              AjiraHub
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Nafasi za kazi Tanzania kila siku
            </p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link href="/" className="text-gray-600 hover:text-[#00A651]">
              Jobs
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#00A651]"
            >
              WhatsApp
            </a>
            <Link href="/saved" className="text-gray-600 hover:text-[#00A651]">
              Saved
            </Link>
            <Link href="/guides" className="text-gray-600 hover:text-[#00A651]">
              Guides
            </Link>
            <Link href="/alerts" className="text-gray-600 hover:text-[#00A651]">
              WhatsApp Alerts
            </Link>
            <Link href="/cv-service" className="text-gray-600 hover:text-[#00A651]">
              CV Service
            </Link>
            <Link href="/for-employers" className="text-gray-600 hover:text-[#00A651]">
              For Employers
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-[#00A651]">
              About
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-[#00A651]">
              Contact
            </Link>
            <Link href="/privacy" className="text-gray-600 hover:text-[#00A651]">
              Privacy
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-[#00A651]">
              Terms
            </Link>
          </div>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-sm">
          <div>
            <p className="font-bold text-gray-900 dark:text-white mb-3">
              Jobs by Category
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                ["Bank", "bank"],
                ["NGO", "ngo"],
                ["Government", "government"],
                ["Teaching", "teaching"],
                ["Health", "health"],
                ["Engineering", "engineering"],
                ["Accounting", "accounting"],
                ["Driver", "driver"],
                ["IT", "it"],
              ].map(([name, slug]) => (
                <Link
                  key={slug}
                  href={`/category/${slug}`}
                  className="text-gray-600 hover:text-[#00A651]"
                >
                  {name} Jobs
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold text-gray-900 dark:text-white mb-3">
              Jobs by Location
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                ["Dar es Salaam", "dar-es-salaam"],
                ["Dodoma", "dodoma"],
                ["Arusha", "arusha"],
                ["Mwanza", "mwanza"],
                ["Zanzibar", "zanzibar"],
                ["Morogoro", "morogoro"],
                ["Mbeya", "mbeya"],
                ["Tanga", "tanga"],
              ].map(([name, slug]) => (
                <Link
                  key={slug}
                  href={`/location/${slug}`}
                  className="text-gray-600 hover:text-[#00A651]"
                >
                  Jobs in {name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="font-bold text-gray-900 dark:text-white mb-3">
              Popular Job Searches
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {[
                ["Nafasi za Kazi 2027", "/nafasi-za-kazi-2027"],
                ["Nafasi za Kazi January 2027", "/nafasi-za-kazi-january-2027"],
                ["Ajira Mpya 2027", "/ajira-mpya-2027"],
                ["Ajira Mpya", "/ajira-mpya"],
                ["Nafasi za Kazi", "/nafasi-za-kazi"],
                ["Ajira za Leo", "/ajira-za-leo"],
                ["Jobs in Tanzania", "/jobs-in-tanzania"],
                ["IT Jobs in Tanzania", "/category/it"],
                ["Ajira za Serikali", "/ajira-za-serikali"],
                ["Internships", "/internships-in-tanzania"],
                ["Closing Soon", "/closing-soon"],
              ].map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="text-gray-600 hover:text-[#00A651]"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-400">
          We aggregate jobs from official sources. Applying for jobs is always free — we do not charge job seekers. Never pay anyone for a job.
        </p>
      </div>
    </footer>
  );
}
