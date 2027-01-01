import type { Metadata } from "next";
import { locales, studioCopy, studioLanguages, type Locale } from "@/content/studio";
import { pageMetadata } from "./seo";

export function studioMetadata(locale: Locale): Metadata {
  const { metaTitle: title, metaDescription: description, machines } = studioCopy[locale];
  const { path, og } = locales.find((l) => l.code === locale)!;
  const base = pageMetadata({ title, description, path });
  const images = [{ url: "/studio/submarine.jpg", width: 1280, height: 720, alt: machines.items.submarine.alt }];
  return {
    ...base,
    alternates: { canonical: path, languages: studioLanguages },
    openGraph: { ...base.openGraph, locale: og, images },
    twitter: { ...base.twitter, images },
  };
}
