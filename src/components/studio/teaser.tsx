import Image from "next/image";
import Link from "next/link";
import { studioCopy } from "@/content/studio";
import s from "@/components/ui/sections.module.css";
import { SectionHead } from "@/components/ui/section-head";
import styles from "./studio.module.css";

const { films, machines } = studioCopy.id;
const picks = [
  { slug: "submarine", alt: machines.items.submarine.alt },
  { slug: "rotor-stator-mixer", alt: machines.items["rotor-stator-mixer"].alt },
  { slug: "gong", alt: films.items.gong.alt },
];

// Pengantar studio animasi di homepage; karya lengkap ada di /studio.
export function StudioTeaser() {
  return (
    <section className={`${s.section} ${s.alt}`} aria-labelledby="studio-teaser-title">
      <div className="page-width">
        <SectionHead id="studio-teaser-title" eyebrow="Studio animasi" title="Kami juga membuat video animasi untuk perusahaan" intro="Bedah alat 3D, video induksi K3, iklan, dan film pendek. Ini sebagian karya orisinal kami." />
        <ul className={styles.teaser}>
          {picks.map((film) => (
            <li key={film.slug}><Image src={`/studio/${film.slug}.jpg`} alt={film.alt} width={1280} height={720} sizes="(max-width: 767px) 100vw, 33vw" /></li>
          ))}
        </ul>
        <div className={s.actions}><Link className={s.btnSolid} href="/studio">Buka studio animasi</Link><Link className={s.btnOutline} href="/en/studio" lang="en" hrefLang="en">View in English</Link></div>
      </div>
    </section>
  );
}
