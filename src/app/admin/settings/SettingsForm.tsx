"use client";

import { useState } from "react";

export function SettingsForm({ initial }: { initial: any }) {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);

    const res = await fetch("/admin/api/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        site_name: formData.get("site_name"),
        ad_popunder: formData.get("ad_popunder"),
        ad_socialbar: formData.get("ad_socialbar"),
        ad_smartlink: formData.get("ad_smartlink"),
        ad_extra: formData.get("ad_extra"),
        ai_prompt: formData.get("ai_prompt"),
      }),
    });

    if (res.ok) {
      setMessage("Settings saved successfully");
    } else {
      setMessage("Failed to save");
    }
    setSaving(false);
  }

  // Pre-fill with the Adsterra codes the user provided if empty
  const defaultPopunder =
    initial?.ad_popunder ||
    `<script data-cfasync="false" src="https://afders.org/1/3b2ff3fc12f243e1f9bbe5ecbce4a7b2"></script>`;
  const defaultSocial =
    initial?.ad_socialbar ||
    `<script data-cfasync="false" src="https://bicea.org/14/57630f4628228cba79188b7ccc70324a"></script>`;
  const defaultSmartlink =
    initial?.ad_smartlink ||
    `https://arwf.org/4/4dc9d89867fd34b4854ac38af1fdc901`;

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {message && (
        <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1.5">Site Name</label>
          <input
            name="site_name"
            defaultValue={initial?.site_name || "AjiraHub"}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651]"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Adsterra Popunder Code
          </label>
          <textarea
            name="ad_popunder"
            rows={3}
            defaultValue={defaultPopunder}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="Paste Popunder script"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Adsterra Social Bar Code
          </label>
          <textarea
            name="ad_socialbar"
            rows={3}
            defaultValue={defaultSocial}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="Paste Social Bar script"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Adsterra Smartlink
          </label>
          <input
            name="ad_smartlink"
            defaultValue={defaultSmartlink}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Extra Ad Code (future units)
          </label>
          <textarea
            name="ad_extra"
            rows={3}
            defaultValue={initial?.ad_extra || ""}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="Paste any additional ad scripts here"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            AI Search Prompt (Groq)
          </label>
          <textarea
            name="ai_prompt"
            rows={8}
            defaultValue={
              initial?.ai_prompt ||
              "Find latest real job openings in Tanzania from BrighterMonday, ZoomTanzania, Ajira Portal and major company career pages. Only return jobs with real company names (never Unknown, N/A, or empty). Include working application links."
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651]"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl bg-[#00A651] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
