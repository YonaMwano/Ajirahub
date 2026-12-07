"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ad scripts load ONLY on list pages (home, saved).
 * Never on /jobs/* so "Apply" clicks are not intercepted by vignette/popunder.
 */
export function MonetagScript() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof document === "undefined") return;

    // Skip job detail, admin, and API routes
    if (
      pathname.startsWith("/jobs/") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api")
    ) {
      return;
    }

    // Vignette zone 12442730
    if (!document.querySelector('script[data-ajira-ad="vignette-12442730"]')) {
      const s = document.createElement("script");
      s.dataset.zone = "12442730";
      s.src = "https://n6wxm.com/vignette.min.js";
      s.setAttribute("data-ajira-ad", "vignette-12442730");
      const parent =
        [document.documentElement, document.body].filter(Boolean).pop() ||
        document.body;
      parent.appendChild(s);
    }

    // Tag zone 12442731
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
