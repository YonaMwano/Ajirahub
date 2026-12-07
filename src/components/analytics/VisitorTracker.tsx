"use client";

import { useEffect } from "react";

/** Counts one visit per browser tab session per day */
export function VisitorTracker() {
  useEffect(() => {
    try {
      const key = `ajira_visit_${new Date().toISOString().slice(0, 10)}`;
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
      fetch("/api/track-visit", { method: "POST", keepalive: true }).catch(
        () => {}
      );
    } catch {
      // ignore
    }
  }, []);

  return null;
}
