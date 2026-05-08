import {
  useEffect,
  useRef,
  type ReactNode,
} from "react";

import {
  useRouterState,
} from "@tanstack/react-router";

import gsap from "gsap";

type Props = {
  children: ReactNode;
};

export function PageTransition({
  children,
}: Props) {
  const pageRef =
    useRef<HTMLDivElement>(null);

  const pathname =
    useRouterState({
      select: (s) =>
        s.location.pathname,
    });

  useEffect(() => {
    const el =
      pageRef.current;

    if (!el) return;

    // ✅ Kill old animations
    gsap.killTweensOf(el);

    // ✅ Reset state
    gsap.set(el, {
      opacity: 0,
      y: 20,
      scale: 0.985,
      clearProps: "filter",
    });

    // ✅ Animate current page
    const tween = gsap.to(el, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.75,
      ease: "power2.out",
    });

    return () => {
      tween.kill();

      gsap.killTweensOf(el);
    };
  }, [pathname]);

  return (
    <div
      key={pathname}
      ref={pageRef}
      className="
        relative
        z-10
        min-h-screen
        w-full
      "
      style={{
        isolation: "isolate",
        transform: "translateZ(0)",
        backfaceVisibility:
          "hidden",
      }}
    >
      {children}
    </div>
  );
}