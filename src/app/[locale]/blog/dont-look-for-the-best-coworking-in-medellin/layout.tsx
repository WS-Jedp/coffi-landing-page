import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { bestCoworkingMetadata, BestCoworkingJsonLd } from "../_no-busques-el-mejor-coworking-de-medellin/seo";
import { bestCoworkingPath } from "../_no-busques-el-mejor-coworking-de-medellin/content";

// en version of the EN/ES pair. The es version lives at bestCoworkingPath("es").
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return bestCoworkingMetadata(locale === "es" ? "es" : "en");
}

export default async function BlogPostLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (locale === "es") {
    permanentRedirect(bestCoworkingPath("es"));
  }

  return (
    <>
      <BestCoworkingJsonLd lang="en" />
      {children}
    </>
  );
}
