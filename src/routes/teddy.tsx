import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/teddy")({
  head: () => ({ meta: [{ title: "Flowers for you 🌹" }] }),
  component: Teddy,
});

function Teddy() {
  const ref = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      const t = ref.current.querySelector(".teddy");
      const text = ref.current.querySelector(".gift-text");
      gsap.set(t, { scale: 0.15, y: 40, opacity: 0.8 });
      const tl = gsap.timeline();
      tl.to(t, { opacity: 1, duration: 0.5 })
        .to(t, { scale: 1, y: 0, duration: 3.2, ease: "power2.out", onUpdate: () => { if (Math.random() < 0.18) sfx.step(); } })
        .to(t, { y: -8, duration: 0.18, repeat: 16, yoyo: true, ease: "sine.inOut" }, "<")
        .to(ref.current.querySelector(".bouquet"), { scale: 1.25, duration: 0.6, ease: "back.out(2)", onStart: () => sfx.sparkle() })
        .call(() => { setArrived(true); fireHearts(); })
        .to(text, { opacity: 1, y: 0, duration: 0.8 });
    })();
  }, []);

  const fireHearts = () => {
    const shapes = ["❤", "💖", "💕"];
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 6, spread: 360, startVelocity: 25, scalar: 1.4,
          shapes: ["circle"] as any,
          colors: ["#ff6b9d", "#ffb3d1", "#e0bbff", "#ffd6e8"],
          origin: { x: 0.5, y: 0.5 },
        });
      }, i * 80);
    }
    void shapes;
  };

  const accept = async () => {
    if (accepted) return;
    setAccepted(true);
    fireHearts();
    sfx.sparkle();
    const { gsap } = await import("gsap");
    gsap.to(ref.current!.querySelector(".teddy"), { scale: 1.15, rotate: -3, duration: 0.4, yoyo: true, repeat: 3 });
    setTimeout(() => nav({ to: "/finale" }), 1800);
  };

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,200,230,0.6),transparent_60%)] pointer-events-none" />
      <div className="teddy relative z-10">
        <TeddySvg />
      </div>
      <div className="gift-text opacity-0 translate-y-4 mt-8">
        <p className="font-display text-3xl sm:text-4xl text-shimmer">These flowers are for you 🌹</p>
        {arrived && !accepted && (
          <button onClick={accept} className="btn-magical mt-6">Accept 💖</button>
        )}
      </div>
    </div>
  );
}

function TeddySvg() {
  return (
    <svg width="240" height="280" viewBox="0 0 240 280">
      {/* ears */}
      <circle cx="60" cy="60" r="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="60" cy="60" r="14" fill="#ffd1e0" />
      <circle cx="180" cy="60" r="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="180" cy="60" r="14" fill="#ffd1e0" />
      {/* head */}
      <circle cx="120" cy="100" r="62" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="100" cy="95" r="6" fill="#3a2530" />
      <circle cx="140" cy="95" r="6" fill="#3a2530" />
      <ellipse cx="120" cy="120" rx="20" ry="14" fill="#ffd1e0" />
      <circle cx="120" cy="115" r="4" fill="#3a2530" />
      <path d="M120 119 Q115 128 110 124 M120 119 Q125 128 130 124" stroke="#3a2530" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* bow */}
      <path d="M150 50 l20 -10 v20 z" fill="#ff7eb6" />
      <path d="M150 50 l20 10 v-20 z" fill="#ff7eb6" />
      <circle cx="150" cy="50" r="4" fill="#ff5e9d" />
      {/* body */}
      <ellipse cx="120" cy="200" rx="58" ry="55" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="120" cy="210" rx="34" ry="32" fill="#ffd1e0" />
      {/* arms holding bouquet */}
      <ellipse cx="70" cy="180" rx="20" ry="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="170" cy="180" rx="20" ry="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      {/* bouquet */}
      <g className="bouquet" style={{ transformOrigin: "120px 165px" }}>
        <rect x="115" y="175" width="10" height="60" fill="#7a4a2a" rx="3" />
        <circle cx="100" cy="160" r="18" fill="#ff5e7e" />
        <circle cx="120" cy="150" r="20" fill="#ff3d6e" />
        <circle cx="140" cy="160" r="18" fill="#ff5e7e" />
        <circle cx="110" cy="170" r="14" fill="#ff7e9c" />
        <circle cx="132" cy="170" r="14" fill="#ff7e9c" />
        <circle cx="100" cy="160" r="6" fill="#ffd1e0" />
        <circle cx="120" cy="150" r="6" fill="#ffd1e0" />
        <circle cx="140" cy="160" r="6" fill="#ffd1e0" />
        <path d="M85 175 q-15 5 -10 30" stroke="#4a8a4a" strokeWidth="3" fill="none" />
        <path d="M155 175 q15 5 10 30" stroke="#4a8a4a" strokeWidth="3" fill="none" />
      </g>
      {/* feet */}
      <ellipse cx="90" cy="255" rx="18" ry="14" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="150" cy="255" rx="18" ry="14" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="90" cy="258" rx="10" ry="6" fill="#ffd1e0" />
      <ellipse cx="150" cy="258" rx="10" ry="6" fill="#ffd1e0" />
    </svg>
  );
}
