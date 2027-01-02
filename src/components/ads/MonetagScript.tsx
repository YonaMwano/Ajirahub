"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * In-page push / banner-style ads only.
 * Never on /jobs/* so Apply is not intercepted, and never on
 * admin/login or CV/employer checkout pages.
 */
export function MonetagScript() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof document === "undefined") return;

    if (
      pathname.startsWith("/jobs/") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/cv-service") ||
      pathname.startsWith("/for-employers")
    ) {
      return;
    }

    // In-Page Push (Banner) zone 12623703, supplied by Yona 2027-01-02.
    // Replaces previous in-page push zone 12442930 (not stacked).
    if (!document.querySelector('script[data-ajira-ad="inpage-12623703"]')) {
      const s = document.createElement("script");
      s.dataset.zone = "12623703";
      s.src = "https://nap5k.com/tag.min.js";
      s.async = true;
      s.setAttribute("data-ajira-ad", "inpage-12623703");
      const parent =
        [document.documentElement, document.body].filter(Boolean).pop() ||
        document.body;
      parent.appendChild(s);
    }

    // Extra in-page unit zone 12442731 (if still active)
    if (!document.querySelector('script[data-ajira-ad="tag-12442731"]')) {
      const t = document.createElement("script");
      t.src = "https://5gvci.com/act/files/tag.min.js?z=12442731";
      t.async = true;
      t.setAttribute("data-cfasync", "false");
      t.setAttribute("data-ajira-ad", "tag-12442731");
      document.body.appendChild(t);
    }
  }, [pathname]);

  return null;
}
