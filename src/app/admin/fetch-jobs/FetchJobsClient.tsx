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
  const [publishing, setPublishing] = useState(false);

  async function startFetch() {
    setRunning(true);
    setProgress([]);
    setNewJobs([]);
    setSelected([]);

    const add = (msg: string) => setProgress((prev) => [...prev, msg]);

    try {
      add("Starting AI Job Fetcher...");
      add("Connecting to Groq (openai/gpt-oss-120b)...");
      add("Searching recent open jobs (last 7 days, deadline not passed)...");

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

      add(`Raw jobs from AI: ${data.jobs_found ?? 0}`);
      if (data.rejected_bad_company > 0) {
        add(`Rejected (bad/unknown company or expired): ${data.rejected_bad_company}`);
      }
      add(`Duplicates skipped: ${data.jobs_duplicates ?? 0}`);
      add(`Clean new jobs ready: ${data.jobs_new ?? 0}`);

      if ((data.preview || []).length === 0) {
        add("No new jobs to show. Click Fetch Now again.");
      } else {
        add("Done! Review and publish below.");
      }

      const preview = data.preview || [];
      setNewJobs(preview);
      setSelected(preview.map((j: any) => j.tempId));
    } catch (err: any) {
      add(`Error: ${err.message}`);
    }

    setRunning(false);
  }

  async function publishSelected() {
    if (selected.length === 0) return;
    setPublishing(true);

    const toPublish = newJobs.filter((j) => selected.includes(j.tempId));

    try {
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
          }\n\nThey will appear on the homepage now.`
        );
        setNewJobs([]);
        setSelected([]);
        // Soft refresh admin
        window.location.href = "/admin/dashboard";
      } else {
        alert(data.error || "Failed to publish");
      }
    } catch (err: any) {
      alert(err.message || "Publish failed");
    }

    setPublishing(false);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold">AI Job Fetcher – Groq</h2>
            {lastLog ? (
              <p className="text-sm text-gray-500 mt-1">
                Last fetch:{" "}
                {format(new Date(lastLog.started_at), "d MMM yyyy HH:mm")} •
                Found: {lastLog.jobs_found} • New: {lastLog.jobs_new} •
                Duplicates: {lastLog.jobs_duplicates}
              </p>
            ) : (
              <p className="text-sm text-gray-500 mt-1">No previous fetch</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Targets recent jobs (last few days) with deadline still open. Rejects Unknown Company.
            </p>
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
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                ) : msg.includes("Done") || msg.includes("ready") ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                ) : (
                  <Loader2
                    className={`h-4 w-4 shrink-0 ${
                      running && i === progress.length - 1
                        ? "animate-spin text-gray-400"
                        : "text-gray-400"
                    }`}
                  />
                )}
                <span>{msg}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {newJobs.length > 0 && (
        <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h3 className="font-bold">
              New Jobs Ready for Review ({newJobs.length})
            </h3>
            <button
              onClick={publishSelected}
              disabled={selected.length === 0 || publishing}
              className="rounded-lg bg-[#00A651] px-4 py-2 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-50"
            >
              {publishing
                ? "Publishing..."
                : `Publish Selected (${selected.length})`}
            </button>
          </div>

          <div className="divide-y divide-gray-100 max-h-[28rem] overflow-y-auto">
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
                  <p className="text-sm text-gray-600 mt-0.5">
                    {job.salary_text}
                    {job.deadline && (
                      <span className="text-gray-400">
                        {" "}
                        • Deadline: {job.deadline}
                      </span>
                    )}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {!running && progress.length > 0 && newJobs.length === 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-800">
          No jobs appeared in the list. Possible reasons:
          <ul className="list-disc ml-5 mt-2 space-y-1">
            <li>All returned jobs were marked as duplicates</li>
            <li>Company names were filtered as invalid</li>
            <li>Groq returned empty or invalid JSON</li>
          </ul>
          <p className="mt-2">Click <strong>Fetch Now</strong> again. Usually the second try returns results.</p>
        </div>
      )}
    </div>
  );
}
