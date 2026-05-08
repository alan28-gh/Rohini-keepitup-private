import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { config, media } from "@/content/config";

export const Route = createFileRoute("/memory/photo")({
  head: () => ({
    meta: [{ title: "A frozen moment 📸" }],
  }),
  component: PhotoMemory,
});

function PhotoMemory() {
  const ref = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);
  const heart1Ref = useRef<HTMLDivElement>(null);
  const heart2Ref = useRef<HTMLDivElement>(null);
  const heart3Ref = useRef<HTMLDivElement>(null);
  const butterflyLeftRef = useRef<HTMLDivElement>(null);
  const butterflyRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.src = media.photo;
    if (img.complete) {
      setImageLoaded(true);
    } else {
      img.onload = () => setImageLoaded(true);
      img.onerror = () => setImageLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!imageLoaded) return;

    let mounted = true;
    let ctx: any;

    const init = async () => {
      if (!mounted || !ref.current) return;

      const { gsap } = await import("gsap");

      ctx = gsap.context(() => {
        gsap.fromTo(
          ref.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, ease: "power2.out" }
        );

        gsap.from(cardRef.current, {
          scale: 0.85,
          opacity: 0,
          y: 40,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        });

        gsap.to(cardRef.current, {
          y: -12,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.4,
        });

        gsap.to(imageRef.current, {
          scale: 1.08,
          duration: 8,
          repeat: -1,
          yoyo: true,
          ease: "none",
        });

        gsap.fromTo(
          shineRef.current,
          { x: "-160%" },
          {
            x: "180%",
            duration: 2.8,
            repeat: -1,
            repeatDelay: 2,
            ease: "power1.inOut",
            delay: 0.8,
          }
        );

        gsap.to(heart1Ref.current, { y: -18, x: 6, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(heart2Ref.current, { y: -14, x: -5, duration: 3, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(heart3Ref.current, { y: -22, duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(butterflyLeftRef.current, { x: 20, y: -10, duration: 4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.to(butterflyRightRef.current, { x: -20, y: -15, duration: 4.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }, ref);
    };

    init();

    return () => {
      mounted = false;
      if (ctx) ctx.revert();
      import("gsap").then(({ gsap }) => {
        gsap.killTweensOf([
          cardRef.current, imageRef.current, shineRef.current,
          heart1Ref.current, heart2Ref.current, heart3Ref.current,
          butterflyLeftRef.current, butterflyRightRef.current,
        ]);
      });
    };
  }, [imageLoaded]);

  if (!imageLoaded) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-950 via-rose-900 to-pink-950">
        <div className="text-6xl animate-bounce mb-4">💖</div>
        <p className="font-hand text-pink-200 text-xl animate-pulse">
          Loading your moment...
        </p>
      </div>
    );
  }

  return (
    <div
      key="photo-memory-page"
      ref={ref}
      style={{ isolation: "isolate", opacity: 0 }}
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
        bg-gradient-to-b
        from-pink-950
        via-rose-900
        to-pink-950
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,190,220,0.35),transparent_60%)] pointer-events-none" />

      {/* Butterflies */}
      <div ref={butterflyLeftRef} className="absolute top-24 left-8 text-4xl opacity-70 pointer-events-none z-10">🦋</div>
      <div ref={butterflyRightRef} className="absolute bottom-28 right-10 text-5xl opacity-70 pointer-events-none z-10">🦋</div>

      {/* Hearts */}
      <div ref={heart1Ref} className="absolute top-20 right-20 text-3xl pointer-events-none z-10">💖</div>
      <div ref={heart2Ref} className="absolute bottom-32 left-12 text-2xl pointer-events-none z-10">💕</div>
      <div ref={heart3Ref} className="absolute top-1/2 right-8 text-4xl pointer-events-none z-10">💗</div>

      {/* Sparkles */}
      <div className="absolute top-10 left-1/2 text-2xl animate-pulse pointer-events-none z-10">✨</div>
      <div className="absolute bottom-14 left-1/3 text-xl animate-pulse pointer-events-none z-10">✨</div>

      {/* MAIN CARD */}
      <div
        ref={cardRef}
        className="
          relative
          glass
          rounded-[2rem]
          p-4
          glow-border
          max-w-sm
          w-full
          z-20
          flex
          flex-col
          flex-1
          min-h-0
        "
      >
        {/* Teddy Top */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-6xl drop-shadow-lg pointer-events-none">
          🧸
        </div>

        {/* Scrollable content */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-1">

          {/* Image Container */}
          <div className="relative rounded-[1.5rem] overflow-hidden aspect-[4/5] bg-gradient-to-br from-pink-soft to-lavender">
            <img
              ref={imageRef}
              src={media.photo}
              alt={config.name}
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute inset-0 flex items-center justify-center font-display text-9xl text-white/70 pointer-events-none -z-10">
              {config.name[0]}
            </div>
            <div
              ref={shineRef}
              className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] pointer-events-none"
            />
          </div>

          {/* Caption */}
          <p className="font-hand text-[1.5rem] text-center mt-5 text-pink-100/90 leading-relaxed">
            {config.photoCaption}
          </p>

          {/* photoMessage — dark solid background so text is always readable */}
          <div
            className="
              mt-4
              rounded-2xl
              bg-black/40
              border
              border-pink-300/20
              p-4
            "
          >
            {/* Decorative top line */}
            <p className="text-center text-pink-300 text-lg mb-2">💌</p>

            <p className="font-hand text-[1.1rem] leading-relaxed text-white text-center whitespace-pre-line">
              {config.photoMessage}
            </p>

            <p className="text-center text-pink-300 text-lg mt-2">💕</p>
          </div>

          <div className="h-4" />
        </div>

        {/* Bottom corner decorations */}
        <div className="absolute bottom-3 left-3 text-3xl pointer-events-none">🧸</div>
        <div className="absolute bottom-3 right-3 text-3xl pointer-events-none">🌹</div>
      </div>

      {/* Buttons — always pinned at bottom */}
      <div className="flex flex-col sm:flex-row gap-3 mt-5 z-30 flex-shrink-0 w-full max-w-sm">
        <a href={media.photo} download className="btn-magical text-center flex-1">
          Download Photo ⬇️
        </a>
        <Link to="/surprise" className="btn-magical text-center flex-1">
          One More Surprise 🌹
        </Link>
      </div>
    </div>
  );
}