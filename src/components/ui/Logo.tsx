import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, admin = false }: { className?: string; admin?: boolean }) {
  return (
    <Link href={admin ? "/admin/dashboard" : "/"} className={cn("flex items-center gap-2.5", className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A651] text-white font-bold text-lg shadow-sm">
        A
      </div>
      <span className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
        AjiraHub{admin && <span className="text-sm font-medium text-gray-500 dark:text-gray-400 ml-1.5">Admin</span>}
      </span>
    </Link>
  );
}
