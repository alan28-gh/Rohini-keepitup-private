import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { sfx } from "@/lib/sfx";

export const Route = createFileRoute("/gift")({
  head: () => ({
    meta: [{ title: "Gifts For You 💝" }],
  }),
  component: Gift,
});

function Gift() {
  const rootRef = useRef<HTMLDivElement>(null);

  const boxRef = useRef<SVGSVGElement>(null);

  const lidRef = useRef<SVGRectElement>(null);

  const glowRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const [opening, setOpening] = useState(false);

  // ✅ FIXED SSR SAFE SPARKLES
  const tinySparkles = useMemo(
    () => [
      { left: "10%", top: "20%", size: "12px" },
      { left: "25%", top: "65%", size: "16px" },
      { left: "40%", top: "30%", size: "14px" },
      { left: "55%", top: "75%", size: "18px" },
      { left: "70%", top: "25%", size: "13px" },
      { left: "85%", top: "60%", size: "15px" },
      { left: "18%", top: "45%", size: "11px" },
      { left: "32%", top: "12%", size: "17px" },
      { left: "62%", top: "50%", size: "12px" },
      { left: "78%", top: "15%", size: "14px" },
    ],
    []
  );

  useEffect(() => {
    let ctx: any;

    let mounted = true;

    (async () => {
      const { gsap } = await import("gsap");

      if (!mounted || !rootRef.current) return;

      ctx = gsap.context(() => {
        // ✨ floating box
        gsap.to(boxRef.current, {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // ✨ glow pulse
        gsap.to(glowRef.current, {
          scale: 1.25,
          opacity: 0.9,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // ✨ ribbon movement
        gsap.to(".ribbon", {
          rotate: 1.5,
          duration: 1.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          transformOrigin: "center",
        });

        // ✨ title reveal
        gsap.from(".gift-title", {
          opacity: 0,
          y: 30,
          duration: 1,
          ease: "power3.out",
        });

        gsap.from(".gift-sub", {
          opacity: 0,
          y: 20,
          duration: 1,
          delay: 0.2,
          ease: "power2.out",
        });

        // ✨ sparkles pulse
        gsap.to(".sparkle", {
          opacity: 0.3,
          scale: 1.4,
          duration: 1.8,
          stagger: 0.15,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // 🦋 butterflies
        gsap.to(".butterfly-left", {
          x: 18,
          y: -10,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".butterfly-right", {
          x: -18,
          y: -12,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, rootRef);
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

    // ✅ stop floating
    gsap.killTweensOf(boxRef.current);

    // ✨ lid open
    if (lidRef.current) {
      gsap.to(lidRef.current, {
        y: -230,
        rotate: -16,
        opacity: 0,
        duration: 1,
        ease: "power3.inOut",
      });
    }

    // ✨ glow burst
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 5,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
      });
    }

    // ✨ box pop
    gsap.to(boxRef.current, {
      scale: 1.06,
      duration: 0.35,
      yoyo: true,
      repeat: 1,
      ease: "power2.inOut",
    });

    // ✨ particles
    for (let i = 0; i < 22; i++) {
      const el = document.createElement("div");

      el.innerHTML = i % 2 === 0 ? "✨" : "💖";

      el.className =
        "absolute text-2xl pointer-events-none select-none z-50";

      el.style.left = "50%";
      el.style.top = "50%";

      rootRef.current?.appendChild(el);

      gsap.to(el, {
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 450,
        opacity: 0,
        scale: 0.5,
        rotation: Math.random() * 360,
        duration: 1.8,
        ease: "power3.out",
        onComplete: () => {
          el.remove();
        },
      });
    }

    // 🚀 transition
    setTimeout(() => {
      navigate({ to: "/memory/video" });
    }, 1700);
  };

  return (
    <div
      ref={rootRef}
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
      style={{
        isolation: "isolate",
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      }}
    >
      {/* 🌌 glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,190,220,0.18),transparent_70%)] pointer-events-none" />

      {/* ✨ sparkles */}
      <div className="sparkle absolute top-20 left-1/2 text-2xl">
        ✨
      </div>

      <div className="sparkle absolute top-40 left-16 text-xl">
        ✨
      </div>

      <div className="sparkle absolute bottom-28 right-20 text-2xl">
        ✨
      </div>

      {/* 🦋 butterflies */}
      <div className="butterfly-left absolute top-24 left-10 text-4xl opacity-70 pointer-events-none z-10">
        🦋
      </div>

      <div className="butterfly-right absolute bottom-24 right-10 text-4xl opacity-70 pointer-events-none z-10">
        🦋
      </div>

      {/* 💖 hearts */}
      <div className="absolute top-20 right-20 text-3xl opacity-70 animate-pulse pointer-events-none z-10">
        💖
      </div>

      <div className="absolute bottom-24 left-16 text-2xl opacity-60 animate-pulse pointer-events-none z-10">
        💕
      </div>

      {/* 🧸 teddy */}
      <div className="absolute bottom-5 right-5 text-6xl animate-bounce select-none pointer-events-none z-10">
        🧸
      </div>

      {/* ✨ content */}
      <div className="relative z-20 flex flex-col items-center">
        <h2 className="gift-title font-display text-5xl sm:text-6xl text-white drop-shadow-[0_0_18px_rgba(255,180,220,0.45)] mb-3">
          Gifts For You 💝
        </h2>

        <p className="gift-sub font-hand text-3xl text-pink-200 mb-10">
          tap to unwrap the magic ✨
        </p>

        {/* 🎁 gift */}
        <div
          onClick={open}
          className="
            relative
            cursor-pointer
            select-none
            active:scale-95
            transition-transform
            duration-200
            will-change-transform
          "
        >
          {/* glow */}
          <div
            ref={glowRef}
            className="
              absolute
              inset-0
              rounded-full
              blur-3xl
              opacity-50
              bg-[radial-gradient(circle,rgba(255,220,180,0.9),transparent_65%)]
            "
          />

          {/* ✨ tiny sparkles */}
          <div className="absolute -inset-10 pointer-events-none">
            {tinySparkles.map((s, i) => (
              <div
                key={i}
                className="absolute animate-pulse"
                style={{
                  left: s.left,
                  top: s.top,
                  fontSize: s.size,
                }}
              >
                ✨
              </div>
            ))}
          </div>

          {/* 🎁 svg */}
          <svg
            ref={boxRef}
            width="250"
            height="250"
            viewBox="0 0 220 220"
            className="relative drop-shadow-[0_0_40px_rgba(255,180,220,0.6)]"
          >
            {/* box */}
            <rect
              x="20"
              y="80"
              width="180"
              height="120"
              rx="14"
              fill="url(#giftBox)"
            />

            {/* lid */}
            <rect
              ref={lidRef}
              x="10"
              y="60"
              width="200"
              height="42"
              rx="12"
              fill="#ff7eb6"
            />

            {/* ribbons */}
            <rect
              className="ribbon"
              x="100"
              y="60"
              width="20"
              height="140"
              fill="#fff"
            />

            <rect
              className="ribbon"
              x="20"
              y="130"
              width="180"
              height="20"
              fill="#fff"
            />

            {/* bow */}
            <path
              d="M110 42 C80 10 70 65 110 70"
              fill="#fff0f6"
            />

            <path
              d="M110 42 C140 10 150 65 110 70"
              fill="#fff0f6"
            />

            <circle
              cx="110"
              cy="50"
              r="10"
              fill="#ffd1e0"
            />

            {/* gradient */}
            <defs>
              <linearGradient
                id="giftBox"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffb3d1" />
                <stop offset="100%" stopColor="#ff7eb6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* footer */}
        <p className="mt-10 text-pink-100/80 text-sm sm:text-base max-w-sm">
          wrapped with love, smiles, and beautiful memories 💕
        </p>
      </div>
    </div>
  );
}