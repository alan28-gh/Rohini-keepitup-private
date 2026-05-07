import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { config, media } from "@/content/config";

export const Route = createFileRoute("/memory/video")({
  head: () => ({ meta: [{ title: "Our memories 🎥" }] }),
  component: VideoMemory,
});

function VideoMemory() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (async () => {
      const { gsap } = await import("gsap");
      if (ref.current) {
        gsap.from(ref.current.querySelector(".book"), { rotateY: -90, opacity: 0, duration: 1.4, ease: "power3.out", transformOrigin: "left center" });
      }
    })();
  }, []);
  return (
    <div ref={ref} className="min-h-screen flex flex-col items-center justify-center px-4 py-10">
      <div className="book glass rounded-3xl p-5 max-w-md w-full glow-border" style={{ perspective: "1000px" }}>
        <div className="flex justify-between text-2xl mb-2"><span>🧸</span><span>🧸</span></div>
        <div className="rounded-2xl overflow-hidden bg-black aspect-video">
          <video src={media.video} controls playsInline className="w-full h-full object-cover" poster="" />
        </div>
        <p className="font-hand text-xl text-center mt-4 text-foreground/80">{config.videoCaption}</p>
        <a href={media.video} download className="btn-magical mt-5 inline-block w-full text-center">Download Video ⬇️</a>
      </div>
      <Link to="/memory/letter" className="btn-magical mt-8">Next 💌</Link>
    </div>
  );
}
