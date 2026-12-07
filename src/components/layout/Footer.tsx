import Link from "next/link";

const WHATSAPP = "255768942522";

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
          </div>
        </div>
        <p className="mt-8 text-xs text-gray-400">
          We aggregate jobs from official sources. We do not charge job seekers.
        </p>
      </div>
    </footer>
  );
}
