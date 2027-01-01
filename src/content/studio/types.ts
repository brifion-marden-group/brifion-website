type MachineSlug = "z-blade-mixer" | "rotor-stator-mixer" | "piston-pump" | "steam-engine" | "submarine" | "lighthouse" | "ship-steering";
type StorySlug = "gong" | "wrong-poncho" | "big-breath" | "everyone-stands-still" | "last-delivery-east" | "forte" | "wolf-side" | "no-dog-has-ever-died";
type ClipSlug = "cara-kerja-drone" | "how-a-watch-keeps-time" | "buffett-snowball" | "oyen-popcorn";
type CinematicSlug = "black-hole" | "hurricane-galaxy" | "everything-is-connected";

// Semua bahasa wajib mengisi bentuk ini, jadi teks yang terlewat langsung gagal saat build.
export interface StudioCopy {
  metaTitle: string;
  metaDescription: string;
  ui: {
    skip: string;
    language: string;
    /** Memakai {title} dan {duration}. */
    play: string;
    chat: string;
    email: string;
    consult: string;
    footer: string;
    /** Penanda bahwa situs utama berbahasa Indonesia. */
    mainSite: string;
  };
  hero: { eyebrow: string; title: string; accent: string; intro: string; cta: string; watch: string; reel: string; reelPlay: string; reelPause: string };
  machines: {
    eyebrow: string; title: string; intro: string; process: string; marine: string; note: string;
    items: Record<MachineSlug, { title: string; synopsis: string; alt: string }>;
  };
  films: { eyebrow: string; title: string; intro: string; method: string; methodLink: string; items: Record<StorySlug, { synopsis: string; alt: string }> };
  explainers: {
    eyebrow: string; title: string; intro: string;
    science: { title: string; synopsis: string; alt: string };
    clips: Record<ClipSlug, { title: string; note: string; alt: string }>;
  };
  cinematic: { title: string; intro: string; clips: Record<CinematicSlug, { title: string; alt: string }> };
  services: { eyebrow: string; title: string; items: readonly { title: string; body: string; points: readonly string[] }[] };
  steps: { eyebrow: string; title: string; items: readonly { title: string; body: string }[] };
  closing: { title: string; body: string };
  waMessage: string;
}
