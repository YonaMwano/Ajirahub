import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAF8] p-8">
      <div className="text-center max-w-lg">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#00A651] text-3xl font-bold text-white">
          A
        </div>
        <h1 className="text-3xl font-bold mb-3">AjiraHub</h1>
        <p className="text-gray-600 mb-8">
          Project foundation is ready. Follow the groups you received earlier to complete all pages.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/admin"
            className="rounded-full bg-[#00A651] px-6 py-3 text-sm font-semibold text-white hover:bg-[#008C44]"
          >
            Go to Admin
          </Link>
        </div>
        <p className="mt-10 text-xs text-gray-400">
          See README.md and the 4 groups of code provided in the conversation.
        </p>
      </div>
    </div>
  );
}
