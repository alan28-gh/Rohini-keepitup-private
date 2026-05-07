import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef, useState } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/cake")({
  head: () => ({ meta: [{ title: "Make a wish 🎂" }] }),
  component: Cake,
});

function Cake() {
  const [blown, setBlown] = useState(false);
  const navigate = useNavigate();
  const ref = useRef<HTMLDivElement>(null);

  const blow = async () => {
    if (blown) return;
    setBlown(true);
    sfx.blow();
    const { gsap } = await import("gsap");
    if (ref.current) {
      gsap.to(ref.current.querySelectorAll(".flame"), { scale: 0, opacity: 0, y: -20, duration: 0.5, stagger: 0.05 });
      gsap.to(ref.current.querySelectorAll(".smoke"), { opacity: 1, y: -80, duration: 1.2, stagger: 0.05 });
      gsap.to(ref.current.querySelector(".cake"), { scale: 1.05, duration: 0.4, yoyo: true, repeat: 1 });
    }
    setTimeout(() => sfx.pop(), 300);
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.6 }, colors: ["#ff8fb1", "#ffc1d8", "#e0bbff", "#fff", "#ffd6a5"] });
    setTimeout(() => confetti({ particleCount: 150, angle: 60, spread: 60, origin: { x: 0, y: 0.7 } }), 200);
    setTimeout(() => confetti({ particleCount: 150, angle: 120, spread: 60, origin: { x: 1, y: 0.7 } }), 400);
    setTimeout(() => navigate({ to: "/gift" }), 2200);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <p className="font-hand text-3xl text-rose-glow mb-6">Tap the cake to make a wish 🎂</p>
      <div ref={ref} onClick={blow} className="cursor-pointer select-none">
        <svg className="cake" width="280" height="300" viewBox="0 0 280 300">
          {/* candles */}
          {[80, 140, 200].map((x, i) => (
            <g key={i}>
              <rect x={x - 4} y="60" width="8" height="50" rx="2" fill="#fff" stroke="#ffb3d1" />
              <ellipse className="flame" cx={x} cy="55" rx="6" ry="12" fill="url(#flame)" />
              <circle className="smoke" cx={x} cy="50" r="6" fill="#ddd" opacity="0" />
            </g>
          ))}
          {/* tiers */}
          <ellipse cx="140" cy="120" rx="80" ry="14" fill="#ffd1e0" />
          <rect x="60" y="120" width="160" height="70" fill="url(#tier1)" />
          <ellipse cx="140" cy="190" rx="80" ry="14" fill="#ff9ec3" />
          <ellipse cx="140" cy="200" rx="110" ry="16" fill="#ffd1e0" />
          <rect x="30" y="200" width="220" height="70" fill="url(#tier2)" />
          <ellipse cx="140" cy="270" rx="110" ry="16" fill="#ff9ec3" />
          {/* drips */}
          {[80,110,140,170,200].map((x,i)=>(<path key={i} d={`M${x} 120 q-5 18 0 26`} stroke="#ff9ec3" strokeWidth="6" fill="none" strokeLinecap="round" />))}
          <defs>
            <linearGradient id="flame" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff5b0" /><stop offset="60%" stopColor="#ffae42" /><stop offset="100%" stopColor="#ff6a00" />
            </linearGradient>
            <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff0f6" /><stop offset="100%" stopColor="#ffd1e0" />
            </linearGradient>
            <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffe4ef" /><stop offset="100%" stopColor="#ffb3d1" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {/* peeking teddy */}
      <div className="absolute bottom-0 right-2 text-6xl select-none animate-[flutter_3s_ease-in-out_infinite]">🧸</div>
    </div>
  );
}
