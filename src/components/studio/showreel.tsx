"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./studio.module.css";

// Cuplikan tanpa suara. Tidak diputar otomatis jika pengunjung memilih gerakan minimal.
export function Showreel() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={styles.reel}>
      <video ref={video} src="/studio/showreel.mp4" poster="/studio/gong.jpg" muted loop playsInline preload="metadata" aria-label="Cuplikan delapan film pendek animasi Brifion, tanpa suara" onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      <button type="button" onClick={toggle}>{paused ? "Putar cuplikan" : "Jeda cuplikan"}</button>
    </div>
  );
}
