import { createFileRoute, Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
} from "react";

import { config, media } from "@/content/config";

export const Route = createFileRoute("/memory/video")({
  component: VideoMemory,
});

function VideoMemory() {
  const ref = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const leftButterflyRef = useRef<HTMLDivElement>(null);
  const rightButterflyRef = useRef<HTMLDivElement>(null);
  const heartOneRef = useRef<HTMLDivElement>(null);
  const heartTwoRef = useRef<HTMLDivElement>(null);
  const teddyRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [loaded, setLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let active = true;
    let ctx: any;

    const init = async () => {
      const { gsap } = await import("gsap");
      if (!active || !ref.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, scale: 0.92, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: "power3.out" }
        );

        gsap.to(cardRef.current, {
          y: -10,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(glowRef.current, {
          opacity: 0.7,
          scale: 1.08,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(leftButterflyRef.current, {
          x: 20,
          y: -10,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(rightButterflyRef.current, {
          x: -20,
          y: -14,
          duration: 4.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(heartOneRef.current, {
          y: -18,
          x: 5,
          duration: 2.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(heartTwoRef.current, {
          y: -14,
          x: -5,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(teddyRef.current, {
          y: -10,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }, ref);
    };

    init();

    return () => {
      active = false;
      if (ctx) ctx.revert();
    };
  }, [mounted]);

  useEffect(() => {
    if (!mounted) return;

    const video = videoRef.current;
    if (!video) return;

    const handleLoaded = () => setLoaded(true);
    const handleError = () => console.error("Video failed to load");

    video.addEventListener("loadeddata", handleLoaded);
    video.addEventListener("error", handleError);

    return () => {
      video.removeEventListener("loadeddata", handleLoaded);
      video.removeEventListener("error", handleError);
      video.pause();
    };
  }, [mounted]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-950 via-rose-900 to-pink-950" />
    );
  }

  return (
    // Outer container locked to screen — nothing overflows
    <div
      key="video-memory-page"
      ref={ref}
      style={{ isolation: "isolate" }}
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
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,210,230,0.22),transparent_60%)] pointer-events-none" />

      {/* Butterflies */}
      <div ref={leftButterflyRef} className="absolute top-24 left-6 text-4xl opacity-70 z-10 pointer-events-none">🦋</div>
      <div ref={rightButterflyRef} className="absolute bottom-24 right-6 text-5xl opacity-70 z-10 pointer-events-none">🦋</div>

      {/* Hearts */}
      <div ref={heartOneRef} className="absolute top-28 right-10 text-3xl z-10 pointer-events-none">💖</div>
      <div ref={heartTwoRef} className="absolute bottom-32 left-8 text-2xl z-10 pointer-events-none">💕</div>

      {/* Teddy */}
      <div ref={teddyRef} className="absolute bottom-5 right-5 text-5xl z-10 pointer-events-none">🧸</div>

      {/* Sparkles */}
      <div className="absolute top-10 left-1/2 text-2xl animate-pulse pointer-events-none z-10">✨</div>
      <div className="absolute bottom-16 left-1/3 text-xl animate-pulse pointer-events-none z-10">✨</div>

      {/* MAIN CARD — flex-1 fills all space between top and Next button */}
      <div
        ref={cardRef}
        className="
          relative
          z-20
          w-full
          max-w-md
          rounded-[2rem]
          border
          border-white/15
          bg-white/10
          backdrop-blur-xl
          p-5
          shadow-[0_0_40px_rgba(255,180,220,0.18)]
          flex
          flex-col
          flex-1
          min-h-0
        "
      >
        {/* Glow */}
        <div
          ref={glowRef}
          className="absolute inset-0 rounded-[2rem] bg-pink-300/10 blur-3xl pointer-events-none"
        />

        {/* Title — never shrinks */}
        <h2 className="font-display text-4xl text-center text-white mb-5 relative z-10 flex-shrink-0">
          💖A Small Edit For "You" 🎥
        </h2>

        {/* Scrollable content area — only this scrolls */}
        <div className="flex-1 min-h-0 overflow-y-auto pr-1 relative z-10">

          {/* Video Container */}
          <div className="relative rounded-[1.5rem] overflow-hidden aspect-video bg-black/40 border border-white/10 flex-shrink-0">
            {/* Loading Spinner */}
            {!loaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-20">
                <div className="w-10 h-10 border-4 border-pink-200/30 border-t-pink-200 rounded-full animate-spin" />
              </div>
            )}

            {/* Video */}
            <video
              ref={videoRef}
              src={media.video}
              controls
              playsInline
              preload="auto"
              autoPlay={false}
              muted={false}
              className={`
                w-full
                h-full
                object-cover
                transition-opacity
                duration-700
                ${loaded ? "opacity-100" : "opacity-0"}
              `}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </div>

          {/* Caption */}
          <p className="font-hand text-[1.4rem] text-center mt-5 text-pink-100/90 leading-relaxed">
            {config.videoCaption}
          </p>

          {/* Download */}
          <a
            href={media.video}
            download
            className="btn-magical mt-6 inline-block w-full text-center"
          >
            Download Video ⬇️
          </a>

        </div>
      </div>

      {/* Next button — pinned at bottom, always visible, never moves */}
      <Link
        to="/memory/letter"
        className="btn-magical mt-5 relative z-30 flex-shrink-0"
      >
        Next Memory 💌
      </Link>
    </div>
  );
}