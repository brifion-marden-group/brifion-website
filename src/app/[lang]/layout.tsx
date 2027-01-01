import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { company } from "@/content/site";
import { foreignLocales, isForeignLocale } from "@/content/studio";
import "../globals.css";

// Root layout versi bahasa asing. Versi Indonesia memakai src/app/(id)/layout.tsx.
const sans = Manrope({ variable: "--font-manrope", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { template: `%s | ${company.shortName}`, default: company.name },
  applicationName: company.name,
};

export { viewport } from "../(id)/layout";

export function generateStaticParams() {
  return foreignLocales.map((l) => ({ lang: l.code }));
}

export default async function IntlRootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isForeignLocale(lang)) notFound();
  return (
    <html lang={lang === "zh" ? "zh-Hans" : lang} dir={lang === "ar" ? "rtl" : "ltr"} className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
