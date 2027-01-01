import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StudioView } from "@/components/studio/studio-view";
import { isForeignLocale } from "@/content/studio";
import { studioMetadata } from "@/lib/studio-metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/studio">): Promise<Metadata> {
  const { lang } = await params;
  return isForeignLocale(lang) ? studioMetadata(lang) : {};
}

export default async function IntlStudioPage({ params }: PageProps<"/[lang]/studio">) {
  const { lang } = await params;
  if (!isForeignLocale(lang)) notFound();
  return <StudioView locale={lang} />;
}
