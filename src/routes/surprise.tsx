import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/surprise")({
  head: () => ({ meta: [{ title: "One more surprise 💖" }] }),
  component: Surprise,
});

function Surprise() {
  const ref = useRef<HTMLDivElement>(null);
  const [opening, setOpening] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      const box = ref.current.querySelector(".sbox");
      gsap.to(box, { rotation: 4, duration: 0.15, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(ref.current.querySelector(".gold"), { opacity: 0.9, scale: 1.4, duration: 1.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    })();
  }, []);

  const open = async () => {
    if (opening) return;
    setOpening(true);
    sfx.open();
    const { gsap } = await import("gsap");
    gsap.to(ref.current!.querySelector(".gold"), { scale: 8, opacity: 1, duration: 1.2 });
    setTimeout(() => nav({ to: "/teddy" }), 1300);
  };

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h2 className="font-display text-5xl text-shimmer mb-3">One More Surprise</h2>
      <p className="font-hand text-2xl text-rose-glow mb-8">tap me 💖</p>
      <div onClick={open} className="relative cursor-pointer">
        <div className="gold absolute inset-0 bg-[radial-gradient(circle,#ffe6a0,transparent_60%)] opacity-50 scale-100 rounded-full blur-xl" />
        <svg className="sbox relative" width="200" height="200" viewBox="0 0 220 220">
          <rect x="20" y="80" width="180" height="120" rx="8" fill="url(#sg)" />
          <rect x="10" y="60" width="200" height="40" rx="8" fill="#c89bff" />
          <rect x="100" y="60" width="20" height="140" fill="#ffe6a0" />
          <rect x="20" y="130" width="180" height="20" fill="#ffe6a0" />
          <defs>
            <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0bbff" /><stop offset="100%" stopColor="#c89bff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}
