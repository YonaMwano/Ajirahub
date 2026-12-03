"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Trash2 } from "lucide-react";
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
}

export function JobsTable({ initialJobs }: { initialJobs: Job[] }) {
  const router = useRouter();
  const [jobs, setJobs] = useState(initialJobs);
  const [selected, setSelected] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === jobs.length) setSelected([]);
    else setSelected(jobs.map((j) => j.id));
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

  return (
    <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 px-4 py-3 border-b border-gray-100 bg-gray-50">
        <button
          onClick={() => handleBulk("feature")}
          disabled={selected.length === 0 || loading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-700 hover:bg-amber-100 disabled:opacity-50"
        >
          <Star className="h-3.5 w-3.5" />
          Make Featured
        </button>
        <button
          onClick={() => handleBulk("delete")}
          disabled={selected.length === 0 || loading}
          className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Delete
        </button>
        <span className="text-xs text-gray-400 ml-auto">
          {selected.length} selected
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="px-4 py-3 w-10">
                <input
                  type="checkbox"
                  checked={selected.length === jobs.length && jobs.length > 0}
                  onChange={toggleSelectAll}
                  className="rounded"
                />
              </th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Company</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Source</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Posted</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {jobs.map((job) => (
              <tr key={job.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.includes(job.id)}
                    onChange={() => toggleSelect(job.id)}
                    className="rounded"
                  />
                </td>
                <td className="px-4 py-3 font-medium max-w-xs truncate">
                  {job.title}
                  {job.is_featured && (
                    <span className="ml-1.5 text-amber-500">★</span>
                  )}
                </td>
                <td className="px-4 py-3 text-gray-600">{job.company_name}</td>
                <td className="px-4 py-3 text-gray-500">{job.location}</td>
                <td className="px-4 py-3 text-gray-500">{job.source}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      job.status === "published"
                        ? "bg-green-50 text-green-700"
                        : job.status === "expired"
                        ? "bg-gray-100 text-gray-600"
                        : "bg-yellow-50 text-yellow-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-500">
                  {format(new Date(job.posted_at), "d MMM yyyy")}
                </td>
              </tr>
            ))}
            {jobs.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-16 text-center text-gray-400">
                  No jobs found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
