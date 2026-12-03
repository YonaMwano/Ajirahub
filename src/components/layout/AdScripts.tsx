"use client";

import { useEffect } from "react";

export function AdScripts() {
  useEffect(() => {
    // Popunder
    const popunder = document.createElement("script");
    popunder.setAttribute("data-cfasync", "false");
    popunder.src = "https://afders.org/1/3b2ff3fc12f243e1f9bbe5ecbce4a7b2";
    popunder.async = true;
    document.body.appendChild(popunder);

    // Social Bar
    const social = document.createElement("script");
    social.setAttribute("data-cfasync", "false");
    social.src = "https://bicea.org/14/57630f4628228cba79188b7ccc70324a";
    social.async = true;
    document.body.appendChild(social);

    return () => {
      // cleanup not strictly needed for these
    };
  }, []);

  return null;
}
