import Image from "next/image";
import Link from "next/link";
import { studioFilms } from "@/content/studio";
import s from "@/components/ui/sections.module.css";
import { SectionHead } from "@/components/ui/section-head";
import styles from "./studio.module.css";

const picks = ["gong", "wrong-poncho", "wolf-side"];

// Pengantar studio animasi di homepage; karya lengkap ada di /studio.
export function StudioTeaser() {
  return (
    <section className={`${s.section} ${s.alt}`} aria-labelledby="studio-teaser-title">
      <div className="page-width">
        <SectionHead id="studio-teaser-title" eyebrow="Studio animasi" title="Kami juga membuat video animasi untuk perusahaan" intro="Video induksi K3, cara kerja produk, iklan, dan film pendek. Ini sebagian karya orisinal kami." />
        <ul className={styles.teaser}>
          {studioFilms.filter((f) => picks.includes(f.slug)).map((film) => (
            <li key={film.slug}><Image src={`/studio/${film.slug}.jpg`} alt={film.alt} width={1280} height={720} sizes="(max-width: 767px) 100vw, 33vw" /></li>
          ))}
        </ul>
        <div className={s.actions}><Link className={s.btnSolid} href="/studio">Buka studio animasi</Link></div>
      </div>
    </section>
  );
}
