"use client";

import { useEffect } from "react";

/** Ad network scripts (vignette + tag) */
export function MonetagScript() {
  useEffect(() => {
    if (typeof document === "undefined") return;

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
  }, []);

  return null;
}
