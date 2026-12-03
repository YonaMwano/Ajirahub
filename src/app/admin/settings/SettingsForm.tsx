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
        adsterra_popunder: formData.get("adsterra_popunder"),
        adsterra_socialbar: formData.get("adsterra_socialbar"),
        adsterra_smartlink: formData.get("adsterra_smartlink"),
        adsterra_code: formData.get("adsterra_code"),
        monetag_code: formData.get("monetag_code"),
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

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {message && (
        <div className="rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="font-bold text-gray-900">General</h2>
        <div>
          <label className="block text-sm font-medium mb-1.5">Site Name</label>
          <input
            name="site_name"
            defaultValue={initial?.site_name || "AjiraHub"}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651]"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="font-bold text-gray-900">Adsterra Ad Units</h2>
        <p className="text-xs text-gray-500">
          Paste the full script or link. These will be injected on the public site.
        </p>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Popunder Script
          </label>
          <textarea
            name="adsterra_popunder"
            rows={2}
            defaultValue={
              initial?.adsterra_popunder ||
              `<script data-cfasync="false" src="https://afders.org/1/3b2ff3fc12f243e1f9bbe5ecbce4a7b2"></script>`
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Social Bar Script
          </label>
          <textarea
            name="adsterra_socialbar"
            rows={2}
            defaultValue={
              initial?.adsterra_socialbar ||
              `<script data-cfasync="false" src="https://bicea.org/14/57630f4628228cba79188b7ccc70324a"></script>`
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Smartlink URL
          </label>
          <input
            name="adsterra_smartlink"
            defaultValue={
              initial?.adsterra_smartlink ||
              "https://arwf.org/4/4dc9d89867fd34b4854ac38af1fdc901"
            }
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Extra Adsterra Code (optional)
          </label>
          <textarea
            name="adsterra_code"
            rows={3}
            defaultValue={initial?.adsterra_code || ""}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="Paste any additional Adsterra scripts here"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1.5">
            Monetag Code (optional)
          </label>
          <textarea
            name="monetag_code"
            rows={3}
            defaultValue={initial?.monetag_code || ""}
            className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651] font-mono text-xs"
            placeholder="Paste Monetag scripts here"
          />
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="font-bold text-gray-900">AI Prompt</h2>
        <textarea
          name="ai_prompt"
          rows={6}
          defaultValue={
            initial?.ai_prompt ||
            "Find latest job openings in Tanzania from ZoomTanzania, BrighterMonday and official sources. Focus on Dar es Salaam, Arusha, Mwanza, Dodoma, Zanzibar and remote roles. Return clean structured data."
          }
          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#00A651]"
        />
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
