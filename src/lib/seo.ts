import { notFound } from "@tanstack/react-router";
import { getBlogArticle, type BlogLocale } from "@/lib/blog-data";
import { absoluteUrl, customPageHead, localePath, type Locale } from "@/lib/i18n";

export function requireBlogArticle(locale: Locale, slug: string) {
  if (!getBlogArticle(slug, locale as BlogLocale)) throw notFound();
}

export function blogArticleHead(locale: Locale, slug: string) {
  const article = getBlogArticle(slug, locale as BlogLocale);
  const title = article?.title ?? "Blog";
  const description = article?.body[0]?.slice(0, 155) ?? title;

  return customPageHead(locale, {
    basePath: `/blog/${slug}`,
    title: `${title} | MODEL GRUP`,
    description,
    type: "article",
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: title,
      description,
      inLanguage: locale,
      mainEntityOfPage: absoluteUrl(localePath(`/blog/${slug}`, locale)),
      author: { "@type": "Organization", name: "MODEL GRUP" },
      publisher: { "@type": "Organization", name: "MODEL GRUP" },
    },
  });
}
