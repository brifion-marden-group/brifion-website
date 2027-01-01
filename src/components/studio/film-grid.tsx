"use client";

import Image from "next/image";
import { useState } from "react";
import type { StudioFilm } from "@/content/studio";
import styles from "./studio.module.css";

// Pemutar YouTube baru dimuat setelah diklik: halaman tetap ringan dan tidak ada
// permintaan ke YouTube sebelum pengunjung memilih memutar film.
export function FilmGrid({ films }: { films: readonly StudioFilm[] }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className={styles.films}>
      {films.map((film) => (
        <li key={film.slug} className={styles.film}>
          <div className={styles.screen}>
            {playing === film.slug ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                title={`Film pendek ${film.title}`}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                ref={(el) => el?.focus()}
              />
            ) : (
              <button type="button" onClick={() => setPlaying(film.slug)} aria-label={`Putar film ${film.title}, durasi ${film.duration}`}>
                <Image src={`/studio/${film.slug}.jpg`} alt={film.alt} width={1280} height={720} sizes="(max-width: 767px) 100vw, 50vw" />
                <span className={styles.play} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
                <span className={styles.duration} aria-hidden="true">{film.duration}</span>
              </button>
            )}
          </div>
          <h3>{film.title}</h3>
          <p>{film.synopsis}</p>
        </li>
      ))}
    </ul>
  );
}
