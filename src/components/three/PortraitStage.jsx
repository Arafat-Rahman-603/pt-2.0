"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { cn } from "@/lib/utils";

const Portrait3D = dynamic(() => import("./Portrait3D"), { ssr: false, loading: () => null });

let webglSupport;
function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport;
  try {
    const c = document.createElement("canvas");
    webglSupport = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}
const noopSubscribe = () => () => {};

/**
 * Shows the optimized static avatar instantly (LCP-friendly), then defers
 * mounting the interactive WebGL depth portrait until idle so initial paint
 * and hydration stay unblocked.
 */
export default function PortraitStage({ portrait, className }) {
  const ref = useRef(null);
  const webgl = useSyncExternalStore(noopSubscribe, hasWebGL, () => false);
  const [mount3D, setMount3D] = useState(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "100px" });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!webgl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = Boolean(navigator.connection?.saveData);
    if (reduce || saveData) return;

    let cancelled = false;
    let idleId;
    let timerId;
    const start = () => {
      if (!cancelled) setMount3D(true);
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(start, { timeout: 1200 });
    } else {
      timerId = window.setTimeout(start, 550);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timerId !== undefined) window.clearTimeout(timerId);
    };
  }, [webgl]);

  const onReady = useCallback(() => {
    requestAnimationFrame(() => setReady(true));
  }, []);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {/* glow behind the figure */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[42%] aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.35),rgba(129,140,248,0.18)_45%,transparent_70%)] blur-2xl"
      />

      <Image
        src={portrait.image}
        alt={portrait.alt}
        fill
        priority
        fetchPriority="high"
        sizes="(min-width: 1024px) 40vw, 80vw"
        className={cn(
          "object-contain object-bottom transition-opacity duration-700 [mask-image:linear-gradient(to_top,transparent,#000_14%)]",
          ready ? "opacity-0" : "opacity-100"
        )}
      />

      {webgl && mount3D && (
        <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")} aria-hidden="true">
          <Portrait3D image={portrait.image} depth={portrait.depth} active={visible} onReady={onReady} />
        </div>
      )}
    </div>
  );
}
