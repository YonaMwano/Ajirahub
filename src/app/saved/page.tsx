"use client";

import { useEffect, useState } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";
import { JobCard } from "@/components/jobs/JobCard";
import { getSavedJobIds } from "@/lib/saved-jobs";
import { createClient } from "@/lib/supabase/client";
import type { Job } from "@/types";
import { Heart } from "lucide-react";

export default function SavedPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const ids = getSavedJobIds();
      if (ids.length === 0) {
        setLoading(false);
        return;
      }
      const supabase = createClient();
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .in("id", ids)
        .eq("status", "published");
      setJobs((data as Job[]) || []);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] dark:bg-[#0A0A0A] pb-20 md:pb-0">
      <TopBar />
      <main className="mx-auto max-w-3xl px-4 pt-8">
        <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
          <Heart className="h-6 w-6 text-red-500" />
          Saved Jobs
        </h1>

        {loading ? (
          <p className="text-gray-500">Loading...</p>
        ) : jobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 py-16 text-center">
            <p className="text-gray-500">No saved jobs yet.</p>
            <p className="text-sm text-gray-400 mt-1">
              Tap the heart icon on any job to save it here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
}
