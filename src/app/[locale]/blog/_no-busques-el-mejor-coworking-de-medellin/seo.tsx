import type { Metadata } from "next";
import { generateBlogMetadata, generateBlogStructuredData } from "@/lib/blog-seo";
import { getBlogPost, postAlternates } from "@/lib/seo/routes";
import {
  BEST_COWORKING_BASE_URL,
  BEST_COWORKING_META_TITLE,
  bestCoworkingBlogData,
  bestCoworkingLocalePrefix,
  bestCoworkingUrl,
  BEST_COWORKING_COPY,
  BEST_COWORKING_IMAGES,
  type BestCoworkingLang,
} from "./content";

export function bestCoworkingMetadata(lang: BestCoworkingLang): Metadata {
  const blogData = bestCoworkingBlogData(lang);
  const base = generateBlogMetadata(blogData, lang);
  const url = bestCoworkingUrl(lang);
  const title = BEST_COWORKING_META_TITLE[lang];
  const og = BEST_COWORKING_IMAGES.og;

  return {
    ...base,
    // Approved meta title, used as-is (absolute) instead of the generic "| Coffi Blog - Coworking Medellín" suffix.
    title: { absolute: title },
    // EN and ES live under different slugs, so hreflang must point at each real URL.
    alternates: postAlternates(getBlogPost("dont-look-for-the-best-coworking-in-medellin"), lang),
    openGraph: {
      ...base.openGraph,
      title,
      url,
      // No cover yet: keep the base (DEFAULT_BLOG_IMAGE) images until the og file exists.
      ...(og && blogData.image
        ? {
            images: [
              {
                url: blogData.image,
                width: og.width,
                height: og.height,
                alt: BEST_COWORKING_COPY[lang].alt.hero ?? title,
              },
            ],
          }
        : {}),
      alternateLocale: lang === "es" ? ["en_US"] : ["es_CO"],
    },
    twitter: {
      ...base.twitter,
      title,
      ...(og && blogData.image ? { images: [blogData.image] } : {}),
    },
  };
}

export function BestCoworkingJsonLd({ lang }: { lang: BestCoworkingLang }) {
  const blogData = bestCoworkingBlogData(lang);
  const url = bestCoworkingUrl(lang);
  const article = {
    ...generateBlogStructuredData(blogData, lang),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    isPartOf: {
      "@type": "Blog",
      name: "Coffi Blog",
      url: `${BEST_COWORKING_BASE_URL}${bestCoworkingLocalePrefix(lang)}/blog`,
    },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${BEST_COWORKING_BASE_URL}${bestCoworkingLocalePrefix(lang) || "/"}` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${BEST_COWORKING_BASE_URL}${bestCoworkingLocalePrefix(lang)}/blog` },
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
