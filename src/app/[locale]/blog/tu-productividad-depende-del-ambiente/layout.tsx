import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { productivityEnvironmentMetadata, ProductivityEnvironmentJsonLd } from "../_tu-productividad-depende-del-ambiente/seo";
import { productivityEnvironmentPath } from "../_tu-productividad-depende-del-ambiente/content";

// es version of the EN/ES pair. The en version lives at productivityEnvironmentPath("en").
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return productivityEnvironmentMetadata(locale === "en" ? "en" : "es");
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
    permanentRedirect(productivityEnvironmentPath("en"));
  }

  return (
    <>
      <ProductivityEnvironmentJsonLd lang="es" />
      {children}
    </>
  );
}
