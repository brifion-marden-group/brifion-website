import Image from "next/image";
import { company, legal } from "@/content/site";
import type { Locale } from "@/content/studio";
import type { StudioCopy } from "@/content/studio/types";
import { LanguageMenu } from "./language-menu";
import styles from "./studio.module.css";

// Header dan footer ringkas untuk versi bahasa asing. Menu situs utama masih berbahasa Indonesia,
// jadi hanya ditautkan sekali dan diberi keterangan.
export function IntlHeader({ locale, copy, waHref }: { locale: Locale; copy: StudioCopy; waHref: string }) {
  return (
    <header className={styles.intlHeader}>
      <div className={`page-width ${styles.intlBar}`}>
        <a href={`/${locale}/studio`} aria-label={`${company.name}, ${copy.hero.eyebrow}`}><Image src="/brand/brifion-logo-terang.png" alt="" width={1683} height={552} preload /></a>
        <div>
          <LanguageMenu locale={locale} label={copy.ui.language} />
          <a className={styles.intlCta} href={waHref} target="_blank" rel="noopener noreferrer">{copy.ui.consult}</a>
        </div>
      </div>
    </header>
  );
}

export function IntlFooter({ copy }: { copy: StudioCopy }) {
  return (
    <footer className={styles.intlFooter}>
      <div className={`page-width ${styles.intlFoot}`}>
        <div>
          <p className={styles.intlTag}>{copy.ui.footer}</p>
          <p>{legal.name} · NIB <bdi>{legal.nib}</bdi> · Bekasi, Indonesia</p>
        </div>
        <ul>
          <li><a href={`mailto:${company.email}`}><bdi>{company.email}</bdi></a></li>
          <li><a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer"><bdi>{company.whatsappDisplay}</bdi></a></li>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <li><a href="/" hrefLang="id">{copy.ui.mainSite}</a></li>
        </ul>
      </div>
    </footer>
  );
}
