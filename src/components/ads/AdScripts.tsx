"use client";

import { useEffect } from "react";

interface AdScriptsProps {
  popunder?: string | null;
  socialbar?: string | null;
  extra?: string | null;
}

function injectHtmlScripts(html: string, marker: string) {
  if (!html || typeof document === "undefined") return;
  // avoid double inject
  if (document.querySelector(`[data-ajira-ad="${marker}"]`)) return;

  const wrap = document.createElement("div");
  wrap.setAttribute("data-ajira-ad", marker);
  wrap.style.display = "none";
  document.body.appendChild(wrap);

  const div = document.createElement("div");
  div.innerHTML = html;

  // external <script src="...">
  div.querySelectorAll("script").forEach((oldScript) => {
    const newScript = document.createElement("script");
    Array.from(oldScript.attributes).forEach((attr) =>
      newScript.setAttribute(attr.name, attr.value)
    );
    if (oldScript.textContent) newScript.textContent = oldScript.textContent;
    document.body.appendChild(newScript);
  });

  // also append non-script nodes if any (rare)
  Array.from(div.childNodes).forEach((node) => {
    if (node.nodeName.toLowerCase() !== "script") {
      wrap.appendChild(node.cloneNode(true));
    }
  });
}

export function AdScripts({ popunder, socialbar, extra }: AdScriptsProps) {
  useEffect(() => {
    try {
      if (popunder) injectHtmlScripts(popunder, "popunder");
      if (socialbar) injectHtmlScripts(socialbar, "socialbar");
      if (extra) injectHtmlScripts(extra, "extra");
    } catch (e) {
      console.warn("Ad inject error", e);
    }
  }, [popunder, socialbar, extra]);

  return null;
}
