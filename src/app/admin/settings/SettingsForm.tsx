"use client";

import { useState } from "react";

const field =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20";
const label = "block text-sm font-semibold text-gray-900 mb-1.5";
const help = "text-xs text-gray-500 mt-1";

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
        monetag_meta: formData.get("monetag_meta"),
        ad_extra: formData.get("ad_extra"),
        ai_prompt: formData.get("ai_prompt"),
        // clear old adsterra fields
        ad_popunder: "",
        ad_socialbar: "",
        ad_smartlink: "",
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
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 text-gray-900">
      {message && (
        <div
          className={`rounded-lg px-4 py-3 text-sm font-medium ${
            message.includes("success")
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message}
        </div>
      )}

      <section className="rounded-2xl border border-gray-200 bg-white p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
          General
        </h2>
        <div>
          <label className={label}>Site Name</label>
          <input
            name="site_name"
            defaultValue={initial?.site_name || "AjiraHub"}
            className={field}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
          Monetag
        </h2>
        <p className={help}>
          Verification meta is already in the site head. You can store the content
          value here for reference.
        </p>
        <div>
          <label className={label}>Monetag meta content</label>
          <input
            name="monetag_meta"
            defaultValue={
              initial?.monetag_meta ||
              "a24c67a7d454c7beb26d49b14db7f869"
            }
            className={`${field} font-mono text-xs text-gray-800`}
          />
          <p className={help}>
            Live tag: &lt;meta name=&quot;monetag&quot; content=&quot;…&quot; /&gt;
          </p>
        </div>
        <div>
          <label className={label}>Extra ad scripts (optional)</label>
          <textarea
            name="ad_extra"
            rows={3}
            defaultValue={initial?.ad_extra || ""}
            className={`${field} font-mono text-xs text-gray-800`}
            placeholder="Paste extra Monetag / script tags only if needed later"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 space-y-5 shadow-sm">
        <h2 className="text-base font-bold text-gray-900 border-b border-gray-100 pb-3">
          AI prompt
        </h2>
        <div>
          <label className={label}>Custom Groq prompt (optional)</label>
          <textarea
            name="ai_prompt"
            rows={8}
            defaultValue={initial?.ai_prompt || ""}
            className={`${field} text-gray-900`}
            placeholder="Leave empty to use the built-in professional job format."
          />
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="rounded-xl bg-[#00A651] px-6 py-3 text-sm font-semibold text-white hover:bg-[#008C44] disabled:opacity-60 shadow-sm"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
