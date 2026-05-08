import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { config, media } from "@/content/config";

export const Route = createFileRoute("/wish")({
  head: () => ({
    meta: [{ title: "A wish for you 💖" }],
  }),
  component: Wish,
});

function Wish() {
  const ref = useRef<HTMLDivElement>(null);

  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const img = new Image();
    img.src = media.profile;

    const prepare = async () => {
      try {
        await img.decode();
      } catch {}

      if (!mounted) return;

      setImageReady(true);

      requestAnimationFrame(async () => {
        const { gsap } = await import("gsap");

        if (!mounted || !ref.current) return;

        const tl = gsap.timeline();

        // profile reveal
        tl.fromTo(
          ".profile-card",
          {
            opacity: 0,
            y: 50,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.1,
            ease: "power3.out",
          }
        );

        // text reveal
        tl.fromTo(
          ".wish-line",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.5"
        );

        // button reveal
        tl.fromTo(
          ".continue-btn",
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.4"
        );

        // floating profile
        gsap.to(".profile-card", {
          y: -10,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // image cinematic zoom
        gsap.to(".profile-image", {
          scale: 1.04,
          duration: 7,
          repeat: -1,
          yoyo: true,
          ease: "none",
        });

        // floating hearts above head
        gsap.to(".top-heart", {
          y: -10,
          duration: 1.8,
          repeat: -1,
          yoyo: true,
          stagger: 0.2,
          ease: "sine.inOut",
        });

        // butterflies movement
        gsap.to(".bf-left", {
          x: 15,
          y: -12,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(".bf-right", {
          x: -18,
          y: -10,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    };

    prepare();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div
      ref={ref}
      className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-pink-950 via-rose-900 to-pink-950"
    >
      {/* soft magical glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,180,220,0.16),transparent_70%)] pointer-events-none" />

      {/* butterflies */}
      <div className="bf-left absolute left-10 top-24 text-4xl opacity-70 pointer-events-none">
        🦋
      </div>

      <div className="bf-right absolute right-10 bottom-32 text-4xl opacity-70 pointer-events-none">
        🦋
      </div>

      {/* loading spinner */}
      {!imageReady && (
        <div className="absolute inset-0 flex items-center justify-center z-50">
          <div className="w-14 h-14 rounded-full border-4 border-pink-200/20 border-t-pink-200 animate-spin" />
        </div>
      )}

      {/* content */}
      <div
        className={`relative z-10 transition-opacity duration-700 ${
          imageReady ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* profile wrapper */}
        <div className="relative flex items-center justify-center">
          
          {/* hearts above head */}
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            <span className="top-heart text-3xl">💖</span>
            <span className="top-heart text-2xl">💕</span>
            <span className="top-heart text-3xl">💗</span>
          </div>

          {/* profile glow */}
          <div className="absolute inset-0 rounded-full bg-pink-300/20 blur-3xl scale-110" />

          {/* profile image */}
          <div className="profile-card relative w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden glow-border border border-white/20">
            <img
              src={media.profile}
              alt={config.name}
              draggable={false}
              className="profile-image w-full h-full object-cover object-center will-change-transform"
            />
          </div>
        </div>

        {/* wish line */}
        <p className="wish-line font-display text-3xl sm:text-4xl mt-10 max-w-xl text-white leading-relaxed drop-shadow-lg">
          {config.wishLine}
        </p>

        {/* subtitle */}
        <p className="mt-4 text-pink-100/80 text-lg max-w-md mx-auto leading-relaxed">
          You deserve every happiness, every smile, and every beautiful moment 💖
        </p>

        {/* continue button */}
        <Link
          to="/cake"
          className="continue-btn btn-magical mt-10 inline-block"
        >
          Continue 💕
        </Link>
      </div>
    </div>
  );
}