"use client";

import { useEffect, useRef } from "react";

export function RetroComputer() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      try {
        const { mountComputer } = await import("./computer-scene");
        if (!cancelled && !motion.matches && !dispose) {
          dispose = mountComputer(canvas);
        }
      } catch {
        // Keep the prerendered frame if the module or WebGL fails to load.
      }
    });

    function syncMotion() {
      if (motion.matches) {
        observer.disconnect();
        dispose?.();
        dispose = undefined;
      } else if (canvas) {
        observer.observe(canvas);
      }
    }
    syncMotion();
    motion.addEventListener("change", syncMotion);
    return () => {
      cancelled = true;
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      dispose?.();
    };
  }, []);

  return (
    <div className="retro-computer" aria-hidden="true">
      <canvas ref={ref} width={1120} height={800} />
    </div>
  );
}
