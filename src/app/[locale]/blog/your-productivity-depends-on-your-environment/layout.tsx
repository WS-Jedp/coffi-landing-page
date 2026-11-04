import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { productivityEnvironmentMetadata, ProductivityEnvironmentJsonLd } from "../_tu-productividad-depende-del-ambiente/seo";
import { productivityEnvironmentPath } from "../_tu-productividad-depende-del-ambiente/content";

// en version of the EN/ES pair. The es version lives at productivityEnvironmentPath("es").
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return productivityEnvironmentMetadata(locale === "es" ? "es" : "en");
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
    permanentRedirect(productivityEnvironmentPath("es"));
  }

  return (
    <>
      <ProductivityEnvironmentJsonLd lang="en" />
      {children}
    </>
  );
}
