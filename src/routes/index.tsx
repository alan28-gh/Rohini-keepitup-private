import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";

import { sfx } from "@/lib/sfx";
import { startMusic } from "@/components/magical/MusicPlayer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "A surprise for you 💖" }],
  }),

  component: Intro,
});

function Intro() {
  const [started, setStarted] =
    useState(false);

  const [num, setNum] =
    useState<number | null>(null);

  const navigate =
    useNavigate();

  const numRef =
    useRef<HTMLDivElement>(null);

  const containerRef =
    useRef<HTMLDivElement>(null);

  // ✅ FIXED HYDRATION ISSUE
  const sparkles = useMemo(
    () =>
      Array.from({ length: 15 }).map(
        (_, i) => ({
          id: i,
          left: 5 + i * 6,
          top: 10 + ((i * 13) % 80),
          size: 10 + (i % 5) * 2,
        })
      ),
    []
  );

  useEffect(() => {
    if (!started) return;

    let mounted = true;

    let ctx: gsap.Context;

    (async () => {
      const { default: gsap } =
        await import("gsap");

      if (!mounted) return;

      ctx = gsap.context(() => {
        runCountdown(gsap);
      }, containerRef);
    })();

    async function runCountdown(
      gsap: typeof import("gsap").default
    ) {
      const seq = [3, 2, 1];

      for (const n of seq) {
        if (!mounted) return;

        setNum(n);

        sfx.bass();

        await new Promise((r) =>
          setTimeout(r, 80)
        );

        if (!numRef.current) continue;

        gsap.killTweensOf(
          numRef.current
        );

        gsap.fromTo(
          numRef.current,
          {
            scale: 0.6,
            opacity: 0,
            y: 20,
            filter: "blur(10px)",
          },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.7,
            ease: "power3.out",
          }
        );

        gsap.to(numRef.current, {
          scale: 1.05,
          duration: 0.5,
          yoyo: true,
          repeat: 1,
          ease: "sine.inOut",
        });

        gsap.to(numRef.current, {
          opacity: 0,
          scale: 1.2,
          filter: "blur(6px)",
          duration: 0.4,
          delay: 0.85,
          ease: "power2.inOut",
        });

        await new Promise((r) =>
          setTimeout(r, 1300)
        );
      }

      if (mounted) {
        startMusic();

        setTimeout(() => {
          navigate({
            to: "/fireworks",
          });
        }, 300);
      }
    }

    return () => {
      mounted = false;

      if (ctx) {
        ctx.revert();
      }
    };
  }, [started, navigate]);

  return (
    <div
      ref={containerRef}
      className="
        fixed
        inset-0
        z-20
        overflow-hidden
        flex
        items-center
        justify-center
        text-center
        select-none
        bg-gradient-to-b
        from-black
        via-pink-950
        to-rose-950
      "
      style={{
        isolation: "isolate",
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      }}
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,192,203,0.15),transparent_70%)] pointer-events-none" />

      {/* Butterflies */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map(
          (_, i) => (
            <div
              key={i}
              className="
                absolute
                text-pink-200
                opacity-60
                animate-pulse
                will-change-transform
              "
              style={{
                left: `${
                  10 + i * 14
                }%`,
                top: `${
                  20 +
                  (i % 3) * 20
                }%`,
                fontSize: `${
                  18 +
                  (i % 2) * 6
                }px`,
              }}
            >
              🦋
            </div>
          )
        )}
      </div>

      {/* Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {sparkles.map(
          (sparkle) => (
            <div
              key={sparkle.id}
              className="
                absolute
                text-pink-100
                animate-pulse
              "
              style={{
                left: `${sparkle.left}%`,
                top: `${sparkle.top}%`,
                fontSize: `${sparkle.size}px`,
                opacity: 0.5,
              }}
            >
              ✨
            </div>
          )
        )}
      </div>

      {/* Teddy */}
      <div className="absolute bottom-5 right-5 text-6xl animate-bounce select-none">
        🧸
      </div>

      {!started ? (
        <div className="z-10 flex flex-col items-center">
          <h1
            className="
              font-display
              text-5xl
              sm:text-6xl
              text-white
              mb-6
            "
            style={{
              textShadow:
                "0 0 20px rgba(255,180,220,0.4)",
            }}
          >
            A Little Surprise 💖
          </h1>

          <button
            onClick={() =>
              setStarted(true)
            }
            className="
              btn-magical
              text-xl
              sm:text-2xl
              tracking-wide
              transition-all
              duration-300
              hover:scale-105
              active:scale-95
              will-change-transform
            "
          >
            Tap to Begin ✨
          </button>

          <p className="mt-6 text-pink-100 text-sm sm:text-base opacity-80">
            Wear your smile before entering 💕
          </p>
        </div>
      ) : (
        <div
          ref={numRef}
          className="
            z-10
            font-display
            text-[8rem]
            sm:text-[12rem]
            md:text-[16rem]
            lg:text-[20rem]
            leading-none
            text-shimmer
            will-change-transform
          "
          style={{
            textShadow:
              "0 0 30px rgba(255,150,200,0.7)",
          }}
        >
          {num}
        </div>
      )}
    </div>
  );
}