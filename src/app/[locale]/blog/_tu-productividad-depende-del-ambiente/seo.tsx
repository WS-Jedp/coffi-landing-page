import type { Metadata } from "next";
import { generateBlogMetadata, generateBlogStructuredData } from "@/lib/blog-seo";
import { getBlogPost, postAlternates } from "@/lib/seo/routes";
import {
  PRODUCTIVITY_ENVIRONMENT_BASE_URL,
  PRODUCTIVITY_ENVIRONMENT_META_TITLE,
  productivityEnvironmentBlogData,
  productivityEnvironmentLocalePrefix,
  productivityEnvironmentUrl,
  PRODUCTIVITY_ENVIRONMENT_COPY,
  PRODUCTIVITY_ENVIRONMENT_IMAGES,
  type ProductivityEnvironmentLang,
} from "./content";

export function productivityEnvironmentMetadata(lang: ProductivityEnvironmentLang): Metadata {
  const blogData = productivityEnvironmentBlogData(lang);
  const base = generateBlogMetadata(blogData, lang);
  const url = productivityEnvironmentUrl(lang);
  const title = PRODUCTIVITY_ENVIRONMENT_META_TITLE[lang];

  return {
    ...base,
    // Approved meta title, used as-is (absolute) instead of the generic "| Coffi Blog - Coworking Medellín" suffix.
    title: { absolute: title },
    // EN and ES live under different slugs, so hreflang must point at each real URL.
    alternates: postAlternates(getBlogPost("your-productivity-depends-on-your-environment"), lang),
    openGraph: {
      ...base.openGraph,
      title,
      url,
      images: [
        {
          url: blogData.image as string,
          width: PRODUCTIVITY_ENVIRONMENT_IMAGES.og.width,
          height: PRODUCTIVITY_ENVIRONMENT_IMAGES.og.height,
          alt: PRODUCTIVITY_ENVIRONMENT_COPY[lang].alt.hero,
        },
      ],
      alternateLocale: lang === "es" ? ["en_US"] : ["es_CO"],
    },
    twitter: {
      ...base.twitter,
      title,
      images: [blogData.image as string],
    },
  };
}

export function ProductivityEnvironmentJsonLd({ lang }: { lang: ProductivityEnvironmentLang }) {
  const blogData = productivityEnvironmentBlogData(lang);
  const url = productivityEnvironmentUrl(lang);
  const article = {
    ...generateBlogStructuredData(blogData, lang),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    isPartOf: {
      "@type": "Blog",
      name: "Coffi Blog",
      url: `${PRODUCTIVITY_ENVIRONMENT_BASE_URL}${productivityEnvironmentLocalePrefix(lang)}/blog`,
    },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${PRODUCTIVITY_ENVIRONMENT_BASE_URL}${productivityEnvironmentLocalePrefix(lang) || "/"}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${PRODUCTIVITY_ENVIRONMENT_BASE_URL}${productivityEnvironmentLocalePrefix(lang)}/blog` },
      { "@type": "ListItem", position: 3, name: blogData.title[lang], item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
