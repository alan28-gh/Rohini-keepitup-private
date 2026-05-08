import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";
import { config, media } from "@/content/config";

export const Route = createFileRoute("/fireworks")({
  head: () => ({
    meta: [{ title: `Happy Birthday ${config.name} 💖` }],
  }),
  component: Fireworks,
});

function Fireworks() {
  const titleRef = useRef<HTMLDivElement>(null);

  /**
   * ✅ FIXED HYDRATION ISSUES
   * NO Math.random() inside JSX render
   * Stable deterministic values
   */
  const butterflies = useMemo(
    () =>
      Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        left: `${10 + i * 12}%`,
        top: `${20 + (i % 4) * 15}%`,
        size: `${18 + (i % 3) * 6}px`,
      })),
    []
  );

  useEffect(() => {
    let mounted = true;

    let intervalId: ReturnType<typeof setInterval> | null =
      null;

    let stopTimeout: ReturnType<typeof setTimeout> | null =
      null;

    const introTimeouts: ReturnType<typeof setTimeout>[] =
      [];

    // 💖 PRELOAD PROFILE IMAGE
    const preloadImage = new Image();
    preloadImage.src = media.profile;

    // 🎥 preload video safely
    let preloadVideo: HTMLVideoElement | null = null;

    if (media.video) {
      preloadVideo =
        document.createElement("video");

      preloadVideo.src = media.video;

      preloadVideo.preload = "metadata";
    }

    (async () => {
      const { gsap } = await import("gsap");

      if (!mounted) return;

      /**
       * ✅ SAFE RANDOM
       * CLIENT ONLY
       * NO SSR mismatch
       */
      const burst = (x: number, y: number) => {
        if (!mounted) return;

        sfx.firework();

        confetti({
          particleCount: 25,
          spread: 65,
          startVelocity: 22,
          scalar: 0.85,
          ticks: 120,
          origin: { x, y },
          colors: [
            "#ff8fb1",
            "#ffc1d8",
            "#e0bbff",
            "#fff5fa",
          ],
        });
      };

      const launch = () => {
        if (!mounted) return;

        const x =
          0.2 + Math.random() * 0.6;

        const y =
          0.3 + Math.random() * 0.2;

        burst(x, y);
      };

      // ✨ cinematic intro bursts
      [0, 300, 700, 1100].forEach(
        (delay) => {
          const timeout = setTimeout(() => {
            if (mounted) {
              launch();
            }
          }, delay);

          introTimeouts.push(timeout);
        }
      );

      // 🎆 repeating fireworks
      intervalId = setInterval(() => {
        launch();
      }, 1800);

      // 🛑 stop fireworks
      stopTimeout = setTimeout(() => {
        if (intervalId) {
          clearInterval(intervalId);
        }
      }, 8000);

      // 💖 smooth title reveal
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          {
            y: 40,
            opacity: 0,
            scale: 0.92,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.3,
            ease: "power2.out",
          }
        );
      }
    })();

    return () => {
      mounted = false;

      if (intervalId) {
        clearInterval(intervalId);
      }

      if (stopTimeout) {
        clearTimeout(stopTimeout);
      }

      introTimeouts.forEach((t) =>
        clearTimeout(t)
      );

      if (titleRef.current) {
        import("gsap").then(({ gsap }) => {
          gsap.killTweensOf(titleRef.current);
        });
      }

      // 🎥 cleanup preload video
      if (preloadVideo) {
        preloadVideo.pause();

        preloadVideo.removeAttribute("src");

        preloadVideo.load();
      }
    };
  }, []);

  return (
    <div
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
      {/* ✨ Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,192,203,0.15),transparent_70%)] pointer-events-none" />

      {/* 🦋 Butterflies */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {butterflies.map((bf) => (
          <div
            key={bf.id}
            className="absolute text-pink-200 opacity-70 animate-pulse"
            style={{
              left: bf.left,
              top: bf.top,
              fontSize: bf.size,
            }}
          >
            🦋
          </div>
        ))}
      </div>

      {/* 🧸 Teddy */}
      <div className="absolute bottom-4 right-4 text-5xl animate-bounce select-none">
        🧸
      </div>

      {/* 💖 Main Content */}
      <div
        ref={titleRef}
        className="
          opacity-0
          transform-gpu
          will-change-transform
          z-10
        "
      >
        <p className="font-hand text-3xl text-pink-200 mb-4">
          It's finally here...
        </p>

        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl leading-tight text-white drop-shadow-[0_0_12px_rgba(255,180,220,0.4)]">
          Happiest Birthday
          <br />

          <span className="text-pink-200">
            {config.name} 💖
          </span>
        </h1>

        <p className="mt-6 text-pink-100 text-lg sm:text-xl max-w-xl mx-auto leading-relaxed">
          Tonight is magical because it celebrates someone truly special ✨
        </p>
      </div>

      {/* 💕 Continue Button */}
      <Link
        to="/wish"
        className="
          btn-magical
          mt-12
          opacity-0
          animate-[fadeIn_1s_2s_forwards]
          transform-gpu
          will-change-transform
          hover:scale-105
          transition-all
          duration-300
          z-10
        "
      >
        Continue 💕
      </Link>

      {/* ✨ Fade Animation */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }

          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}