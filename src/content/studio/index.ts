// Data halaman studio yang sama untuk semua bahasa. Teks per bahasa ada di file id.ts, en.ts, dst.
// Semua karya di sini adalah karya orisinal Brifion, BUKAN proyek klien; jangan mengubah labelnya
// menjadi proyek klien. Sinopsis mengikuti deskripsi resmi di YouTube.
// Harga layanan animasi belum ditetapkan resmi, jadi sengaja tidak ditampilkan.
import { ar } from "./ar";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { id } from "./id";
import { ja } from "./ja";
import type { StudioCopy } from "./types";
import { zh } from "./zh";

export const locales = [
  { code: "id", label: "Bahasa Indonesia", og: "id_ID", path: "/studio" },
  { code: "en", label: "English", og: "en_GB", path: "/en/studio" },
  { code: "es", label: "Español", og: "es_ES", path: "/es/studio" },
  { code: "fr", label: "Français", og: "fr_FR", path: "/fr/studio" },
  { code: "de", label: "Deutsch", og: "de_DE", path: "/de/studio" },
  { code: "ja", label: "日本語", og: "ja_JP", path: "/ja/studio" },
  { code: "zh", label: "简体中文", og: "zh_CN", path: "/zh/studio" },
  { code: "ar", label: "العربية", og: "ar_AR", path: "/ar/studio" },
] as const;

export type Locale = (typeof locales)[number]["code"];

export const studioCopy: Record<Locale, StudioCopy> = { id, en, es, fr, de, ja, zh, ar };

// Bahasa selain Indonesia memakai rute /[lang]/studio.
export const foreignLocales = locales.filter((l) => l.code !== "id");
export const isForeignLocale = (code: string): code is Exclude<Locale, "id"> => foreignLocales.some((l) => l.code === code);

// hreflang: pengunjung dengan bahasa lain diarahkan ke versi Inggris.
export const studioLanguages: Record<string, string> = {
  ...Object.fromEntries(locales.map((l) => [l.code === "zh" ? "zh-Hans" : l.code, l.path])),
  "x-default": "/en/studio",
};

export const machineFilms = {
  process: [
    { slug: "z-blade-mixer", youtubeId: "3SymJ_6hLSo", duration: "1:00" },
    { slug: "rotor-stator-mixer", youtubeId: "M2L8tMPNHws", duration: "1:00" },
    { slug: "piston-pump", youtubeId: "JHJMjaENG2Q", duration: "1:00" },
  ],
  marine: [
    { slug: "steam-engine", youtubeId: "yetSh9WSpdE", duration: "2:30" },
    { slug: "submarine", youtubeId: "D9EpNhK1HcY", duration: "2:30" },
    { slug: "lighthouse", youtubeId: "gJEpZVOmXVw", duration: "2:30" },
    { slug: "ship-steering", youtubeId: "C8I7zjBGe-k", duration: "2:30" },
  ],
} as const;

export const scienceFilm = { slug: "ask-for-a-friend", youtubeId: "f-iTSNNPsd8", duration: "2:21" } as const;

export const storyFilms = [
  { slug: "gong", title: "GONG", youtubeId: "OEcK7kav5pI", duration: "1:17" },
  { slug: "wrong-poncho", title: "WRONG PONCHO", youtubeId: "d4NkCZ-UrI8", duration: "1:17" },
  { slug: "big-breath", title: "BIG BREATH", youtubeId: "WWbKbmdH0EQ", duration: "1:16" },
  { slug: "everyone-stands-still", title: "EVERYONE STANDS STILL", youtubeId: "eI1lr3AEvsw", duration: "1:26" },
  { slug: "last-delivery-east", title: "LAST DELIVERY EAST", youtubeId: "yfIVpFbqsZo", duration: "1:23" },
  { slug: "forte", title: "FORTE", youtubeId: "lCzAPl7vLn4", duration: "1:17" },
  { slug: "wolf-side", title: "WOLF SIDE", youtubeId: "2sQpsZxBPzA", duration: "1:20" },
  { slug: "no-dog-has-ever-died", title: "NO DOG HAS EVER DIED", youtubeId: "OvtJHTNzLkU", duration: "1:24" },
] as const;

export const explainerClips = ["cara-kerja-drone", "how-a-watch-keeps-time", "buffett-snowball", "oyen-popcorn"] as const;
export const cinematicClips = ["black-hole", "hurricane-galaxy", "everything-is-connected"] as const;

export const behindTheScenes = { title: "ALL CAPS", href: "https://youtu.be/_naWu8gIOiI" } as const;
