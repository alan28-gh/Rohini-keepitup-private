import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { config, media } from "@/content/config";

export const Route = createFileRoute("/memory/photo")({
  head: () => ({ meta: [{ title: "A frozen moment 📸" }] }),
  component: PhotoMemory,
});

function PhotoMemory() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      gsap.from(ref.current.querySelector(".frame"), { scale: 0.6, opacity: 0, duration: 1.2, ease: "back.out(1.4)" });
      gsap.to(ref.current.querySelector(".frame img"), { scale: 1.05, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(ref.current.querySelector(".shine"),
        { x: "-150%" },
        { x: "150%", duration: 2.5, repeat: -1, repeatDelay: 1.5, ease: "power2.inOut" });
    })();
  }, []);

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="frame relative glass rounded-3xl p-3 glow-border max-w-sm">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-pink-soft to-lavender">
          <img src={media.photo} alt={config.name}
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="w-full h-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center font-display text-9xl text-white/70 pointer-events-none">
            {config.name[0]}
          </div>
          <div className="shine absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg]" />
        </div>
      </div>
      <p className="font-hand text-xl text-center mt-6 max-w-sm text-foreground/80">{config.photoCaption}</p>
      <a href={media.photo} download className="btn-magical mt-6">Download Photo ⬇️</a>
      <Link to="/surprise" className="btn-magical mt-4">One more surprise 🌹</Link>
    </div>
  );
}
