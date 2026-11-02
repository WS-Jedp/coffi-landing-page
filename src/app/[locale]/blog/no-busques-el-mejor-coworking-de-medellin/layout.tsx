import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { bestCoworkingMetadata, BestCoworkingJsonLd } from "../_no-busques-el-mejor-coworking-de-medellin/seo";
import { bestCoworkingPath } from "../_no-busques-el-mejor-coworking-de-medellin/content";

// es version of the EN/ES pair. The en version lives at bestCoworkingPath("en").
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return bestCoworkingMetadata(locale === "en" ? "en" : "es");
}

export default async function BlogPostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "en") {
    permanentRedirect(bestCoworkingPath("en"));
  }

  return (
    <>
      <BestCoworkingJsonLd lang="es" />
      {children}
    </>
  );
}
