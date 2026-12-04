"use client";

import { useEffect } from "react";

/** Loads Monetag zone tag once on the public site */
export function MonetagScript() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.querySelector('script[data-ajira-monetag="320593"]')) return;

    const s = document.createElement("script");
    s.src = "https://quge5.com/88/tag.min.js";
    s.async = true;
    s.setAttribute("data-zone", "320593");
    s.setAttribute("data-cfasync", "false");
    s.setAttribute("data-ajira-monetag", "320593");
    document.body.appendChild(s);
  }, []);

  return null;
}
