"use client";

import Link from "next/link";
import { MapPin, Clock, Heart, ArrowRight, BadgeCheck, Star } from "lucide-react";
import { formatSalary, timeAgo, cn } from "@/lib/utils";
import { isJobSaved, toggleSavedJob } from "@/lib/saved-jobs";
import { useState, useEffect } from "react";
import type { Job } from "@/types";

export function JobCard({ job }: { job: Job }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(isJobSaved(job.id));
  }, [job.id]);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSaved(toggleSavedJob(job.id));
  };

  const isNew = new Date(job.posted_at).toDateString() === new Date().toDateString();
  const companyInitial = job.company_name?.charAt(0)?.toUpperCase() || "J";

  return (
    <Link
      href={`/jobs/${job.slug}`}
      className={cn(
        "group relative block rounded-2xl border border-[#E5E5E0] dark:border-[#2A2A2A] bg-white dark:bg-[#141414] p-5 transition-all hover:shadow-md hover:border-[#00A651]/40",
        job.is_featured && "bg-[#FFF9DB] dark:bg-[#2A2500] border-[#FFC700]/50"
      )}
    >
      {job.is_featured && (
        <div className="absolute -top-px left-4 right-4 flex justify-center">
          <span className="inline-flex items-center gap-1 rounded-b-md bg-[#FFC700] px-3 py-0.5 text-xs font-bold text-black">
            <Star className="h-3 w-3 fill-current" />
            FEATURED
          </span>
        </div>
      )}

      {isNew && !job.is_featured && (
        <div className="absolute left-0 top-4 bottom-4 w-1 rounded-full bg-[#00A651]" />
      )}

      <div className={cn("flex gap-4", job.is_featured && "pt-4")}>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#00A651]/10 text-[#00A651] font-bold text-lg">
          {companyInitial}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300 truncate">
                  {job.company_name}
                </span>
                {job.company?.verified && (
                  <BadgeCheck className="h-4 w-4 text-[#00A651] shrink-0" />
                )}
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-gray-400">
                <span>{timeAgo(job.posted_at)}</span>
                {isNew && (
                  <span className="rounded-full bg-[#00A651] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    NEW
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handleSave}
              className={cn(
                "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition",
                saved
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-400 hover:bg-gray-100 dark:hover:bg-[#1A1A1A]"
              )}
              aria-label={saved ? "Unsave job" : "Save job"}
            >
              <Heart className={cn("h-5 w-5", saved && "fill-current")} />
            </button>
          </div>

          <h3 className="mt-2 text-[17px] font-bold leading-snug text-[#0A0A0A] dark:text-white group-hover:text-[#00A651] transition-colors line-clamp-2">
            {job.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F0] dark:bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
              <MapPin className="h-3.5 w-3.5" />
              {job.location}
            </span>
            {job.category && job.category !== "Other" && (
              <span className="inline-flex items-center rounded-full bg-[#00A651]/10 px-2.5 py-1 text-xs font-semibold text-[#00A651]">
                {job.category}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F0] dark:bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
              {formatSalary(job.salary_min, job.salary_max, job.salary_text)}
            </span>
            {job.deadline && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F4F0] dark:bg-[#1A1A1A] px-2.5 py-1 text-xs font-medium text-gray-700 dark:text-gray-300">
                <Clock className="h-3.5 w-3.5" />
                {new Date(job.deadline).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            )}
          </div>
        </div>

        <div className="hidden sm:flex items-center">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A651]/10 text-[#00A651] group-hover:bg-[#00A651] group-hover:text-white transition">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
