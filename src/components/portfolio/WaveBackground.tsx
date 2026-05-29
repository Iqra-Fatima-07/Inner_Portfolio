export function WaveBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "radial-gradient(1200px 600px at 10% 10%, color-mix(in oklab, rgb(var(--neon-1)) 14%, transparent), transparent 60%)," +
          "radial-gradient(900px 500px at 90% 80%, color-mix(in oklab, rgb(var(--neon-2)) 14%, transparent), transparent 60%)," +
          "var(--background)",
      }}
    >
      {/* Layered SVG waves */}
      <svg
        className="absolute inset-0 h-full w-[200%] animate-drift-slow opacity-60"
        viewBox="0 0 2000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="g1" x1="0" x2="1">
            <stop offset="0%" stopColor="rgb(var(--neon-1))" stopOpacity="0.0" />
            <stop offset="50%" stopColor="rgb(var(--neon-1))" stopOpacity="0.55" />
            <stop offset="100%" stopColor="rgb(var(--neon-2))" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="g2" x1="0" x2="1">
            <stop offset="0%" stopColor="rgb(var(--neon-2))" stopOpacity="0.0" />
            <stop offset="50%" stopColor="rgb(var(--neon-2))" stopOpacity="0.5" />
            <stop offset="100%" stopColor="rgb(var(--neon-1))" stopOpacity="0.0" />
          </linearGradient>
          <filter id="blur1"><feGaussianBlur stdDeviation="1.2" /></filter>
        </defs>
        <g filter="url(#blur1)" fill="none" strokeWidth="1.1">
          {Array.from({ length: 28 }).map((_, i) => {
            const y = 80 + i * 28;
            const amp = 60 + (i % 5) * 8;
            return (
              <path
                key={i}
                d={`M0 ${y} C 250 ${y - amp}, 500 ${y + amp}, 750 ${y} S 1250 ${y + amp}, 1500 ${y} S 2000 ${y - amp}, 2000 ${y}`}
                stroke={i % 2 ? "url(#g1)" : "url(#g2)"}
              />
            );
          })}
        </g>
      </svg>

      <svg
        className="absolute inset-0 h-full w-[200%] animate-drift opacity-40"
        viewBox="0 0 2000 1000"
        preserveAspectRatio="none"
      >
        <g fill="none" strokeWidth="0.8" stroke="rgb(var(--neon-1))" strokeOpacity="0.35">
          {Array.from({ length: 22 }).map((_, i) => {
            const y = 60 + i * 38;
            return (
              <path
                key={i}
                d={`M0 ${y} Q 500 ${y - 90} 1000 ${y} T 2000 ${y}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 40%, transparent 0%, color-mix(in oklab, var(--background) 70%, transparent) 100%)",
        }}
      />
    </div>
  );
}