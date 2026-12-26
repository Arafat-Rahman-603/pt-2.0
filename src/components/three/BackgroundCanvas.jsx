"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// WebGL is client-only and non-critical → stagger mount after LCP/portrait idle.
const BackgroundScene = dynamic(() => import("./BackgroundScene"), {
  ssr: false,
  loading: () => null,
});

export default function BackgroundCanvas() {
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection?.saveData);
    if (reduce || saveData) return;

    let cancelled = false;
    let idleId;
    let innerTimer;
    const outerTimer = window.setTimeout(() => {
      if (cancelled) return;
      const start = () => {
        if (!cancelled) setMountScene(true);
      };
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(start, { timeout: 1800 });
      } else {
        innerTimer = window.setTimeout(start, 250);
      }
    }, 900);

    return () => {
      cancelled = true;
      window.clearTimeout(outerTimer);
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (innerTimer !== undefined) window.clearTimeout(innerTimer);
    };
  }, []);

  return (
    <div className="bg-canvas" aria-hidden="true">
      {/* static gradient shown instantly; WebGL fades in on top */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(34,211,238,0.10),transparent_50%),radial-gradient(ellipse_at_90%_30%,rgba(129,140,248,0.10),transparent_45%),radial-gradient(ellipse_at_50%_100%,rgba(192,132,252,0.08),transparent_50%)]" />
      {mountScene && <BackgroundScene />}
    </div>
  );
}
