import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/surprise")({
  head: () => ({
    meta: [{ title: "One More Surprise 💖" }],
  }),
  component: Surprise,
});

function Surprise() {
  const ref = useRef<HTMLDivElement>(null);

  const boxRef = useRef<SVGSVGElement>(null);

  const glowRef = useRef<HTMLDivElement>(null);

  const [opening, setOpening] = useState(false);

  const nav = useNavigate();

  /**
   * ✅ FIXED HYDRATION ISSUE
   * NO Math.random() inside JSX render
   * useMemo keeps values stable between renders
   */
  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: `${(i * 7.2) % 100}%`,
        bottom: `-${10 + (i % 5) * 8}px`,
        size: `${12 + (i % 6) * 3}px`,
        delay: `${i * 0.45}s`,
      })),
    []
  );

  const sparkles = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        id: i,
        left: `${8 + (i * 9)}%`,
        top: `${12 + ((i * 13) % 70)}%`,
        size: `${10 + (i % 4) * 4}px`,
      })),
    []
  );

  useEffect(() => {
    let mounted = true;

    let ctx: any;

    (async () => {
      const { gsap } = await import("gsap");

      if (!mounted || !ref.current) return;

      ctx = gsap.context(() => {
        // ✨ floating gift animation
        gsap.to(boxRef.current, {
          y: -10,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // ✨ slight rotate shake
        gsap.to(boxRef.current, {
          rotation: 2,
          duration: 0.25,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // ✨ magical glow pulse
        gsap.to(glowRef.current, {
          scale: 1.4,
          opacity: 0.9,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // ✨ title reveal
        gsap.from(".surprise-title", {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
        });

        gsap.from(".surprise-sub", {
          opacity: 0,
          y: 20,
          duration: 1,
          delay: 0.3,
          ease: "power2.out",
        });
      }, ref);
    })();

    return () => {
      mounted = false;

      if (ctx) {
        ctx.revert();
      }
    };
  }, []);

  const open = async () => {
    if (opening) return;

    setOpening(true);

    sfx.open();

    const { gsap } = await import("gsap");

    // ✨ stop old animation
    gsap.killTweensOf(boxRef.current);

    // ✨ opening cinematic
    const tl = gsap.timeline();

    tl.to(boxRef.current, {
      scale: 1.12,
      duration: 0.25,
      ease: "power2.out",
    })
      .to(boxRef.current, {
        scale: 0.92,
        duration: 0.18,
        ease: "power2.inOut",
      })
      .to(boxRef.current, {
        scale: 1.35,
        rotation: 8,
        duration: 0.7,
        ease: "back.out(2)",
      });

    // ✨ golden explosion
    gsap.to(glowRef.current, {
      scale: 7,
      opacity: 1,
      duration: 1,
      ease: "power3.out",
    });

    /**
     * ✅ SAFE RANDOM
     * DOM-created particles are CLIENT ONLY
     * NO hydration mismatch here
     */
    for (let i = 0; i < 18; i++) {
      const sparkle = document.createElement("div");

      sparkle.innerHTML = "✨";

      sparkle.className =
        "absolute text-2xl pointer-events-none select-none z-50";

      sparkle.style.left = "50%";
      sparkle.style.top = "50%";

      ref.current?.appendChild(sparkle);

      gsap.to(sparkle, {
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 500,
        opacity: 0,
        scale: 0.5,
        rotation: Math.random() * 360,
        duration: 1.6,
        ease: "power3.out",
        onComplete: () => sparkle.remove(),
      });
    }

    // ✨ navigate smoothly
    setTimeout(() => {
      nav({ to: "/teddy" });
    }, 1600);
  };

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
      {/* ✨ Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,200,230,0.25),transparent_65%)] pointer-events-none" />

      {/* 🦋 floating butterflies */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-200/70 animate-[flutter_7s_ease-in-out_infinite]"
            style={{
              left: `${10 + i * 14}%`,
              top: `${15 + (i % 4) * 18}%`,
              fontSize: `${18 + i * 2}px`,
              animationDelay: `${i * 0.4}s`,
            }}
          >
            🦋
          </div>
        ))}
      </div>

      {/* 💖 floating hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingHearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute text-pink-300/60 animate-[float-up_12s_linear_infinite]"
            style={{
              left: heart.left,
              bottom: heart.bottom,
              fontSize: heart.size,
              animationDelay: heart.delay,
            }}
          >
            💖
          </div>
        ))}
      </div>

      {/* 🧸 Teddy */}
      <div className="absolute bottom-5 right-5 text-6xl animate-bounce select-none">
        🧸
      </div>

      {/* ✨ content */}
      <div className="relative z-10 flex flex-col items-center">
        <h2 className="surprise-title font-display text-5xl sm:text-6xl text-shimmer mb-3">
          One More Surprise 💖
        </h2>

        <p className="surprise-sub font-hand text-3xl text-rose-glow mb-10">
          tap the magical gift 🎁
        </p>

        {/* 🎁 Gift Box */}
        <div
          onClick={open}
          className="
            relative
            cursor-pointer
            transform-gpu
            will-change-transform
            active:scale-95
            transition-transform
            duration-200
          "
        >
          {/* ✨ glow */}
          <div
            ref={glowRef}
            className="
              absolute
              inset-0
              rounded-full
              blur-3xl
              opacity-70
              bg-[radial-gradient(circle,#ffe6a0,transparent_60%)]
            "
          />

          {/* ✨ sparkles around box */}
          <div className="absolute -inset-10 pointer-events-none">
            {sparkles.map((sparkle) => (
              <div
                key={sparkle.id}
                className="absolute animate-pulse"
                style={{
                  left: sparkle.left,
                  top: sparkle.top,
                  fontSize: sparkle.size,
                }}
              >
                ✨
              </div>
            ))}
          </div>

          {/* 🎁 SVG */}
          <svg
            ref={boxRef}
            className="relative drop-shadow-[0_0_35px_rgba(255,200,240,0.7)]"
            width="240"
            height="240"
            viewBox="0 0 220 220"
          >
            {/* box */}
            <rect
              x="20"
              y="80"
              width="180"
              height="120"
              rx="14"
              fill="url(#sg)"
            />

            {/* lid */}
            <rect
              x="10"
              y="60"
              width="200"
              height="42"
              rx="12"
              fill="#d7b3ff"
            />

            {/* ribbon vertical */}
            <rect
              x="100"
              y="60"
              width="20"
              height="140"
              fill="#ffe6a0"
            />

            {/* ribbon horizontal */}
            <rect
              x="20"
              y="130"
              width="180"
              height="20"
              fill="#ffe6a0"
            />

            {/* bow */}
            <path
              d="M110 45 C80 15 70 65 110 70"
              fill="#ff8fb1"
            />

            <path
              d="M110 45 C140 15 150 65 110 70"
              fill="#ff8fb1"
            />

            <circle
              cx="110"
              cy="52"
              r="10"
              fill="#ff5e9d"
            />

            {/* gradients */}
            <defs>
              <linearGradient
                id="sg"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#f0d4ff" />
                <stop offset="100%" stopColor="#c89bff" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* ✨ bottom text */}
        <p className="mt-10 text-pink-100/80 text-sm sm:text-base">
          a tiny magical moment is waiting for you 💕
        </p>
      </div>
    </div>
  );
}