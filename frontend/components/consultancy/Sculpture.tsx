"use client";
import { useEffect, useRef } from "react";
export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const device = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    if (
      (device.deviceMemory ?? 8) <= 2 ||
      device.hardwareConcurrency <= 2 ||
      device.connection?.saveData
    )
      return;
    let generation = 0,
      dispose: (() => void) | undefined;
    function stop() {
      generation++;
      dispose?.();
      dispose = undefined;
      delete canvas.dataset.ready;
    }
    async function load() {
      stop();
      if (motion.matches) return;
      const id = generation;
      try {
        const context = canvas.getContext("webgl2", {
          alpha: true,
          antialias: true,
          failIfMajorPerformanceCaveat: true,
        });
        if (!context) return;
        const { mountRibbon } = await import("./ribbon");
        if (id !== generation) return;
        const cleanup = await mountRibbon(canvas, context);
        if (id === generation) dispose = cleanup;
        else cleanup?.();
      } catch {
        delete canvas.dataset.ready;
      }
    }
    function lost(e: Event) {
      e.preventDefault();
      stop();
    }
    motion.addEventListener("change", load);
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", load);
    // The first frame is a render of this same mesh. Defer GPU setup until visitor intent.
    const events = ["pointermove", "pointerdown", "scroll"] as const;
    function detach() {
      for (const event of events) window.removeEventListener(event, activate);
    }
    function activate() {
      detach();
      void load();
    }
    for (const event of events)
      window.addEventListener(event, activate, { passive: true });
    return () => {
      detach();
      stop();
      motion.removeEventListener("change", load);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", load);
    };
  }, []);
  return (
    <div className="scenery" aria-hidden="true">
      <div className="orbit">
        <i />
      </div>
      <div className="sculpture">
        <canvas ref={ref} />
        <div className="still" />
      </div>
    </div>
  );
}
