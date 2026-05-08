import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Particles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".particle", root);

      items.forEach((el, i) => {
        gsap.set(el, {
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          scale: 0.5 + Math.random() * 0.8,
          opacity: 0.3 + Math.random() * 0.5,
          force3D: true,
        });

        gsap.to(el, {
          y: `-=${30 + Math.random() * 40}`,
          x: `+=${Math.random() * 30 - 15}`,
          opacity: 0,
          duration: 4 + Math.random() * 4,
          repeat: -1,
          delay: i * 0.3,
          ease: "power1.inOut",
          repeatRefresh: true,
          onRepeat: () => {
            gsap.set(el, {
              y: window.innerHeight + 20,
              x: Math.random() * window.innerWidth,
              opacity: 0.3 + Math.random() * 0.5,
            });
          },
        });
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      className="pointer-events-none fixed inset-0 overflow-hidden z-[2]"
      style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="particle absolute text-lg will-change-transform select-none"
        >
          {["?", "??", "??", "?", "??"][i % 5]}
        </div>
      ))}
    </div>
  );
}
