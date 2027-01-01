import Link from "next/link";
import { MobileCtaBar } from "@/components/mobile-cta-bar";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SectionHead } from "@/components/ui/section-head";
import s from "@/components/ui/sections.module.css";
import { company } from "@/content/site";
import { behindTheScenes, cinematicClips, explainerClips, locales, machineFilms, scienceFilm, storyFilms, studioCopy, type Locale } from "@/content/studio";
import { FilmGrid } from "./film-grid";
import { IntlFooter, IntlHeader } from "./intl-chrome";
import { LanguageMenu } from "./language-menu";
import { Showreel } from "./showreel";
import styles from "./studio.module.css";

// Satu tampilan untuk semua bahasa; teksnya dari src/content/studio/<bahasa>.ts.
export function StudioView({ locale }: { locale: Locale }) {
  const copy = studioCopy[locale];
  const { ui, hero, machines, films, explainers, cinematic, services, steps, closing } = copy;
  const indonesian = locale === "id";
  const path = locales.find((l) => l.code === locale)!.path;
  const waHref = `${company.whatsappUrl}?text=${encodeURIComponent(copy.waMessage)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${company.url}${path}#service`,
    name: `${company.shortName}: ${copy.metaTitle}`,
    serviceType: "Animation video production",
    description: copy.metaDescription,
    url: `${company.url}${path}`,
    areaServed: ["ID", "GB", "US"],
    provider: { "@id": `${company.url}/#organization`, "@type": "Organization", name: company.name, url: company.url },
  };
  // Huruf Jepang, Mandarin, dan Arab rusak bila jarak hurufnya dirapatkan.
  const script = ["ja", "zh", "ar"].includes(locale) ? styles.wideScript : "";

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#konten-utama" className="skip-link">{ui.skip}</a>
      {indonesian ? <SiteHeader extra={<LanguageMenu locale={locale} label={ui.language} />} /> : <IntlHeader locale={locale} copy={copy} waHref={waHref} />}
      <main id="konten-utama" tabIndex={-1} className={`distribution-home ${script}`}>
        <section className={styles.hero} aria-labelledby="studio-title">
          <div className={`page-width ${styles.heroLayout}`}>
            <div>
              <p className={styles.heroEyebrow}>{hero.eyebrow}</p>
              <h1 id="studio-title">{hero.title} <span>{hero.accent}</span></h1>
              <p className={styles.heroIntro}>{hero.intro}</p>
              <div className={styles.heroActions}>
                <a className={styles.gold} href={waHref} target="_blank" rel="noopener noreferrer">{hero.cta}</a>
                <a className={styles.ghost} href="#mesin">{hero.watch}</a>
              </div>
            </div>
            <Showreel label={hero.reel} play={hero.reelPlay} pause={hero.reelPause} />
          </div>
        </section>

        <section id="mesin" className={s.section} aria-labelledby="mesin-title">
          <div className="page-width">
            <SectionHead id="mesin-title" eyebrow={machines.eyebrow} title={machines.title} intro={machines.intro} />
            <h3 className={styles.groupTitle}>{machines.process}</h3>
            <FilmGrid layout="three" heading="h4" playLabel={ui.play} films={machineFilms.process.map((f) => ({ ...f, ...machines.items[f.slug] }))} />
            <h3 className={styles.groupTitle}>{machines.marine}</h3>
            <FilmGrid heading="h4" playLabel={ui.play} films={machineFilms.marine.map((f) => ({ ...f, ...machines.items[f.slug] }))} />
            <p className={styles.method}>{machines.note}</p>
          </div>
        </section>

        <section className={`${s.section} ${s.alt}`} aria-labelledby="penjelasan-title">
          <div className="page-width">
            <SectionHead id="penjelasan-title" eyebrow={explainers.eyebrow} title={explainers.title} intro={explainers.intro} />
            <FilmGrid layout="feature" playLabel={ui.play} films={[{ ...scienceFilm, ...explainers.science }]} />
            <ul className={`${styles.vertical} ${styles.afterFeature}`}>
              {explainerClips.map((slug) => {
                const clip = explainers.clips[slug];
                return (
                  <li key={slug}>
                    <video src={`/studio/${slug}.mp4`} poster={`/studio/${slug}.jpg`} width={540} height={960} controls muted loop playsInline preload="none" aria-label={clip.alt} />
                    <h3>{clip.title}</h3>
                    <p>{clip.note}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="film" className={s.section} aria-labelledby="film-title">
          <div className="page-width">
            <SectionHead id="film-title" eyebrow={films.eyebrow} title={films.title} intro={films.intro} />
            <FilmGrid playLabel={ui.play} films={storyFilms.map((f) => ({ ...f, ...films.items[f.slug] }))} />
            <p className={styles.method}>{films.method} <a href={behindTheScenes.href} target="_blank" rel="noopener noreferrer">{films.methodLink}</a></p>
          </div>
        </section>

        <section className={styles.dark} aria-labelledby="sinematik-title">
          <div className={`page-width ${styles.darkLayout}`}>
            <div className={styles.darkHead}>
              <h2 id="sinematik-title">{cinematic.title}</h2>
              <p>{cinematic.intro}</p>
            </div>
            <ul className={`${styles.vertical} ${styles.three}`}>
              {cinematicClips.map((slug) => (
                <li key={slug}>
                  <video src={`/studio/${slug}.mp4`} poster={`/studio/${slug}.jpg`} width={540} height={960} controls muted loop playsInline preload="none" aria-label={cinematic.clips[slug].alt} />
                  <h3>{cinematic.clips[slug].title}</h3>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="layanan" className={s.section} aria-labelledby="layanan-title">
          <div className="page-width">
            <SectionHead id="layanan-title" eyebrow={services.eyebrow} title={services.title} />
            <ul className={styles.services}>
              {services.items.map((item) => (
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
            <SectionHead id="proses-title" eyebrow={steps.eyebrow} title={steps.title} />
            <ol className={`${s.grid3} ${s.grid4}`}>
              {steps.items.map((step, i) => (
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
                <h2>{closing.title}</h2>
                <p>{closing.body}</p>
              </div>
              <div className={styles.heroActions}>
                <a className={styles.gold} href={waHref} target="_blank" rel="noopener noreferrer">{ui.chat}</a>
                {indonesian ? <Link className={styles.ghost} href="/portofolio">Lihat portofolio website</Link> : <a className={styles.ghost} href={`mailto:${company.email}`}>{ui.email}</a>}
              </div>
            </div>
          </div>
        </section>
      </main>
      {indonesian ? <SiteFooter /> : <IntlFooter copy={copy} />}
      <MobileCtaBar message={copy.waMessage} label={ui.consult} ariaLabel={ui.chat} />
    </>
  );
}
