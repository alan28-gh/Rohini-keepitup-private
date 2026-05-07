import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";
import { startMusic } from "@/components/magical/MusicPlayer";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "A surprise for you 💖" }] }),
  component: Intro,
});

function Intro() {
  const [started, setStarted] = useState(false);
  const [num, setNum] = useState<number | null>(null);
  const navigate = useNavigate();
  const numRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!started) return;
    let cancel = false;
    (async () => {
      const { gsap } = await import("gsap");
      // pre-music gesture happened (started). prep audio
      const seq = [3, 2, 1];
      for (const n of seq) {
        if (cancel) return;
        setNum(n);
        sfx.bass();
        await new Promise((r) => setTimeout(r, 50));
        if (numRef.current) {
          gsap.fromTo(
            numRef.current,
            { scale: 0.3, opacity: 0, filter: "blur(20px)" },
            { scale: 1.2, opacity: 1, filter: "blur(0px)", duration: 0.45, ease: "back.out(2)" },
          );
          gsap.to(numRef.current, { x: "+=4", yoyo: true, repeat: 5, duration: 0.05, delay: 0.45 });
          gsap.to(numRef.current, { scale: 1.5, opacity: 0, filter: "blur(8px)", duration: 0.45, delay: 0.7, ease: "power2.in" });
        }
        await new Promise((r) => setTimeout(r, 1150));
      }
      if (!cancel) {
        startMusic();
        navigate({ to: "/fireworks" });
      }
    })();
    return () => { cancel = true; };
  }, [started, navigate]);

  return (
    <div className="fixed inset-0 z-20 bg-black flex items-center justify-center text-center select-none">
      {!started ? (
        <button
          onClick={() => setStarted(true)}
          className="text-white/90 font-display text-2xl tracking-widest animate-pulse"
        >
          tap to begin ✨
        </button>
      ) : (
        <div ref={numRef} className="font-display text-[20rem] leading-none text-shimmer drop-shadow-[0_0_40px_rgba(255,150,200,0.8)]">
          {num}
        </div>
      )}
    </div>
  );
}
