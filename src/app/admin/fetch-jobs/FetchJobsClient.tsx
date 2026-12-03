"use client";

import { useState } from "react";
import {
  RefreshCw,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Globe,
  Rss,
  FileInput,
  Sparkles,
} from "lucide-react";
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

type Method = "scrape" | "rss" | "manual" | "ai";

const METHODS: {
  id: Method;
  title: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    id: "scrape",
    title: "Scrape live sites",
    desc: "Read latest posts from careers.mitihani.co.tz & nectapastpapers.com, keep real links, AI formats long descriptions.",
    icon: <Globe className="h-5 w-5" />,
  },
  {
    id: "rss",
    title: "RSS feeds",
    desc: "Pull job feeds from Mitihani / Necta when available. Real article URLs preserved.",
    icon: <Rss className="h-5 w-5" />,
  },
  {
    id: "manual",
    title: "Paste vacancy",
    desc: "Paste job text or URL. AI polishes into a long professional post. You control the link.",
    icon: <FileInput className="h-5 w-5" />,
  },
  {
    id: "ai",
    title: "AI generate",
    desc: "Generate realistic Tanzania jobs with long Mitihani-style descriptions (fallback when sites fail).",
    icon: <Sparkles className="h-5 w-5" />,
  },
];

export function FetchJobsClient({ lastLog }: { lastLog: FetchLog | null }) {
  const [method, setMethod] = useState<Method>("scrape");
  const [manualText, setManualText] = useState("");
  const [manualUrl, setManualUrl] = useState("");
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
      add(`Method: ${method}`);
      if (method === "scrape") add("Reading Mitihani + Necta pages...");
      if (method === "rss") add("Loading RSS feeds...");
      if (method === "manual") add("Polishing your vacancy with AI...");
      if (method === "ai") add("Generating long professional vacancies...");

      const res = await fetch("/admin/api/fetch-jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          method,
          text: manualText,
          url: manualUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        add(`Error: ${data.error || "Failed"}`);
        setRunning(false);
        return;
      }

      add(`Found: ${data.jobs_found ?? 0}`);
      add(`Duplicates skipped: ${data.jobs_duplicates ?? 0}`);
      add(`Ready to publish: ${data.jobs_new ?? 0}`);

      const preview = data.preview || [];
      setNewJobs(preview);
      setSelected(preview.map((j: any) => j.tempId));

      if (preview.length > 0) add("Done. Review links, then publish selected.");
      else add("No new jobs. Try another method.");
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
          `${data.published} jobs published!${
            data.skipped ? ` (${data.skipped} skipped)` : ""
          }`
        );
        setNewJobs([]);
        setSelected([]);
        window.location.href = "/admin/jobs";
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
      {/* Method picker */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold mb-1">Fetch & format jobs</h2>
        <p className="text-sm text-gray-500 mb-4">
          Choose how to collect vacancies. Scrape and RSS keep real application
          pages. Manual is best when you already have a perfect link.
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-6">
          {METHODS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMethod(m.id)}
              className={`text-left rounded-xl border p-4 transition ${
                method === m.id
                  ? "border-[#00A651] bg-green-50 ring-2 ring-[#00A651]/30"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm mb-1">
                <span
                  className={
                    method === m.id ? "text-[#00A651]" : "text-gray-500"
                  }
                >
                  {m.icon}
                </span>
                {m.title}
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">{m.desc}</p>
            </button>
          ))}
        </div>

        {method === "manual" && (
          <div className="mb-6 space-y-3 rounded-xl bg-gray-50 p-4">
            <div>
              <label className="text-xs font-medium text-gray-600">
                Vacancy URL (optional)
              </label>
              <input
                value={manualUrl}
                onChange={(e) => setManualUrl(e.target.value)}
                placeholder="https://careers.mitihani.co.tz/..."
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600">
                Paste full job text
              </label>
              <textarea
                value={manualText}
                onChange={(e) => setManualText(e.target.value)}
                rows={8}
                placeholder="Paste title, company, duties, requirements, how to apply..."
                className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-sm text-gray-500">
            {lastLog ? (
              <>
                Last run:{" "}
                {format(new Date(lastLog.started_at), "d MMM yyyy HH:mm")} •
                New {lastLog.jobs_new}
              </>
            ) : (
              "No previous fetch"
            )}
          </div>

          <button
            onClick={startFetch}
            disabled={
              running ||
              (method === "manual" && !manualText.trim() && !manualUrl.trim())
            }
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00A651] px-6 py-3 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-60 transition"
          >
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Working...
              </>
            ) : (
              <>
                <RefreshCw className="h-4 w-4" />
                Run {METHODS.find((m) => m.id === method)?.title}
              </>
            )}
          </button>
        </div>

        {progress.length > 0 && (
          <div className="mt-6 rounded-xl bg-gray-50 p-4 space-y-2">
            {progress.map((msg, i) => (
              <div key={i} className="flex items-start gap-2 text-sm">
                {msg.startsWith("Error") ? (
                  <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                ) : msg.includes("Done") ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                ) : (
                  <Loader2
                    className={`h-4 w-4 shrink-0 mt-0.5 ${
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
            <h3 className="font-bold">Review before publish ({newJobs.length})</h3>
            <button
              onClick={publishSelected}
              disabled={selected.length === 0 || publishing}
              className="rounded-lg bg-[#00A651] px-4 py-2 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-50"
            >
              {publishing
                ? "Publishing..."
                : `Publish selected (${selected.length})`}
            </button>
          </div>

          <div className="divide-y divide-gray-100 max-h-[32rem] overflow-y-auto">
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
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">
                    {job.description}
                  </p>
                  <p className="text-xs text-[#00A651] mt-1 font-medium">
                    Apply action:{" "}
                    {job.original_url?.startsWith("mailto:")
                      ? "Email CV"
                      : "Open application page"}
                    {job.deadline ? ` • Deadline ${job.deadline}` : ""}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
