import { locales, type Locale } from "@/content/studio";
import styles from "./studio.module.css";

// Popover bawaan browser: tertutup sendiri lewat Escape atau klik di luar, tanpa JavaScript tambahan.
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const current = locales.find((l) => l.code === locale)!;
  return (
    <div className={styles.language}>
      <button type="button" popoverTarget="menu-bahasa" aria-label={`${label}: ${current.label}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
        <span>{current.code.toUpperCase()}</span>
      </button>
      <nav id="menu-bahasa" popover="auto" aria-label={label} className={styles.languageMenu}>
        <ul>
          {locales.map((l) => (
            // Setiap bahasa punya root layout sendiri (atribut lang dan dir), jadi pindah halaman penuh.
            <li key={l.code}><a href={l.path} lang={l.code} hrefLang={l.code} aria-current={l.code === locale ? "page" : undefined}>{l.label}</a></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
