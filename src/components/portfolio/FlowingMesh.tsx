import { useEffect, useRef } from "react";

/**
 * Full-viewport flowing wire-mesh background. Renders a set of long
 * horizontal sine ribbons that wobble continuously. Pure 2D canvas,
 * no pointer interaction — optimised to stay smooth in production.
 */
export function FlowingMesh() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let w = 0;
    let h = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(r.width * dpr));
      h = Math.max(1, Math.floor(r.height * dpr));
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener("resize", resize);

    const isDark = () => document.documentElement.classList.contains("dark");

    const LINES = 38;
    const STEPS = 56;
    let t = 0;
    let raf = 0;
    let paused = false;
    const onVis = () => { paused = document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    // throttle to ~30fps to dramatically cut CPU/GPU cost
    let last = 0;
    const FRAME_MS = 1000 / 30;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (paused) return;
      if (now - last < FRAME_MS) return;
      last = now;
      t += 0.02;
      ctx.clearRect(0, 0, w, h);

      const dark = isDark();
      ctx.globalCompositeOperation = dark ? "lighter" : "source-over";

      for (let i = 0; i < LINES; i++) {
        const p = i / (LINES - 1);
        const baseY = h * 0.5 + (p - 0.5) * h * 0.95;
        const amp = (60 + 40 * Math.sin(p * 5 + t * 0.7)) * dpr;
        const freq = 1.6 + Math.sin(p * 3.1) * 0.6;
        const phase = t * (0.8 + p * 0.4) + p * 6;

        ctx.beginPath();
        for (let s = 0; s <= STEPS; s++) {
          const u = s / STEPS;
          const x = u * w;
          const y =
            baseY +
            Math.sin(u * Math.PI * 2 * freq + phase) * amp +
            Math.cos(u * Math.PI * 2 * (freq * 0.5) - phase * 0.6) * amp * 0.35;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        // Color: blend between two neon hues across the band
        const hue = 250 + p * 60; // 250 (blue) -> 310 (pink)
        const sat = dark ? 95 : 80;
        const lit = dark ? 62 : 55;
        const fade = 1 - Math.abs(p - 0.5) * 1.4;
        const alpha = (dark ? 0.18 : 0.14) + Math.max(0, fade) * (dark ? 0.22 : 0.18);

        ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${lit}%, ${alpha})`;
        ctx.lineWidth = (dark ? 1.0 : 0.9) * dpr;
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-[5] h-full w-full opacity-90"
    />
  );
}