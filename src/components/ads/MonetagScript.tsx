"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * In-page push / banner-style ads only.
 * Never on /jobs/* so Apply is not intercepted.
 */
export function MonetagScript() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof document === "undefined") return;

    if (
      pathname.startsWith("/jobs/") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/api")
    ) {
      return;
    }

    // In-Page Push zone 12442930
    if (!document.querySelector('script[data-ajira-ad="inpage-12442930"]')) {
      const s = document.createElement("script");
      s.dataset.zone = "12442930";
      s.src = "https://nap5k.com/tag.min.js";
      s.setAttribute("data-ajira-ad", "inpage-12442930");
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
