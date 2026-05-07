import { useEffect, useRef } from "react";

export function Particles() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const spawn = () => {
      const isHeart = Math.random() < 0.3;
      const el = document.createElement("div");
      el.className = "absolute";
      const size = isHeart ? 14 + Math.random() * 14 : 3 + Math.random() * 4;
      el.style.left = Math.random() * 100 + "vw";
      el.style.bottom = "-20px";
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
      el.style.animation = `float-up ${10 + Math.random() * 10}s linear forwards`;
      if (isHeart) {
        el.innerHTML = `<svg viewBox="0 0 24 24" fill="rgba(255,130,180,0.7)" style="width:100%;height:100%;filter:drop-shadow(0 0 6px rgba(255,150,200,0.8))"><path d="M12 21s-7-4.5-9.5-9C.5 8 3 4 6.5 4 9 4 10.7 5.5 12 7.3 13.3 5.5 15 4 17.5 4 21 4 23.5 8 21.5 12 19 16.5 12 21 12 21z"/></svg>`;
      } else {
        el.style.background = "radial-gradient(circle, rgba(255,255,255,0.95), rgba(255,200,230,0.4) 60%, transparent)";
        el.style.borderRadius = "50%";
        el.style.boxShadow = "0 0 8px rgba(255,200,230,0.8)";
      }
      root.appendChild(el);
      setTimeout(() => el.remove(), 22000);
    };
    const id = setInterval(spawn, 280);
    for (let i = 0; i < 8; i++) setTimeout(spawn, i * 100);
    return () => clearInterval(id);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed inset-0 z-[4] overflow-hidden" />;
}
