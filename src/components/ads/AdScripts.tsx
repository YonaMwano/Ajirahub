"use client";

import { useEffect } from "react";

interface AdScriptsProps {
  popunder?: string | null;
  socialbar?: string | null;
  extra?: string | null;
}

export function AdScripts({ popunder, socialbar, extra }: AdScriptsProps) {
  useEffect(() => {
    // Inject Popunder
    if (popunder) {
      const div = document.createElement("div");
      div.innerHTML = popunder;
      const scripts = div.querySelectorAll("script");
      scripts.forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        newScript.textContent = oldScript.textContent;
        document.body.appendChild(newScript);
      });
    }

    // Inject Social Bar
    if (socialbar) {
      const div = document.createElement("div");
      div.innerHTML = socialbar;
      const scripts = div.querySelectorAll("script");
      scripts.forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        newScript.textContent = oldScript.textContent;
        document.body.appendChild(newScript);
      });
    }

    // Extra scripts
    if (extra) {
      const div = document.createElement("div");
      div.innerHTML = extra;
      const scripts = div.querySelectorAll("script");
      scripts.forEach((oldScript) => {
        const newScript = document.createElement("script");
        Array.from(oldScript.attributes).forEach((attr) =>
          newScript.setAttribute(attr.name, attr.value)
        );
        newScript.textContent = oldScript.textContent;
        document.body.appendChild(newScript);
      });
    }
  }, [popunder, socialbar, extra]);

  return null;
}
