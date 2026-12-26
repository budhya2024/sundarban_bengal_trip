"use client";

import { usePathname } from "next/navigation";

const SNOWFLAKES = Array.from({ length: 36 }, (_, i) => {
  const left = ((i * 29 + 7) % 100);
  const size = 3 + (i % 5) * 1.5;
  const duration = 9 + (i % 7) * 2.2;
  const delay = -((i * 1.7) % 14);
  const opacity = 0.35 + ((i % 5) * 0.12);
  const drift = i % 2 === 0 ? 18 : -18;

  return {
    id: i,
    left: `${left}%`,
    size: `${size}px`,
    duration: `${duration}s`,
    delay: `${delay}s`,
    opacity,
    drift: `${drift}px`,
  };
});

export const SnowfallEffect = () => {
  const pathname = usePathname();

  if (pathname?.includes("admin")) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="snowflake absolute -top-4 rounded-full bg-white shadow-[0_0_6px_rgba(255,255,255,0.8)]"
          style={
            {
              left: flake.left,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
