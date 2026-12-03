"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Star,
  Trash2,
  Share2,
  ExternalLink,
  Pencil,
  Check,
  X,
  Link2,
} from "lucide-react";
import { format } from "date-fns";

interface Job {
  id: string;
  title: string;
  company_name: string;
  location: string;
  source: string;
  status: string;
  is_featured: boolean;
  posted_at: string;
  created_at?: string;
  original_url?: string;
  slug?: string;
  deadline?: string | null;
}

function siteBase() {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return "https://ajirahub.online";
}

export function JobsTable({ initialJobs }: { initialJobs: Job[] }) {
  const router = useRouter();
  const [jobs, setJobs] = useState(initialJobs);
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState("");
  const [savingLink, setSavingLink] = useState(false);
  const [filter, setFilter] = useState<"published" | "all" | "draft" | "expired">(
    "published"
  );
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    let list = [...jobs];
    if (filter !== "all") {
      list = list.filter((j) => j.status === filter);
    }
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(s) ||
          j.company_name.toLowerCase().includes(s)
      );
    }
    // newest first
    list.sort((a, b) => {
      const da = new Date(a.created_at || a.posted_at).getTime();
      const db = new Date(b.created_at || b.posted_at).getTime();
      return db - da;
    });
    return list;
  }, [jobs, filter, q]);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === filtered.length) setSelected([]);
    else setSelected(filtered.map((j) => j.id));
  };

  async function handleBulk(action: "delete" | "feature" | "unfeature") {
    if (selected.length === 0) return;
    setLoading(true);

    const res = await fetch("/admin/api/jobs/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selected, action }),
    });

    if (res.ok) {
      if (action === "delete") {
        setJobs((prev) => prev.filter((j) => !selected.includes(j.id)));
      } else {
        setJobs((prev) =>
          prev.map((j) =>
            selected.includes(j.id)
              ? { ...j, is_featured: action === "feature" }
              : j
          )
        );
      }
      setSelected([]);
      router.refresh();
    }
    setLoading(false);
  }

  function startEditLink(job: Job) {
    setEditingId(job.id);
    setEditUrl(job.original_url || "");
  }

  async function saveLink(id: string) {
    setSavingLink(true);
    const res = await fetch("/admin/api/jobs/update-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, original_url: editUrl }),
    });
    if (res.ok) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === id ? { ...j, original_url: editUrl.trim() } : j
        )
      );
      setEditingId(null);
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Failed to save link");
    }
    setSavingLink(false);
  }

  function shareWhatsApp(job: Job) {
    const pageUrl = `${siteBase()}/jobs/${job.slug || job.id}`;
    const text = `*${job.title}*\n${job.company_name} — ${job.location}\n\nApply / details:\n${pageUrl}`;
    const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(wa, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="space-y-4 text-gray-900">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search title or company..."
          className="w-full sm:max-w-xs rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900 outline-none focus:border-[#00A651]"
        />
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["published", "Published"],
              ["all", "All"],
              ["draft", "Draft"],
              ["expired", "Expired"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                filter === id
                  ? "bg-[#00A651] text-white"
                  : "bg-white border border-gray-300 text-gray-700"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center gap-3 px-4 py-3 border-b border-gray-100 bg-gray-50">
          <button
            onClick={() => handleBulk("feature")}
            disabled={selected.length === 0 || loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100 disabled:opacity-50"
          >
            <Star className="h-3.5 w-3.5" />
            Feature
          </button>
          <button
            onClick={() => handleBulk("delete")}
            disabled={selected.length === 0 || loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
          <span className="text-xs text-gray-500 ml-auto">
            {selected.length} selected · {filtered.length} shown · newest first
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="bg-gray-50 text-left text-gray-600">
              <tr>
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={
                      selected.length === filtered.length && filtered.length > 0
                    }
                    onChange={toggleSelectAll}
                    className="rounded"
                  />
                </th>
                <th className="px-4 py-3 font-semibold">Job</th>
                <th className="px-4 py-3 font-semibold min-w-[220px]">
                  Apply link (editable)
                </th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Posted</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50 align-top">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.includes(job.id)}
                      onChange={() => toggleSelect(job.id)}
                      className="rounded"
                    />
                  </td>
                  <td className="px-4 py-3 max-w-xs">
                    <p className="font-semibold text-gray-900 leading-snug">
                      {job.title}
                      {job.is_featured && (
                        <span className="ml-1.5 text-amber-500">★</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {job.company_name} · {job.location}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {job.source}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    {editingId === job.id ? (
                      <div className="flex flex-col gap-2">
                        <input
                          value={editUrl}
                          onChange={(e) => setEditUrl(e.target.value)}
                          className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-xs font-mono text-gray-900"
                          placeholder="https://... or mailto:..."
                        />
                        <div className="flex gap-2">
                          <button
                            type="button"
                            disabled={savingLink}
                            onClick={() => saveLink(job.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#00A651] px-2 py-1 text-xs font-semibold text-white"
                          >
                            <Check className="h-3 w-3" /> Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2 py-1 text-xs text-gray-700"
                          >
                            <X className="h-3 w-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex items-start gap-2">
                          <Link2 className="h-3.5 w-3.5 text-gray-400 mt-0.5 shrink-0" />
                          <p className="text-xs text-gray-600 break-all line-clamp-2">
                            {job.original_url || "— no link —"}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => startEditLink(job)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-800 hover:bg-gray-50"
                          >
                            <Pencil className="h-3 w-3" /> Edit link
                          </button>
                          {job.original_url && (
                            <a
                              href={job.original_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[#00A651]/40 bg-green-50 px-2 py-1 text-xs font-medium text-[#00A651] hover:bg-green-100"
                            >
                              <ExternalLink className="h-3 w-3" /> Open apply
                            </a>
                          )}
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                        job.status === "published"
                          ? "bg-green-50 text-green-800"
                          : job.status === "expired"
                            ? "bg-gray-100 text-gray-600"
                            : "bg-yellow-50 text-yellow-800"
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">
                    {format(
                      new Date(job.created_at || job.posted_at),
                      "d MMM yyyy HH:mm"
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => shareWhatsApp(job)}
                        title="Share to WhatsApp"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/15 px-2.5 py-1.5 text-xs font-semibold text-[#128C7E] hover:bg-[#25D366]/25"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        Share
                      </button>
                      {job.slug && (
                        <a
                          href={`/jobs/${job.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
                        >
                          View
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-gray-500"
                  >
                    No jobs in this view. Publish from Fetch Jobs first.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
