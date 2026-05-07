import { useEffect, useRef } from "react";

export function Butterflies() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { gsap } = await import("gsap");
      if (!mounted || !ref.current) return;
      const els = ref.current.querySelectorAll<HTMLElement>(".bf");
      els.forEach((el, i) => {
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        gsap.set(el, { x: startX, y: startY, scale: 0.6 + Math.random() * 0.7 });
        const move = () => {
          gsap.to(el, {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            duration: 8 + Math.random() * 8,
            ease: "sine.inOut",
            onComplete: move,
          });
        };
        gsap.to(el, { rotation: 15, duration: 1.2 + Math.random(), repeat: -1, yoyo: true, ease: "sine.inOut" });
        setTimeout(move, i * 200);
      });
    })();
    return () => { mounted = false; };
  }, []);
  return (
    <div ref={ref} className="pointer-events-none fixed inset-0 z-[5] overflow-hidden">
      {Array.from({ length: 9 }).map((_, i) => (
        <div key={i} className="bf absolute" style={{ filter: "drop-shadow(0 4px 8px rgba(255,150,200,0.4))" }}>
          <Butterfly hue={i % 3} />
        </div>
      ))}
    </div>
  );
}

function Butterfly({ hue }: { hue: number }) {
  const colors = [
    ["#ffb3d1", "#ff7eb6"],
    ["#e0bbff", "#c89bff"],
    ["#ffd4e5", "#ffa6c9"],
  ][hue];
  return (
    <svg width="44" height="36" viewBox="0 0 44 36" style={{ animation: "flutter 0.4s ease-in-out infinite" }}>
      <defs>
        <radialGradient id={`bg${hue}`}>
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </radialGradient>
      </defs>
      <ellipse cx="12" cy="12" rx="11" ry="9" fill={`url(#bg${hue})`} opacity="0.9" />
      <ellipse cx="32" cy="12" rx="11" ry="9" fill={`url(#bg${hue})`} opacity="0.9" />
      <ellipse cx="12" cy="24" rx="9" ry="7" fill={`url(#bg${hue})`} opacity="0.85" />
      <ellipse cx="32" cy="24" rx="9" ry="7" fill={`url(#bg${hue})`} opacity="0.85" />
      <rect x="21.5" y="8" width="1" height="20" rx="0.5" fill="#6b4a5e" />
    </svg>
  );
}
