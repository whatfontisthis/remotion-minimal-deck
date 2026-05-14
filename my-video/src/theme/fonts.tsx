import { delayRender, continueRender } from "remotion";
import { useEffect, useState } from "react";

let loadPromise: Promise<void> | null = null;

const ensureFonts = () => {
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve) => {
    if (typeof document === "undefined") return resolve();
    const links = [
      "https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.min.css",
      "https://cdn.jsdelivr.net/gh/Joungkyun/font-d2coding/d2coding.css",
    ];
    let pending = links.length;
    links.forEach((href) => {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = href;
      link.onload = () => {
        if (--pending === 0) resolve();
      };
      link.onerror = () => {
        if (--pending === 0) resolve();
      };
      document.head.appendChild(link);
    });
  });
  return loadPromise;
};

export const FontLoader: React.FC = () => {
  const [handle] = useState(() => delayRender("Loading fonts"));
  useEffect(() => {
    ensureFonts().then(() => continueRender(handle));
  }, [handle]);
  return null;
};
