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
  MapPin,
  Calendar,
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
  application_address?: string | null;
  application_email?: string | null;
}

function siteBase() {
  if (typeof window !== "undefined") return window.location.origin;
  return "https://ajirahub.online";
}

export function JobsTable({ initialJobs }: { initialJobs: Job[] }) {
  const router = useRouter();
  const [jobs, setJobs] = useState(initialJobs);
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    original_url: "",
    application_address: "",
    application_email: "",
    deadline: "",
  });
  const [saving, setSaving] = useState(false);
  const [filter, setFilter] = useState<"published" | "all" | "draft" | "expired">(
    "published"
  );
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    let list = [...jobs];
    if (filter !== "all") list = list.filter((j) => j.status === filter);
    if (q.trim()) {
      const s = q.toLowerCase();
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(s) ||
          j.company_name.toLowerCase().includes(s)
      );
    }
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

  function startEdit(job: Job) {
    setEditingId(job.id);
    setForm({
      original_url: job.original_url || "",
      application_address: job.application_address || "",
      application_email: job.application_email || "",
      deadline: job.deadline ? String(job.deadline).slice(0, 10) : "",
    });
  }

  async function saveEdit(id: string) {
    setSaving(true);
    const res = await fetch("/admin/api/jobs/update-link", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        original_url: form.original_url,
        application_address: form.application_address,
        application_email: form.application_email,
        deadline: form.deadline || null,
      }),
    });
    if (res.ok) {
      setJobs((prev) =>
        prev.map((j) =>
          j.id === id
            ? {
                ...j,
                original_url: form.original_url.trim(),
                application_address: form.application_address.trim() || null,
                application_email: form.application_email.trim() || null,
                deadline: form.deadline || null,
              }
            : j
        )
      );
      setEditingId(null);
    } else {
      const data = await res.json().catch(() => ({}));
      alert(data.error || "Failed to save");
    }
    setSaving(false);
  }

  function shareWhatsApp(job: Job) {
    const pageUrl = `${siteBase()}/jobs/${job.slug || job.id}`;
    const text = `*${job.title}*\n${job.company_name} — ${job.location}\n\nApply / details:\n${pageUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <div className="space-y-4 text-gray-900">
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
            <Star className="h-3.5 w-3.5" /> Feature
          </button>
          <button
            onClick={() => handleBulk("delete")}
            disabled={selected.length === 0 || loading}
            className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </button>
          <span className="text-xs text-gray-500 ml-auto">
            {selected.length} selected · {filtered.length} shown · newest first
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px] sm:min-w-[900px]">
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
                <th className="px-4 py-3 font-semibold min-w-[280px]">
                  Link · Address · Deadline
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
                    <p className="text-[11px] text-gray-400 mt-0.5">{job.source}</p>
                  </td>
                  <td className="px-4 py-3">
                    {editingId === job.id ? (
                      <div className="space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-3">
                        <div>
                          <label className="text-[11px] font-semibold text-gray-600">
                            Apply link
                          </label>
                          <input
                            value={form.original_url}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                original_url: e.target.value,
                              }))
                            }
                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1.5 text-xs font-mono text-gray-900"
                            placeholder="https://... or mailto:..."
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-gray-600">
                            Application address
                          </label>
                          <textarea
                            value={form.application_address}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                application_address: e.target.value,
                              }))
                            }
                            rows={4}
                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1.5 text-xs text-gray-900"
                            placeholder={"The Managing Director\nCompany Ltd\nP.O. Box ...\nDar es Salaam"}
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-gray-600">
                            Application email
                          </label>
                          <input
                            value={form.application_email}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                application_email: e.target.value,
                              }))
                            }
                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1.5 text-xs text-gray-900"
                            placeholder="hr@company.co.tz"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-semibold text-gray-600">
                            Deadline (YYYY-MM-DD)
                          </label>
                          <input
                            type="date"
                            value={form.deadline}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                deadline: e.target.value,
                              }))
                            }
                            className="mt-0.5 w-full rounded-lg border border-gray-300 px-2 py-1.5 text-xs text-gray-900"
                          />
                        </div>
                        <div className="flex gap-2 pt-1">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => saveEdit(job.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-[#00A651] px-2.5 py-1.5 text-xs font-semibold text-white"
                          >
                            <Check className="h-3 w-3" /> Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-300 px-2.5 py-1.5 text-xs text-gray-700"
                          >
                            <X className="h-3 w-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex items-start gap-1.5">
                          <Link2 className="h-3.5 w-3.5 text-gray-400 mt-0.5 shrink-0" />
                          <p className="text-xs text-gray-600 break-all line-clamp-2">
                            {job.original_url || "— no link —"}
                          </p>
                        </div>
                        {job.application_address && (
                          <div className="flex items-start gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-gray-400 mt-0.5 shrink-0" />
                            <p className="text-xs text-gray-600 whitespace-pre-line line-clamp-3">
                              {job.application_address}
                            </p>
                          </div>
                        )}
                        {job.deadline && (
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-gray-400" />
                            <p className="text-xs text-gray-600">
                              Deadline: {job.deadline}
                            </p>
                          </div>
                        )}
                        <div className="flex flex-wrap gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => startEdit(job)}
                            className="inline-flex items-center gap-1 rounded-md border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-800 hover:bg-gray-50"
                          >
                            <Pencil className="h-3 w-3" /> Edit details
                          </button>
                          {job.original_url && (
                            <a
                              href={job.original_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-[#00A651]/40 bg-green-50 px-2 py-1 text-xs font-medium text-[#00A651]"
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
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366]/15 px-2.5 py-1.5 text-xs font-semibold text-[#128C7E] hover:bg-[#25D366]/25"
                      >
                        <Share2 className="h-3.5 w-3.5" /> Share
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
                  <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                    No jobs in this view.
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
