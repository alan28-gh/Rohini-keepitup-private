import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { config, media } from "@/content/config";

export const Route = createFileRoute("/wish")({
  head: () => ({ meta: [{ title: "A wish for you 💖" }] }),
  component: Wish,
});

function Wish() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (ref.current) {
        gsap.from(ref.current.querySelector(".photo"), { scale: 0.5, opacity: 0, duration: 1.2, ease: "back.out(1.6)" });
        gsap.from(ref.current.querySelector(".line"), { y: 30, opacity: 0, duration: 1, delay: 0.5, ease: "power2.out" });
        gsap.to(ref.current.querySelector(".photo"), { y: -10, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
    })();
  }, []);

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div className="photo relative w-56 h-56 sm:w-72 sm:h-72 rounded-full glow-border overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-soft via-white to-lavender" />
        <img
          src={media.profile}
          alt={config.name}
          onError={(e) => ((e.currentTarget.style.display = "none"))}
          className="w-full h-full object-cover relative"
        />
        <div className="absolute inset-0 flex items-center justify-center font-display text-7xl text-rose-glow pointer-events-none">
          {config.name[0]}
        </div>
        {[..."💖💕💗💓"].map((h, i) => (
          <div key={i} className="absolute text-2xl"
            style={{
              top: `${20 + Math.sin(i) * 30}%`,
              left: `${50 + Math.cos(i * 1.5) * 70}%`,
              animation: `flutter ${2 + i * 0.3}s ease-in-out infinite`,
            }}>{h}</div>
        ))}
      </div>
      <p className="line font-display text-2xl sm:text-3xl mt-10 max-w-md text-shimmer">{config.wishLine}</p>
      <Link to="/cake" className="btn-magical mt-10">Continue 💕</Link>
    </div>
  );
}
