import {
  useEffect,
  useRef,
  useState,
} from "react";

import { media } from "@/content/config";

let started = false;

const listeners = new Set<() => void>();

// 🔥 Single persistent audio instance — never destroyed
let globalAudio: HTMLAudioElement | null = null;

function getAudio(): HTMLAudioElement {
  if (!globalAudio) {
    globalAudio = new Audio(media.song);
    globalAudio.volume = 0.45;
    globalAudio.loop = true;
    globalAudio.preload = "auto";
  }
  return globalAudio;
}

export function startMusic() {
  started = true;

  listeners.forEach((listener) => {
    try {
      listener();
    } catch (err) {
      console.error(err);
    }
  });
}

export function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = getAudio();

    // Sync UI state with actual audio state on mount
    setPlaying(!audio.paused);
    setReady(audio.readyState >= 3);

    const handleCanPlay = () => setReady(true);
    const handlePause = () => setPlaying(false);
    const handlePlay = () => setPlaying(true);

    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    const tryPlay = async () => {
      try {
        if (!audio.paused) return;
        await audio.play();
        setPlaying(true);
      } catch {
        console.log("Autoplay blocked");
      }
    };

    listeners.add(tryPlay);

    if (started && audio.paused) {
      requestAnimationFrame(() => tryPlay());
    }

    // ✅ SAFE CLEANUP — only remove listeners, never stop the audio
    return () => {
      listeners.delete(tryPlay);
      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, []);

  const toggleMusic = async () => {
    const audio = getAudio();

    try {
      if (audio.paused) {
        await audio.play();
        setPlaying(true);
      } else {
        audio.pause();
        setPlaying(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <button
      onClick={toggleMusic}
      aria-label="Toggle Music"
      className="
        fixed
        top-4
        right-4
        z-50
        glass
        rounded-full
        w-12
        h-12
        flex
        items-center
        justify-center
        text-xl
        transition-all
        duration-300
        hover:scale-110
        active:scale-95
        backdrop-blur-xl
        shadow-xl
        will-change-transform
      "
      style={{
        transform: "translateZ(0)",
        backfaceVisibility: "hidden",
      }}
    >
      {!ready ? (
        "⏳"
      ) : playing ? (
        <span className="animate-pulse">🎵</span>
      ) : (
        "🔈"
      )}
    </button>
  );
}