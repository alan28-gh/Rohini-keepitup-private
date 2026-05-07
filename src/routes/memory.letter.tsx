import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { letter } from "@/content/letter";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/memory/letter")({
  head: () => ({ meta: [{ title: "A letter for you 💌" }] }),
  component: LetterMemory,
});

function LetterMemory() {
  const ref = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      gsap.from(ref.current.querySelector(".env"), { scale: 0.4, opacity: 0, duration: 0.9, ease: "back.out(1.6)" });
      setTimeout(() => {
        sfx.paper();
        setOpened(true);
      }, 1100);
    })();
  }, []);

  useEffect(() => {
    if (!opened) return;
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      gsap.fromTo(ref.current.querySelector(".paper"),
        { y: 0, scale: 0.7, opacity: 0 },
        { y: -40, scale: 1, opacity: 1, duration: 1.4, ease: "power2.out" });
      gsap.to(ref.current.querySelector(".flap"), { rotateX: 180, duration: 0.9, ease: "power2.inOut", transformOrigin: "top" });
    })();
  }, [opened]);

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="env relative w-[340px] sm:w-[400px] h-[240px]" style={{ perspective: "1200px" }}>
        <div className="absolute inset-0 rounded-b-2xl bg-gradient-to-b from-pink-soft to-rose-glow shadow-2xl" />
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-rose-glow/80 rounded-b-2xl"
          style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 50% 60%, 0 0)" }} />
        <div className="flap absolute top-0 left-0 right-0 h-1/2 bg-rose-glow"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformStyle: "preserve-3d", transformOrigin: "top" }} />
        <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex items-center justify-center font-display text-3xl text-white pointer-events-none">
          💌
        </div>
      </div>
      {opened && (
        <div className="paper glass rounded-2xl p-6 mt-8 max-w-md w-full shadow-xl">
          <p className="font-hand text-xl whitespace-pre-line text-foreground/85 leading-relaxed">{letter}</p>
        </div>
      )}
      <Link to="/memory/photo" className="btn-magical mt-8">Next 📸</Link>
    </div>
  );
}
