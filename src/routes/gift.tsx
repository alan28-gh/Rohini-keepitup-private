import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/gift")({
  head: () => ({ meta: [{ title: "Gifts for you 💝" }] }),
  component: Gift,
});

function Gift() {
  const ref = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (ref.current) {
        gsap.to(ref.current.querySelector(".box"), { y: -16, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(ref.current.querySelector(".ribbon"), { rotate: 2, duration: 0.8, repeat: -1, yoyo: true, ease: "sine.inOut", transformOrigin: "center" });
      }
    })();
  }, []);

  const open = async () => {
    if (opening) return;
    setOpening(true);
    sfx.open();
    const { gsap } = await import("gsap");
    const lid = ref.current?.querySelector(".lid");
    const glow = ref.current?.querySelector(".glow");
    if (lid) gsap.to(lid, { y: -300, rotate: -25, opacity: 0, duration: 1, ease: "power2.in" });
    if (glow) gsap.to(glow, { opacity: 1, scale: 4, duration: 1.5, ease: "power2.out" });
    setTimeout(() => navigate({ to: "/memory/video" }), 1600);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h2 className="font-display text-5xl text-shimmer mb-2">Gifts For You</h2>
      <p className="font-hand text-2xl text-rose-glow mb-8">tap to unwrap 💝</p>
      <div ref={ref} onClick={open} className="relative cursor-pointer select-none">
        <div className="glow absolute inset-0 bg-[radial-gradient(circle,rgba(255,230,150,0.9),transparent_60%)] opacity-30 scale-100 rounded-full" />
        <svg className="box relative" width="220" height="220" viewBox="0 0 220 220">
          <rect x="20" y="80" width="180" height="120" rx="8" fill="url(#bx)" />
          <rect className="lid" x="10" y="60" width="200" height="40" rx="8" fill="#ff7eb6" />
          <rect className="ribbon" x="100" y="60" width="20" height="140" fill="#fff" />
          <rect className="ribbon" x="20" y="130" width="180" height="20" fill="#fff" />
          <circle cx="110" cy="70" r="22" fill="#fff" />
          <circle cx="95" cy="65" r="12" fill="#ffd1e0" />
          <circle cx="125" cy="65" r="12" fill="#ffd1e0" />
          <defs>
            <linearGradient id="bx" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffb3d1" /><stop offset="100%" stopColor="#ff7eb6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
