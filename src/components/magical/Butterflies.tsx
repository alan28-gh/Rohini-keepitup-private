import {
  useEffect,
  useRef,
} from "react";

import gsap from "gsap";

export function Butterflies() {
  const ref =
    useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;

    if (!root) return;

    const butterflies: HTMLElement[] = [];

    const ctx = gsap.context(() => {
      const items =
        gsap.utils.toArray<HTMLElement>(
          ".bf"
        );

      butterflies.push(...items);

      items.forEach((el, index) => {
        // Initial position
        gsap.set(el, {
          x:
            Math.random() *
            (window.innerWidth - 80),

          y:
            Math.random() *
            (window.innerHeight - 80),

          scale:
            0.7 + Math.random() * 0.5,

          rotation:
            Math.random() * 10 - 5,

          force3D: true,
        });

        // Floating up/down
        gsap.to(el, {
          y: `+=${12 + Math.random() * 10}`,

          duration:
            2 + Math.random(),

          repeat: -1,

          yoyo: true,

          ease: "sine.inOut",
        });

        // Horizontal drifting
        gsap.to(el, {
          x: `+=${Math.random() * 80 - 40}`,

          duration:
            4 + Math.random() * 2,

          repeat: -1,

          yoyo: true,

          ease: "sine.inOut",
        });

        // Tiny rotation movement
        gsap.to(el, {
          rotation:
            Math.random() > 0.5
              ? 8
              : -8,

          duration:
            2 + Math.random(),

          repeat: -1,

          yoyo: true,

          ease: "sine.inOut",
        });

        // Delayed appearance
        gsap.from(el, {
          opacity: 0,

          scale: 0.4,

          duration: 1,

          delay: index * 0.12,

          ease: "power2.out",
        });
      });
    }, root);

    return () => {
      // ✅ revert scoped animations
      ctx.revert();

      // ✅ KILL ALL butterfly tweens
      gsap.killTweensOf(butterflies);

      // ✅ kill selector fallback
      gsap.killTweensOf(".bf");
    };
  }, []);

  return (
    <div
      ref={ref}
      className="
        pointer-events-none
        fixed
        inset-0
        overflow-hidden
        z-[3]
      "
      style={{
        transform: "translateZ(0)",
        backfaceVisibility:
          "hidden",
      }}
    >
      {Array.from({ length: 6 }).map(
        (_, i) => (
          <div
            key={i}
            className="
              bf
              absolute
              text-4xl
              will-change-transform
              select-none
            "
            style={{
              filter:
                "drop-shadow(0 0 10px rgba(255,180,220,0.5))",
            }}
          >
            🦋
          </div>
        )
      )}
    </div>
  );
}