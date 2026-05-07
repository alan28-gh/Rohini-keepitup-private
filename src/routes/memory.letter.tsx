import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { letter } from "@/content/letter";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/memory/letter")({
  head: () => ({ meta: [{ title: "A letter for you 💌" }] }),
  component: LetterMemory,
});

function LetterMemory() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;
      const tl = gsap.timeline();
      tl.from(ref.current.querySelector(".env"), { scale: 0.5, opacity: 0, duration: 0.8, ease: "back.out(1.6)" })
        .to(ref.current.querySelector(".flap"), { rotateX: 180, duration: 0.9, ease: "power2.inOut", transformOrigin: "top", onStart: () => sfx.paper() }, "+=0.3")
        .to(ref.current.querySelector(".paper"), { y: -120, duration: 1.2, ease: "power2.out" }, "-=0.2")
        .to(ref.current.querySelector(".paper"), { scale: 1.1, duration: 0.6, ease: "power2.out" });
    })();
  }, []);

  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="env relative w-[340px] sm:w-[420px]" style={{ perspective: "1000px" }}>
        <div className="paper glass rounded-2xl p-6 absolute inset-x-2 top-4 bottom-4 z-0 shadow-xl">
          <p className="font-hand text-xl leading-snug whitespace-pre-line text-foreground/85">{letter}</p>
        </div>
        <div className="relative z-10">
          <div className="rounded-b-xl bg-gradient-to-b from-pink-soft to-rose-glow h-48 shadow-xl" />
          <div className="flap absolute top-0 left-0 right-0 h-24 bg-rose-glow"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformStyle: "preserve-3d" }} />
        </div>
      </div>
      <div className="glass rounded-2xl p-5 mt-44 sm:mt-52 max-w-md w-full">
        <p className="font-hand text-xl whitespace-pre-line text-foreground/85">{letter}</p>
      </div>
      <Link to="/memory/photo" className="btn-magical mt-8">Next 📸</Link>
    </div>
  );
}
