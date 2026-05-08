import {
  createFileRoute,
  useNavigate,
} from "@tanstack/react-router";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import confetti from "canvas-confetti";

import { sfx } from "@/lib/sfx";

export const Route =
  createFileRoute("/teddy")({
    head: () => ({
      meta: [
        {
          title: "Flowers for you 🌹",
        },
      ],
    }),
    component: Teddy,
  });

function Teddy() {
  const ref = useRef<HTMLDivElement>(null);
  const [arrived, setArrived] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    let mounted = true;
    let navigateTimeout: ReturnType<typeof setTimeout> | null = null;
    let ctx: any;

    (async () => {
      const { gsap } = await import("gsap");
      if (!mounted || !ref.current) return;

      ctx = gsap.context(() => {
        const teddy = ref.current?.querySelector(".teddy");
        const text = ref.current?.querySelector(".giftText");
        const bouquet = ref.current?.querySelector(".bouquet");
        const card = ref.current?.querySelector(".teddyCard");
        const butterflies = ref.current?.querySelectorAll(".bf");
        const sparkles = ref.current?.querySelectorAll(".sparkle");

        if (!teddy || !text || !bouquet) return;

        // Initial states
        gsap.set(teddy, { scale: 0.25, y: 40, opacity: 0 });
        gsap.set(text, { opacity: 0, y: 20 });
        gsap.set(bouquet, { scale: 0.8 });
        gsap.set(card, { opacity: 0, y: 30 });

        // Glow pulse on card
        gsap.to(card, {
          boxShadow: "0 0 60px rgba(255,150,200,0.25)",
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // Butterfly floats
        butterflies?.forEach((bf, i) => {
          gsap.to(bf, {
            x: i % 2 === 0 ? 16 : -16,
            y: i % 2 === 0 ? -10 : -14,
            duration: 3.5 + i * 0.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // Sparkle pulses
        sparkles?.forEach((sp, i) => {
          gsap.to(sp, {
            opacity: 0.2,
            scale: 1.4,
            duration: 1.6 + i * 0.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        // Cinematic timeline
        const tl = gsap.timeline();

        // Card fades in
        tl.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
        });

        // Teddy enters from back to front (scale up)
        tl.to(teddy, { opacity: 1, duration: 0.4 });
        tl.to(teddy, {
          scale: 1,
          y: 0,
          duration: 2.2,
          ease: "power2.out",
        });

        // Cute bounce
        tl.to(
          teddy,
          {
            y: -5,
            duration: 0.25,
            repeat: 5,
            yoyo: true,
            ease: "sine.inOut",
          },
          "-=0.3"
        );

        // Bouquet pop
        tl.to(bouquet, {
          scale: 1.08,
          duration: 0.4,
          ease: "power2.out",
          onStart: () => { sfx.sparkle(); },
        });

        // Float card continuously
        tl.to(
          card,
          {
            y: -10,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          },
          "-=0.2"
        );

        // Reveal text
        tl.call(() => {
          if (!mounted) return;
          setArrived(true);
          fireHearts();
        });

        tl.to(text, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        });
      }, ref);
    })();

    return () => {
      mounted = false;
      if (navigateTimeout) clearTimeout(navigateTimeout);
      if (ctx) ctx.revert();
    };
  }, []);

  const fireHearts = () => {
    confetti({
      particleCount: 20,
      spread: 70,
      startVelocity: 20,
      scalar: 0.8,
      ticks: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: ["#ff6b9d", "#ffb3d1", "#e0bbff"],
    });
  };

  const accept = async () => {
    if (accepted) return;
    setAccepted(true);
    fireHearts();
    sfx.sparkle();

    const { gsap } = await import("gsap");
    if (!ref.current) return;

    const teddy = ref.current.querySelector(".teddy");
    if (teddy) {
      gsap.to(teddy, {
        scale: 1.05,
        rotate: -2,
        duration: 0.3,
        yoyo: true,
        repeat: 2,
        ease: "power1.inOut",
      });
    }

    setTimeout(() => { nav({ to: "/finale" }); }, 1400);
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
        px-4
        py-10
        bg-gradient-to-b
        from-pink-950
        via-rose-900
        to-pink-950
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,200,230,0.22),transparent_60%)] pointer-events-none" />

      {/* Butterflies */}
      <div className="bf absolute top-24 left-8 text-4xl opacity-70 pointer-events-none z-10">🦋</div>
      <div className="bf absolute bottom-28 right-10 text-5xl opacity-70 pointer-events-none z-10">🦋</div>
      <div className="bf absolute top-16 right-20 text-3xl opacity-60 pointer-events-none z-10">🦋</div>
      <div className="bf absolute bottom-16 left-20 text-4xl opacity-60 pointer-events-none z-10">🦋</div>

      {/* Sparkles */}
      <div className="sparkle absolute top-12 left-1/2 text-2xl pointer-events-none z-10">✨</div>
      <div className="sparkle absolute bottom-20 left-10 text-xl pointer-events-none z-10">✨</div>
      <div className="sparkle absolute right-12 top-1/2 text-2xl pointer-events-none z-10">✨</div>
      <div className="sparkle absolute top-1/3 left-8 text-lg pointer-events-none z-10">✨</div>

      {/* Hearts */}
      <div className="absolute top-32 right-10 text-3xl animate-pulse pointer-events-none z-10">💖</div>
      <div className="absolute bottom-32 left-8 text-2xl animate-pulse pointer-events-none z-10">💕</div>

      {/* MAIN CARD */}
      <div
        className="
          teddyCard
          relative
          z-20
          w-full
          max-w-sm
          rounded-[2rem]
          border
          border-white/15
          bg-white/10
          backdrop-blur-xl
          p-6
          shadow-[0_0_40px_rgba(255,180,220,0.18)]
          flex
          flex-col
          items-center
          opacity-0
        "
      >
        {/* Glow ring */}
        <div className="absolute inset-0 rounded-[2rem] bg-pink-300/10 blur-3xl pointer-events-none" />

        {/* Teddy */}
        <div className="teddy relative z-10 transform-gpu will-change-transform">
          <TeddySvg />
        </div>

        {/* Message */}
        <div className="giftText mt-6 z-10 text-center opacity-0">
          <p
            className="
              font-display
              text-3xl
              sm:text-4xl
              text-white
              drop-shadow-[0_0_10px_rgba(255,180,220,0.4)]
            "
          >
            These flowers are for you 🌹
          </p>

          <p className="mt-3 max-w-xs mx-auto leading-relaxed text-base text-pink-100/80 font-hand">
            A little bouquet filled with love, smiles, and beautiful memories 💕
          </p>

          {arrived && !accepted && (
            <button
              onClick={accept}
              className="
                btn-magical
                mt-6
                transform-gpu
                will-change-transform
                transition-all
                duration-300
                hover:scale-105
              "
            >
              Accept 💖
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* Teddy SVG */
function TeddySvg() {
  return (
    <svg width="240" height="280" viewBox="0 0 240 280">
      <circle cx="60" cy="60" r="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="60" cy="60" r="14" fill="#ffd1e0" />
      <circle cx="180" cy="60" r="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="180" cy="60" r="14" fill="#ffd1e0" />
      <circle cx="120" cy="100" r="62" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <circle cx="100" cy="95" r="6" fill="#3a2530" />
      <circle cx="140" cy="95" r="6" fill="#3a2530" />
      <ellipse cx="120" cy="120" rx="20" ry="14" fill="#ffd1e0" />
      <circle cx="120" cy="115" r="4" fill="#3a2530" />
      <path d="M120 119 Q115 128 110 124 M120 119 Q125 128 130 124" stroke="#3a2530" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M150 50 l20 -10 v20 z" fill="#ff7eb6" />
      <path d="M150 50 l20 10 v-20 z" fill="#ff7eb6" />
      <circle cx="150" cy="50" r="4" fill="#ff5e9d" />
      <ellipse cx="120" cy="200" rx="58" ry="55" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="120" cy="210" rx="34" ry="32" fill="#ffd1e0" />
      <ellipse cx="70" cy="180" rx="20" ry="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="170" cy="180" rx="20" ry="28" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <g className="bouquet" style={{ transformOrigin: "120px 165px" }}>
        <rect x="115" y="175" width="10" height="60" fill="#7a4a2a" rx="3" />
        <circle cx="100" cy="160" r="18" fill="#ff5e7e" />
        <circle cx="120" cy="150" r="20" fill="#ff3d6e" />
        <circle cx="140" cy="160" r="18" fill="#ff5e7e" />
        <circle cx="110" cy="170" r="14" fill="#ff7e9c" />
        <circle cx="132" cy="170" r="14" fill="#ff7e9c" />
        <circle cx="100" cy="160" r="6" fill="#ffd1e0" />
        <circle cx="120" cy="150" r="6" fill="#ffd1e0" />
        <circle cx="140" cy="160" r="6" fill="#ffd1e0" />
        <path d="M85 175 q-15 5 -10 30" stroke="#4a8a4a" strokeWidth="3" fill="none" />
        <path d="M155 175 q15 5 10 30" stroke="#4a8a4a" strokeWidth="3" fill="none" />
      </g>
      <ellipse cx="90" cy="255" rx="18" ry="14" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="150" cy="255" rx="18" ry="14" fill="#fff" stroke="#f7d4e0" strokeWidth="2" />
      <ellipse cx="90" cy="258" rx="10" ry="6" fill="#ffd1e0" />
      <ellipse cx="150" cy="258" rx="10" ry="6" fill="#ffd1e0" />
    </svg>
  );
}