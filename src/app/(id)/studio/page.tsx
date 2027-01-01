import type { Metadata } from "next";
import { StudioView } from "@/components/studio/studio-view";
import { studioMetadata } from "@/lib/studio-metadata";

export const metadata: Metadata = studioMetadata("id");

export default function StudioPage() {
  return <StudioView locale="id" />;
}
