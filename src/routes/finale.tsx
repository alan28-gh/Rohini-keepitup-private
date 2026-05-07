import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { config } from "@/content/config";

export const Route = createFileRoute("/finale")({
  head: () => ({ meta: [{ title: "Forever yours 💖" }] }),
  component: Finale,
});

function Finale() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (ref.current) {
        gsap.from(ref.current.querySelectorAll(".reveal"), { opacity: 0, y: 30, stagger: 0.3, duration: 1, ease: "power2.out" });
      }
      const id = setInterval(() => {
        confetti({ particleCount: 60, spread: 100, origin: { x: Math.random(), y: 0.4 + Math.random() * 0.3 },
          colors: ["#ff8fb1", "#ffc1d8", "#e0bbff", "#fff", "#ffd6a5"] });
      }, 1100);
      return () => clearInterval(id);
    })();
  }, []);
  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="text-8xl reveal">🧸💖</div>
      <h1 className="reveal font-display text-5xl sm:text-6xl text-shimmer mt-6">
        Forever, my {config.name}
      </h1>
      <p className="reveal font-hand text-2xl text-rose-glow mt-4 max-w-md">
        Thank you for being you. Here's to a year as beautiful as your smile. 💕
      </p>
      <Link to="/" className="btn-magical mt-10 reveal">Replay the magic ✨</Link>
    </div>
  );
}
