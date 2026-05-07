import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";
import { config } from "@/content/config";

export const Route = createFileRoute("/fireworks")({
  head: () => ({ meta: [{ title: `Happy Birthday ${config.name} 💖` }] }),
  component: Fireworks,
});

function Fireworks() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { gsap } = await import("gsap");
      const burst = (x: number, y: number) => {
        sfx.firework();
        confetti({
          particleCount: 80,
          spread: 80,
          startVelocity: 35,
          origin: { x, y },
          colors: ["#ff8fb1", "#ffc1d8", "#e0bbff", "#fff5fa", "#ffd6a5"],
          scalar: 1.1,
        });
      };
      const launch = () => {
        if (!mounted) return;
        const x = 0.2 + Math.random() * 0.6;
        burst(x, 0.3 + Math.random() * 0.2);
      };
      // initial barrage
      [0, 200, 400, 700, 1000, 1300].forEach((d) => setTimeout(launch, d));
      const id = setInterval(launch, 900);
      // title
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 60, opacity: 0, scale: 0.7, filter: "blur(20px)" },
          { y: 0, opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.4, delay: 0.6, ease: "power3.out" },
        );
      }
      return () => { clearInterval(id); };
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <div ref={titleRef} className="opacity-0">
        <p className="font-hand text-3xl text-rose-glow mb-2">It's finally here...</p>
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-shimmer leading-tight drop-shadow-[0_0_30px_rgba(255,150,200,0.7)]">
          Happy Birthday<br/>{config.name} 💖
        </h1>
      </div>
      <Link to="/wish" className="btn-magical mt-12 opacity-0 animate-[fadeIn_1s_2s_forwards]" style={{ animation: "fadeIn 1s 2s forwards" }}>
        Continue 💕
      </Link>
      <style>{`@keyframes fadeIn{to{opacity:1}}`}</style>
    </div>
  );
}
