import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { config } from "@/content/config";

export const Route = createFileRoute("/memory/letter")({
  head: () => ({
    meta: [{ title: "A Priceless Letter 💌" }],
  }),
  component: LetterMemory,
});

function LetterMemory() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ctx: any;

    (async () => {
      const { gsap } = await import("gsap");
      if (!ref.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          ".letterCard",
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" }
        );

        gsap.to(".letterCard", {
          y: -8,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".letterGlow", {
          opacity: 0.7,
          scale: 1.06,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".bfLeft", {
          x: 16,
          y: -10,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".bfRight", {
          x: -16,
          y: -12,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".bfTop", {
          x: 10,
          y: 14,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".bfBottom", {
          x: -12,
          y: -8,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".sparkle", {
          opacity: 0.25,
          scale: 1.4,
          stagger: 0.2,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, ref);
    })();

    return () => ctx?.revert();
  }, []);

  const handleOpen = async () => {
    setOpen(true);
    const { gsap } = await import("gsap");
    gsap.fromTo(
      ".letterContent",
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
    );
  };

  return (
    // Outer container fills the screen exactly — nothing overflows
    <div
      ref={ref}
      className="
        fixed
        inset-0
        flex
        flex-col
        items-center
        px-4
        pt-10
        pb-6
        overflow-hidden
      "
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-pink-950 via-rose-900 to-pink-950 -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,200,230,0.22),transparent_60%)] pointer-events-none -z-10" />

      {/* Butterflies */}
      <div className="bfLeft absolute top-24 left-8 text-4xl opacity-70 z-10 pointer-events-none">🦋</div>
      <div className="bfRight absolute bottom-24 right-8 text-5xl opacity-70 z-10 pointer-events-none">🦋</div>
      <div className="bfTop absolute top-10 right-20 text-3xl opacity-60 z-10 pointer-events-none">🦋</div>
      <div className="bfBottom absolute bottom-10 left-20 text-4xl opacity-60 z-10 pointer-events-none">🦋</div>

      {/* Sparkles */}
      <div className="sparkle absolute top-16 left-1/2 text-2xl z-10 pointer-events-none">✨</div>
      <div className="sparkle absolute bottom-24 left-12 text-xl z-10 pointer-events-none">✨</div>
      <div className="sparkle absolute right-16 top-1/2 text-2xl z-10 pointer-events-none">✨</div>
      <div className="sparkle absolute top-1/3 left-6 text-lg z-10 pointer-events-none">✨</div>
      <div className="sparkle absolute bottom-1/3 right-10 text-xl z-10 pointer-events-none">✨</div>

      {/* Hearts */}
      <div className="absolute top-32 right-10 text-3xl animate-pulse z-10 pointer-events-none">💖</div>
      <div className="absolute bottom-32 left-8 text-2xl animate-pulse z-10 pointer-events-none">💕</div>

      {/* Teddy */}
      <div className="absolute bottom-4 right-4 text-5xl animate-bounce z-10 pointer-events-none">🧸</div>

      {/* CARD — flex-1 fills all space between top padding and Next button */}
      <div
        className="
          letterCard
          relative
          z-20
          w-full
          max-w-md
          rounded-[2rem]
          border
          border-white/15
          bg-white/10
          backdrop-blur-xl
          p-6
          shadow-[0_0_40px_rgba(255,180,220,0.18)]
          opacity-0
          flex
          flex-col
          flex-1
          min-h-0
        "
      >
        {/* Glow */}
        <div className="letterGlow absolute inset-0 rounded-[2rem] bg-pink-300/10 blur-3xl pointer-events-none" />

        {/* Title — never shrinks */}
        <h2 className="font-display text-4xl text-center text-white mb-5 relative z-10 flex-shrink-0">
          A Letter For You 💌
        </h2>

        {!open ? (
          /* Envelope closed — static, no scroll needed */
          <div className="flex flex-col items-center gap-6 relative z-10">
            <div
              className="
                text-[7rem]
                leading-none
                cursor-pointer
                hover:scale-110
                active:scale-95
                transition-transform
                duration-300
                select-none
                drop-shadow-[0_0_20px_rgba(255,150,200,0.6)]
              "
              onClick={handleOpen}
            >
              💌
            </div>
            <p className="text-pink-100/80 text-center text-base font-hand leading-relaxed">
              Tap the envelope to open your letter 🎀
            </p>
            <button onClick={handleOpen} className="btn-magical">
              Open Letter ✨
            </button>
          </div>
        ) : (
          /* Letter open — ONLY this scrolls, card stays fixed size */
          <div className="letterContent relative z-10 opacity-0 flex-1 min-h-0 overflow-y-auto pr-1">
            <div
              className="
                rounded-2xl
                bg-pink-50/10
                border
                border-pink-200/20
                p-5
                backdrop-blur-sm
              "
            >
              <p className="font-hand text-2xl text-pink-200 mb-4 text-center">
                Dear {config.recipientName} 💖,
              </p>

              <div className="font-hand text-[1.15rem] leading-relaxed text-pink-100/90 space-y-3 whitespace-pre-line">
                {config.letter}
              </div>

              <p className="font-hand text-xl text-pink-200 mt-5 text-right">
                With all my Care,<br />
                {config.senderName} 💕
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Next button — pinned at bottom, always visible, never moves */}
      <Link
        to="/memory/photo"
        className="btn-magical mt-5 relative z-30 flex-shrink-0"
      >
        Next ➡️
      </Link>
    </div>
  );
}