import Link from "next/link";
import type { Metadata } from "next";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FilmGrid } from "@/components/studio/film-grid";
import { Showreel } from "@/components/studio/showreel";
import styles from "@/components/studio/studio.module.css";
import { SectionHead } from "@/components/ui/section-head";
import s from "@/components/ui/sections.module.css";
import { company } from "@/content/site";
import { behindTheScenes, cinematicClips, explainerClips, studioFilms, studioServices, studioSteps, studioWaMessage } from "@/content/studio";
import { pageMetadata } from "@/lib/seo";

const description = "Studio animasi Brifion membuat video induksi K3 dan SOP, penjelasan produk dan mesin, iklan vertikal, dan film pendek merek. Tonton karya orisinal kami.";

export const metadata: Metadata = pageMetadata({ title: "Studio animasi untuk perusahaan", description, path: "/studio" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${company.url}/studio#service`,
  name: "Studio animasi Brifion",
  serviceType: "Produksi video animasi",
  description,
  url: `${company.url}/studio`,
  areaServed: "ID",
  provider: { "@id": `${company.url}/#organization` },
};

export default function StudioPage() {
  const waHref = `${company.whatsappUrl}?text=${encodeURIComponent(studioWaMessage)}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#konten-utama" className="skip-link">Langsung ke konten</a>
      <SiteHeader />
      <main id="konten-utama" tabIndex={-1} className="distribution-home">
        <section className={styles.hero} aria-labelledby="studio-title">
          <div className={`page-width ${styles.heroLayout}`}>
            <div>
              <p className={styles.heroEyebrow}>Studio animasi</p>
              <h1 id="studio-title">Hal yang rumit, <span>dijelaskan lewat animasi.</span></h1>
              <p className={styles.heroIntro}>Kami membuat video animasi untuk perusahaan: induksi K3, cara kerja produk, iklan, sampai film pendek. Nilai kami dari karya di halaman ini.</p>
              <div className={styles.heroActions}>
                <a className={styles.gold} href={waHref} target="_blank" rel="noopener noreferrer">Bahas kebutuhan video</a>
                <a className={styles.ghost} href="#film">Tonton karya</a>
              </div>
            </div>
            <Showreel />
          </div>
        </section>

        <section id="film" className={s.section} aria-labelledby="film-title">
          <div className="page-width">
            <SectionHead id="film-title" eyebrow="Film pendek" title="Delapan film orisinal, utuh dari awal sampai akhir" intro="Setiap film berdurasi lebih dari satu menit, dengan cerita, karakter, musik, dan efek suara sendiri." />
            <FilmGrid films={studioFilms} />
            <p className={styles.method}>Setiap gambar di film ini digambar dengan kode yang ditulis dengan bantuan AI, tanpa model pembuat gambar atau video. Manusia menentukan arah dan menyetujui hasilnya. <a href={behindTheScenes.href} target="_blank" rel="noopener noreferrer">Tonton proses pembuatannya di {behindTheScenes.title}</a></p>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`} aria-labelledby="penjelasan-title">
          <div className="page-width">
            <SectionHead id="penjelasan-title" eyebrow="Video penjelasan" title="Membuka bagian yang tidak terlihat kamera" intro="Cara yang sama bisa dipakai untuk mesin, produk, atau prosedur kerja Anda. Cuplikan berikut tanpa suara." />
            <ul className={styles.vertical}>
              {explainerClips.map((clip) => (
                <li key={clip.slug}>
                  <video src={`/studio/${clip.slug}.mp4`} poster={`/studio/${clip.slug}.jpg`} width={540} height={960} controls muted loop playsInline preload="none" aria-label={clip.alt} />
                  <h3>{clip.title}</h3>
                  <p>{clip.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.dark} aria-labelledby="sinematik-title">
          <div className={`page-width ${styles.darkLayout}`}>
            <div className={styles.darkHead}>
              <h2 id="sinematik-title">Gaya sinematik untuk pembuka dan kampanye</h2>
              <p>Cocok saat merek Anda butuh suasana besar, bukan penjelasan. Cuplikan tanpa suara.</p>
            </div>
            <ul className={`${styles.vertical} ${styles.three}`}>
              {cinematicClips.map((clip) => (
                <li key={clip.slug}>
                  <video src={`/studio/${clip.slug}.mp4`} poster={`/studio/${clip.slug}.jpg`} width={540} height={960} controls muted loop playsInline preload="none" aria-label={clip.alt} />
                  <h3>{clip.title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="layanan" className={s.section} aria-labelledby="layanan-title">
          <div className="page-width">
            <SectionHead id="layanan-title" eyebrow="Layanan" title="Video yang bisa kami buat untuk Anda" />
            <ul className={styles.services}>
              {studioServices.map((item) => (
                <li key={item.title} className={s.card}>
                  <div className={s.cardBody}>
                    <h3 className={s.cardTitle}>{item.title}</h3>
                    <p className={s.cardText}>{item.body}</p>
                    <ul className={s.checks}>{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`} aria-labelledby="proses-title">
          <div className="page-width">
            <SectionHead id="proses-title" eyebrow="Cara kerja" title="Anda menyetujui cerita sebelum kami membuat gambar" />
            <ol className={`${s.grid3} ${s.grid4}`}>
              {studioSteps.map((step, i) => (
                <li key={step.title} className={`${s.card} ${s.stepCard}`}>
                  <div className={s.cardBody}>
                    <span className={s.stepNo}>0{i + 1}</span>
                    <h3 className={s.cardTitle}>{step.title}</h3>
                    <p className={s.cardText}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={styles.cta}>
              <div>
                <h2>Punya SOP, produk, atau cerita yang perlu dijelaskan?</h2>
                <p>Kirim gambaran singkatnya. Lingkup, jadwal, dan biaya kami sepakati sebelum produksi.</p>
              </div>
              <div className={styles.heroActions}>
                <a className={styles.gold} href={waHref} target="_blank" rel="noopener noreferrer">Chat WhatsApp</a>
                <Link className={styles.ghost} href="/portofolio">Lihat portofolio website</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileCtaBar message={studioWaMessage} />
    </>
  );
}
