import { useEffect, useRef, useState } from "react";
import { media } from "@/content/config";

let started = false;
const listeners = new Set<() => void>();
export function startMusic() {
  started = true;
  listeners.forEach((l) => l());
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const tryPlay = () => {
      const a = audioRef.current;
      if (!a) return;
      a.volume = 0.55;
      a.play().then(() => setPlaying(true)).catch(() => {});
    };
    listeners.add(tryPlay);
    if (started) tryPlay();
    return () => { listeners.delete(tryPlay); };
  }, []);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) { a.play(); setMuted(false); setPlaying(true); }
    else { a.pause(); setMuted(true); setPlaying(false); }
  };

  return (
    <>
      <audio ref={audioRef} loop preload="auto" src={media.song} />
      <button
        onClick={toggle}
        aria-label="Toggle music"
        className="fixed top-4 right-4 z-50 glass rounded-full w-11 h-11 flex items-center justify-center text-lg hover:scale-110 transition"
      >
        {playing && !muted ? "🔊" : "🔈"}
      </button>
    </>
  );
}
