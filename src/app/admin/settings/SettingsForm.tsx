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
          Adsterra Ads
        </h2>
        <p className={help}>
          Paste full script tags from Adsterra. They load on the public site only
          (not admin). Smartlink can be used on “Sponsored” buttons.
        </p>

        <div>
          <label className={label}>Popunder unit code</label>
          <textarea
            name="ad_popunder"
            rows={3}
            defaultValue={defaultPopunder}
            className={`${field} font-mono text-xs text-gray-800`}
            placeholder='<script data-cfasync="false" src="https://..."></script>'
          />
          <p className={help}>Zone: Popunder_1</p>
        </div>

        <div>
          <label className={label}>Social Bar unit code</label>
          <textarea
            name="ad_socialbar"
            rows={3}
            defaultValue={defaultSocial}
            className={`${field} font-mono text-xs text-gray-800`}
            placeholder='<script data-cfasync="false" src="https://..."></script>'
          />
          <p className={help}>Zone: SocialBar_1</p>
        </div>

        <div>
          <label className={label}>Smartlink URL</label>
          <input
            name="ad_smartlink"
            defaultValue={defaultSmartlink}
            className={`${field} font-mono text-xs text-gray-800`}
            placeholder="https://arwf.org/..."
          />
          <p className={help}>Zone: Smartlink_1 — used for sponsored CTA links</p>
        </div>

        <div>
          <label className={label}>Extra ad units (optional)</label>
          <textarea
            name="ad_extra"
            rows={3}
            defaultValue={initial?.ad_extra || ""}
            className={`${field} font-mono text-xs text-gray-800`}
            placeholder="Paste additional Adsterra / Monetag scripts"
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
            placeholder="Leave empty to use the built-in Mitihani-style prompt. Only override if you need special instructions."
          />
          <p className={help}>
            Used only by the “AI generate” fetch method. Scrape / RSS / Manual ignore this.
          </p>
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
