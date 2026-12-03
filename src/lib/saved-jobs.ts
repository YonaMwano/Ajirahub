"use client";

const KEY = "ajirahub_saved_jobs";

export function getSavedJobIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isJobSaved(id: string): boolean {
  return getSavedJobIds().includes(id);
}

export function toggleSavedJob(id: string): boolean {
  const current = getSavedJobIds();
  let next: string[];
  if (current.includes(id)) {
    next = current.filter((x) => x !== id);
  } else {
    next = [...current, id];
  }
  localStorage.setItem(KEY, JSON.stringify(next));
  return next.includes(id);
}
