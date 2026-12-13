import { BUSINESS_ID, SITE_ORIGIN, breadcrumbSchema } from "./seo";
import { mergeSeoHead, type ManagedArticle, type SeoPage } from "./editorial-admin";
export function managedArticleHead(slug: string, article?: ManagedArticle, seo?: SeoPage | null) {
  const path = `/conseils/${slug}`,
    url = `${SITE_ORIGIN}${path}`,
    title = article ? `${article.title} | Blondel Jardin` : "Conseil introuvable | Blondel Jardin";
  return mergeSeoHead(
    path,
    {
      meta: [
        { title },
        {
          name: "description",
          content: article?.description ?? "Ce conseil n’est pas disponible.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: article?.description ?? "Ce conseil n’est pas disponible.",
        },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        ...(!article
          ? [{ name: "robots", content: "noindex" }]
          : article.image.share
            ? [
                { property: "og:image", content: new URL(article.image.share, SITE_ORIGIN).href },
                { name: "twitter:image", content: new URL(article.image.share, SITE_ORIGIN).href },
              ]
            : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: article
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify(
                breadcrumbSchema(path, article.title, {
                  path: "/conseils",
                  name: "Conseils jardinage",
                }),
              ),
            },
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Article",
                headline: article.title,
                description: article.description,
                inLanguage: "fr-FR",
                mainEntityOfPage: url,
                author: { "@type": "Organization", "@id": BUSINESS_ID, name: "Blondel Jardin" },
                publisher: { "@id": BUSINESS_ID },
                ...(article.image.share
                  ? { image: new URL(article.image.share, SITE_ORIGIN).href }
                  : {}),
                ...(article.published_at ? { datePublished: article.published_at } : {}),
                ...(article.updated_at ? { dateModified: article.updated_at } : {}),
                citation: article.sources.map((s) => s.url),
              }),
            },
          ]
        : [],
    },
    article ? seo : null,
  );
}
