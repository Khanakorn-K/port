"use client";
import { useRef, useEffect, useState } from "react";

export function DinoGame() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/dino-sw.js").catch(() => {
        // The embedded game still works when offline storage is disabled.
      });
    }
  }, []);

  return (
    <iframe
      className="dino"
      src="/dino.html"
      title="Dino Run — press Space, Arrow Up or tap to jump"
    />
  );
}

export function Sound() {
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(
    () => () => {
      void context.current?.close();
    },
    [],
  );
  async function toggle() {
    if (!context.current) {
      const audio = new AudioContext();
      context.current = audio;
      // Slightly detuned fifths create a slow ambient pulse.
      for (const frequency of [110, 110.2, 164.81, 220, 329.63]) {
        const oscillator = audio.createOscillator();
        const volume = audio.createGain();
        volume.gain.value = 0;
        volume.gain.linearRampToValueAtTime(0.024, audio.currentTime + 1.5);
        oscillator.frequency.value = frequency;
        oscillator.connect(volume).connect(audio.destination);
        oscillator.start();
      }
    }
    const audio = context.current;
    if (playing) await audio.suspend();
    else await audio.resume();
    setPlaying(audio.state === "running");
  }
  return (
    <button
      type="button"
      className="sound"
      aria-pressed={playing}
      onClick={toggle}
    >
      <span aria-hidden>
        {[5, 11, 18, 26, 16, 10, 5].map((height, i) => (
          <i key={i} style={{ height, animationDelay: i * -0.19 + "s" }} />
        ))}
      </span>
      Sound {playing ? "on" : "off"}
    </button>
  );
}
