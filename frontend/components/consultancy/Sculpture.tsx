"use client";
import { useEffect, useRef } from "react";
export function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    canvas.closest(".scenery")?.setAttribute("data-mounted", "");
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
    async function load(event?: Event) {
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
        const cleanup = await mountRibbon(
          canvas,
          context,
          event instanceof PointerEvent ? event : undefined,
        );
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
    function activate(event: Event) {
      // A menu or theme change should not compete with WebGL initialization.
      if (event.type !== "scroll" && event.target instanceof Element) {
        if (
          !event.target.closest(".signature") ||
          event.target.closest("a, button")
        )
          return;
      }
      detach();
      canvas.closest(".signature")?.setAttribute("data-exploring", "");
      void load(event);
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
        <svg
          className="orbit-track"
          viewBox="0 0 690 226"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="orbit-ink" x1="18%" y1="-6%" x2="82%" y2="106%">
              <stop offset=".08" stopColor="currentColor" stopOpacity="0" />
              <stop offset=".4" stopColor="currentColor" />
              <stop offset=".78" stopColor="currentColor" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse
            cx="345"
            cy="113"
            rx="344"
            ry="112"
            stroke="url(#orbit-ink)"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <svg className="orbit-star" viewBox="0 0 25 36">
          <path d="M12.5 0 14 16 25 18 14 19.5 12.5 36 11 19.5 0 18 11 16Z" />
        </svg>
      </div>
      <div className="sculpture">
        <canvas ref={ref} />
        <div className="still" />
      </div>
    </div>
  );
}
