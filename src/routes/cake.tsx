import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/cake")({
  head: () => ({
    meta: [{ title: "Make a wish 🎂" }],
  }),
  component: Cake,
});

function Cake() {
  const [blown, setBlown] = useState(false);

  const navigate = useNavigate();

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { gsap } = await import("gsap");

      if (!mounted || !ref.current) return;

      // smooth cake floating
      gsap.to(".cake-wrap", {
        y: -10,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // flame flicker
      gsap.to(".flame", {
        scaleY: 1.12,
        scaleX: 0.92,
        transformOrigin: "center bottom",
        duration: 0.18,
        repeat: -1,
        yoyo: true,
        stagger: 0.04,
        ease: "sine.inOut",
      });

      // soft glow pulse
      gsap.to(".cake-glow", {
        scale: 1.08,
        opacity: 0.7,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // floating hearts
      gsap.to(".cake-heart", {
        y: -12,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut",
      });

      // butterflies
      gsap.to(".bf-left", {
        x: 15,
        y: -12,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".bf-right", {
        x: -15,
        y: -10,
        duration: 4.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const blow = async () => {
    if (blown) return;

    setBlown(true);

    sfx.blow();

    const { gsap } = await import("gsap");

    if (!ref.current) return;

    // candle flames disappear
    gsap.to(".flame", {
      scale: 0,
      opacity: 0,
      y: -15,
      duration: 0.4,
      stagger: 0.05,
      ease: "power2.out",
    });

    // smoke rise
    gsap.to(".smoke", {
      opacity: 0.5,
      y: -50,
      duration: 1,
      stagger: 0.05,
      ease: "power1.out",
    });

    // cake bounce
    gsap.to(".cake-svg", {
      scale: 1.04,
      duration: 0.25,
      yoyo: true,
      repeat: 1,
      ease: "power1.inOut",
    });

    // celebration
    setTimeout(() => {
      sfx.pop();

      confetti({
        particleCount: 40,
        spread: 70,
        startVelocity: 24,
        scalar: 0.9,
        origin: { y: 0.6 },
        colors: ["#ff8fb1", "#ffc1d8", "#e0bbff", "#fff"],
      });

      confetti({
        particleCount: 20,
        angle: 60,
        spread: 50,
        origin: { x: 0, y: 0.7 },
        scalar: 0.8,
      });

      confetti({
        particleCount: 20,
        angle: 120,
        spread: 50,
        origin: { x: 1, y: 0.7 },
        scalar: 0.8,
      });
    }, 250);

    // smooth navigation
    setTimeout(() => {
      navigate({ to: "/gift" });
    }, 1800);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-pink-950 via-rose-900 to-pink-950">
      
      {/* magical glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,180,220,0.15),transparent_70%)] pointer-events-none" />

      {/* butterflies */}
      <div className="bf-left absolute top-24 left-10 text-4xl opacity-70 pointer-events-none">
        🦋
      </div>

      <div className="bf-right absolute bottom-28 right-10 text-4xl opacity-70 pointer-events-none">
        🦋
      </div>

      {/* floating hearts */}
      <div className="cake-heart absolute top-20 left-1/2 -translate-x-16 text-3xl">
        💖
      </div>

      <div className="cake-heart absolute top-16 left-1/2 text-2xl">
        💕
      </div>

      <div className="cake-heart absolute top-20 left-1/2 translate-x-16 text-3xl">
        💗
      </div>

      {/* title */}
      <p className="font-hand text-3xl text-pink-200 mb-8 animate-pulse z-10">
        Tap the cake to make a wish 🎂
      </p>

      {/* cake */}
      <div
        ref={ref}
        onClick={blow}
        className="cake-wrap relative cursor-pointer select-none transform-gpu will-change-transform z-10"
      >
        {/* glow */}
        <div className="cake-glow absolute inset-0 bg-pink-300/20 blur-3xl rounded-full scale-110" />

        <svg
          className="cake-svg relative drop-shadow-[0_0_20px_rgba(255,170,210,0.35)]"
          width="280"
          height="300"
          viewBox="0 0 280 300"
        >
          {/* candles */}
          {[80, 140, 200].map((x, i) => (
            <g key={i}>
              <rect
                x={x - 4}
                y="60"
                width="8"
                height="50"
                rx="2"
                fill="#fff"
                stroke="#ffb3d1"
              />

              <ellipse
                className="flame"
                cx={x}
                cy="55"
                rx="6"
                ry="12"
                fill="url(#flame)"
              />

              <circle
                className="smoke"
                cx={x}
                cy="50"
                r="6"
                fill="#ddd"
                opacity="0"
              />
            </g>
          ))}

          {/* top layer */}
          <ellipse cx="140" cy="120" rx="80" ry="14" fill="#ffd1e0" />

          <rect
            x="60"
            y="120"
            width="160"
            height="70"
            fill="url(#tier1)"
            rx="10"
          />

          <ellipse cx="140" cy="190" rx="80" ry="14" fill="#ff9ec3" />

          {/* bottom layer */}
          <ellipse cx="140" cy="200" rx="110" ry="16" fill="#ffd1e0" />

          <rect
            x="30"
            y="200"
            width="220"
            height="70"
            fill="url(#tier2)"
            rx="12"
          />

          <ellipse cx="140" cy="270" rx="110" ry="16" fill="#ff9ec3" />

          {/* cream drips */}
          {[80, 110, 140, 170, 200].map((x, i) => (
            <path
              key={i}
              d={`M${x} 120 q-5 18 0 26`}
              stroke="#ff9ec3"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
            />
          ))}

          {/* gradients */}
          <defs>
            <linearGradient id="flame" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff5b0" />
              <stop offset="60%" stopColor="#ffae42" />
              <stop offset="100%" stopColor="#ff6a00" />
            </linearGradient>

            <linearGradient id="tier1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#fff0f6" />
              <stop offset="100%" stopColor="#ffd1e0" />
            </linearGradient>

            <linearGradient id="tier2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#ffe4ef" />
              <stop offset="100%" stopColor="#ffb3d1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* subtitle */}
      <p className="mt-8 text-pink-100/80 text-lg max-w-md leading-relaxed z-10">
        Close your eyes and make the sweetest wish ✨
      </p>

      {/* teddy */}
      <div className="absolute bottom-4 right-4 text-5xl animate-bounce select-none">
        🧸
      </div>
    </div>
  );
}