import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    let mounted = true;
    (async () => {
      const { gsap } = await import("gsap");
      if (!mounted || !ref.current) return;
      gsap.fromTo(
        ref.current,
        { opacity: 0, scale: 0.985, filter: "blur(10px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 0.9, ease: "power2.out" },
      );
    })();
    return () => { mounted = false; };
  }, [path]);
  return <div ref={ref} className="relative z-10 min-h-screen">{children}</div>;
}
