"use client";

import { useState } from "react";
import { RefreshCw, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { format } from "date-fns";

interface FetchLog {
  id: string;
  started_at: string;
  finished_at: string | null;
  status: string;
  jobs_found: number;
  jobs_new: number;
  jobs_duplicates: number;
}

export function FetchJobsClient({ lastLog }: { lastLog: FetchLog | null }) {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<string[]>([]);
  const [newJobs, setNewJobs] = useState<any[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [stats, setStats] = useState<any>(null);

  async function startFetch() {
    setRunning(true);
    setProgress([]);
    setNewJobs([]);
    setSelected([]);
    setStats(null);

    const add = (msg: string) => setProgress((prev) => [...prev, msg]);

    try {
      add("Starting AI Job Fetcher...");
      add("Connecting to Groq (openai/gpt-oss-120b)...");
      add("Searching BrighterMonday, ZoomTanzania, Ajira Portal style jobs...");

      const res = await fetch("/admin/api/fetch-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (!res.ok) {
        add(`Error: ${data.error || "Failed"}`);
        setRunning(false);
        return;
      }

      add(`Raw jobs received: ${data.jobs_found}`);
      if (data.rejected_bad_company > 0) {
        add(`Rejected (bad/unknown company): ${data.rejected_bad_company}`);
      }
      add(`Duplicates skipped: ${data.jobs_duplicates}`);
      add(`Clean new jobs ready: ${data.jobs_new}`);
      add("Done!");

      setStats(data);
      setNewJobs(data.preview || []);
      setSelected((data.preview || []).map((j: any) => j.tempId));
    } catch (err: any) {
      add(`Error: ${err.message}`);
    }

    setRunning(false);
  }

  async function publishSelected() {
    if (selected.length === 0) return;

    const toPublish = newJobs.filter((j) => selected.includes(j.tempId));

    const res = await fetch("/admin/api/fetch-jobs/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jobs: toPublish }),
    });

    const data = await res.json();
    if (res.ok) {
      alert(
        `${data.published} jobs published successfully!${
          data.skipped ? ` (${data.skipped} skipped)` : ""
        }`
      );
      setNewJobs([]);
      setSelected([]);
      window.location.reload();
    } else {
      alert(data.error || "Failed to publish");
    }
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">AI Job Fetcher – Groq</h2>
            {lastLog ? (
              <p className="text-sm text-gray-500 mt-1">
                Last fetch: {format(new Date(lastLog.started_at), "d MMM yyyy HH:mm")} •
                Found: {lastLog.jobs_found} • New: {lastLog.jobs_new} •
                Duplicates: {lastLog.jobs_duplicates}
              </p>
            ) : (
              <p className="text-sm text-gray-500 mt-1">No previous fetch</p>
            )}
          </div>

          <button
            onClick={startFetch}
            disabled={running}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00A651] px-6 py-3 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-60 transition"
          >
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Fetching...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Fetch Now
              </>
            )}
          </button>
        </div>

        {progress.length > 0 && (
          <div className="mt-6 rounded-xl bg-gray-50 p-4 space-y-2">
            {progress.map((msg, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                {msg.startsWith("Error") ? (
                  <AlertCircle className="h-4 w-4 text-red-500" />
                ) : msg === "Done!" ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                )}
                <span>{msg}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {newJobs.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold">
              New Jobs Ready for Review ({newJobs.length})
            </h3>
            <button
              onClick={publishSelected}
              disabled={selected.length === 0}
              className="rounded-lg bg-[#00A651] px-4 py-2 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-50"
            >
              Publish Selected ({selected.length})
            </button>
          </div>

          <div className="divide-y divide-gray-100">
            {newJobs.map((job) => (
              <label
                key={job.tempId}
                className="flex gap-4 px-6 py-4 hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(job.tempId)}
                  onChange={() => {
                    setSelected((prev) =>
                      prev.includes(job.tempId)
                        ? prev.filter((id) => id !== job.tempId)
                        : [...prev, job.tempId]
                    );
                  }}
                  className="mt-1 rounded"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{job.title}</p>
                  <p className="text-sm text-gray-500">
                    {job.company_name} • {job.location} • {job.source}
                  </p>
                  {job.salary_text && (
                    <p className="text-sm text-gray-600 mt-0.5">{job.salary_text}</p>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
