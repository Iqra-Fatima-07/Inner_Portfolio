import { useEffect, useRef } from "react";

/**
 * Lightweight interactive wire-mesh decoration anchored to the left and
 * right edges of the viewport. Lines flow smoothly and bend toward the
 * cursor — no Three.js, just 2D canvas + sin waves.
 */
export function CornerWires() {
  const leftRef = useRef<HTMLCanvasElement | null>(null);
  const rightRef = useRef<HTMLCanvasElement | null>(null);
  const mouse = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useEffect(() => {
    const canvases: { el: HTMLCanvasElement; side: "left" | "right" }[] = [];
    if (leftRef.current) canvases.push({ el: leftRef.current, side: "left" });
    if (rightRef.current) canvases.push({ el: rightRef.current, side: "right" });
    if (!canvases.length) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      for (const { el } of canvases) {
        const r = el.getBoundingClientRect();
        el.width = Math.max(1, Math.floor(r.width * dpr));
        el.height = Math.max(1, Math.floor(r.height * dpr));
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const LINES = 22;
    let t = 0;
    let raf = 0;

    const draw = () => {
      t += 0.008;
      for (const { el, side } of canvases) {
        const ctx = el.getContext("2d");
        if (!ctx) continue;
        const w = el.width;
        const h = el.height;
        ctx.clearRect(0, 0, w, h);

        const rect = el.getBoundingClientRect();
        const mxLocal = (mouse.current.x - rect.left) * dpr;
        const myLocal = (mouse.current.y - rect.top) * dpr;
        const inside = mxLocal > -200 * dpr && mxLocal < w + 200 * dpr;

        for (let i = 0; i < LINES; i++) {
          const p = i / (LINES - 1);
          // Base curve anchor — lines fan out from the corner
          const baseY = p * h;
          const amp = (side === "left" ? 60 : 60) * dpr * (0.6 + 0.4 * Math.sin(p * 6 + t));

          ctx.beginPath();
          const steps = 28;
          for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const x =
              side === "left"
                ? u * w * 0.95
                : w - u * w * 0.95;
            // base wave
            let y =
              baseY +
              Math.sin(u * 4 + t * 1.4 + p * 3) * amp +
              Math.cos(u * 2.2 - t + p * 2) * amp * 0.4;

            // cursor influence — bend the line toward mouse
            if (inside) {
              const dx = x - mxLocal;
              const dy = y - myLocal;
              const dist2 = dx * dx + dy * dy;
              const radius = 220 * dpr;
              if (dist2 < radius * radius) {
                const f = 1 - Math.sqrt(dist2) / radius;
                y -= dy * 0.35 * f;
              }
            }

            if (s === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }

          const hue = side === "left" ? 265 : 285;
          const alpha = 0.08 + 0.18 * (1 - Math.abs(p - 0.5) * 2);
          ctx.strokeStyle = `hsla(${hue}, 90%, 65%, ${alpha})`;
          ctx.lineWidth = 1 * dpr;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <canvas
        ref={leftRef}
        className="absolute left-0 top-0 h-full w-[34vw] max-w-[520px] opacity-80 mix-blend-screen"
      />
      <canvas
        ref={rightRef}
        className="absolute right-0 top-0 h-full w-[34vw] max-w-[520px] opacity-80 mix-blend-screen"
      />
    </div>
  );
}