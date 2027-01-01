"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./studio.module.css";

export interface FilmItem {
  slug: string;
  youtubeId: string;
  duration: string;
  title: string;
  synopsis: string;
  alt: string;
}

const layouts = {
  two: { className: "", sizes: "(max-width: 767px) 100vw, 50vw" },
  three: { className: styles.filmsThree, sizes: "(max-width: 767px) 100vw, 33vw" },
  feature: { className: styles.filmsFeature, sizes: "(max-width: 767px) 100vw, 58vw" },
} as const;

// Pemutar YouTube baru dimuat setelah diklik: halaman tetap ringan dan tidak ada
// permintaan ke YouTube sebelum pengunjung memilih memutar film.
export function FilmGrid({ films, playLabel, layout = "two", heading: Heading = "h3" }: { films: readonly FilmItem[]; playLabel: string; layout?: keyof typeof layouts; heading?: "h3" | "h4" }) {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className={`${styles.films} ${layouts[layout].className}`}>
      {films.map((film) => (
        <li key={film.slug} className={styles.film}>
          <div className={styles.screen}>
            {playing === film.slug ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${film.youtubeId}?autoplay=1&rel=0`}
                title={film.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                ref={(el) => el?.focus()}
              />
            ) : (
              <button type="button" onClick={() => setPlaying(film.slug)} aria-label={playLabel.replace("{title}", film.title).replace("{duration}", film.duration)}>
                <Image src={`/studio/${film.slug}.jpg`} alt={film.alt} width={1280} height={720} sizes={layouts[layout].sizes} />
                <span className={styles.play} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
                <span className={styles.duration} aria-hidden="true">{film.duration}</span>
              </button>
            )}
          </div>
          <div>
            <Heading>{film.title}</Heading>
            <p>{film.synopsis}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
