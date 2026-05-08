import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import { config } from "@/content/config";

export const Route = createFileRoute("/finale")({
  head: () => ({
    meta: [{ title: "Forever yours 💖" }],
  }),

  component: Finale,
});

function Finale() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    let intervalId: ReturnType<
      typeof setInterval
    > | null = null;

    let stopTimeout:
      | ReturnType<typeof setTimeout>
      | null = null;

    (async () => {
      const { gsap } = await import("gsap");

      if (!mounted || !ref.current)
        return;

      // ✨ reveal animation
      gsap.fromTo(
        ref.current.querySelectorAll(
          ".reveal"
        ),
        {
          opacity: 0,
          y: 24,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.18,
          duration: 1,
          ease: "power2.out",
        }
      );

      // 🎉 magical confetti
      intervalId = setInterval(() => {
        if (!mounted) return;

        confetti({
          particleCount: 20,
          spread: 70,
          startVelocity: 20,
          scalar: 0.8,

          origin: {
            x: Math.random(),
            y:
              0.4 +
              Math.random() * 0.2,
          },

          colors: [
            "#ff8fb1",
            "#ffc1d8",
            "#e0bbff",
            "#fff",
          ],
        });
      }, 1800);

      // 🛑 auto stop
      stopTimeout = setTimeout(() => {
        if (intervalId) {
          clearInterval(intervalId);
        }
      }, 8000);
    })();

    return () => {
      mounted = false;

      if (intervalId) {
        clearInterval(intervalId);
      }

      if (stopTimeout) {
        clearTimeout(stopTimeout);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className="
        relative
        min-h-screen
        overflow-hidden
        flex
        flex-col
        items-center
        justify-center
        px-6
        text-center
        bg-gradient-to-b
        from-pink-950
        via-rose-900
        to-pink-950
      "
    >
      {/* ✨ background glow */}
      <div
        className="
          absolute
          inset-0
          pointer-events-none
          bg-[radial-gradient(circle_at_center,rgba(255,210,230,0.16),transparent_70%)]
        "
      />

      {/* 💖 floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 8 }).map(
          (_, i) => (
            <div
              key={i}
              className="
                absolute
                text-pink-300
                text-xl
                opacity-70
                animate-pulse
              "
              style={{
                left: `${
                  10 + i * 10
                }%`,
                top: `${
                  20 +
                  (i % 4) * 15
                }%`,
              }}
            >
              💖
            </div>
          )
        )}
      </div>

      {/* 🧸 teddy */}
      <div
        className="
          reveal
          z-10
          text-7xl
          sm:text-8xl
          animate-bounce
          select-none
        "
      >
        🧸💖
      </div>

      {/* ✨ title */}
      <h1
        className="
          reveal
          z-10
          mt-6
          font-display
          text-5xl
          sm:text-6xl
          md:text-7xl
          text-shimmer
          drop-shadow-[0_0_10px_rgba(255,150,200,0.4)]
        "
      >
        Be clingy ,{config.name} 💕
      </h1>

      {/* 💕 message */}
      <p
        className="
          reveal
          z-10
          mt-5
          max-w-xl
          leading-relaxed
          font-hand
          text-2xl
          text-rose-glow
        "
      >
        Thank you for being you.
        <br />
        Every memory with you feels
        magical.
        <br />
        Here's to a year as beautiful
        as your smile 💕
      </p>

      {/* ✨ replay */}
      <Link
        to="/"
        className="
          reveal
          btn-magical
          z-10
          mt-10
          transform-gpu
          will-change-transform
          transition-all
          duration-300
          hover:scale-105
        "
      >
        Replay the magic ✨
      </Link>
    </div>
  );
}