"use client";
import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export function Portrait() {
  const position = useMotionValue(0);
  const x = useSpring(position, { stiffness: 55, damping: 18 });
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 170]);
  const scale = useTransform(scrollY, [0, 900], [1, 1.24]);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse")
        position.set((e.clientX / window.innerWidth - 0.5) * 30);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [position, reduced]);
  return (
    <motion.div aria-hidden className="portrait" style={{ x, y, scale }}>
      <Image priority unoptimized fill src="/chrome.webp" alt="" />
    </motion.div>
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
