import { BUSINESS_ID, SITE_ORIGIN, breadcrumbSchema } from "./seo";
import {
  services,
  articles,
  localPages,
  type ServiceSlug,
  type ArticleSlug,
  type LocalSlug,
  type EditorialPath,
  type EditorialImage,
} from "./editorial-content";

function pageHead(
  path: EditorialPath,
  title: string,
  description: string,
  image?: EditorialImage,
  parent?: { path: string; name: string },
  article = false,
) {
  const url = `${SITE_ORIGIN}${path}`;
  return {
    meta: [
      { title: `${title} | Blondel Jardin` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Blondel Jardin` },
      { property: "og:description", content: description },
      { property: "og:type", content: article ? "article" : "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "fr_FR" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: new URL(image.share, SITE_ORIGIN).href },
            { name: "twitter:image", content: new URL(image.share, SITE_ORIGIN).href },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: image.alt },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbSchema(path, title, parent)),
      },
    ],
  };
}

export function serviceHead(slug: ServiceSlug) {
  const service = services[slug];
  const path = `/prestations/${slug}` as const;
  const head = pageHead(path, service.title, service.description, service.image, {
    path: "/prestations",
    name: "Prestations",
  });
  head.scripts.push({
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE_ORIGIN}${path}#service`,
      name: service.label,
      serviceType: service.label,
      description: service.description,
      url: `${SITE_ORIGIN}${path}`,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "Place", name: "Secteur valenciennois" },
    }),
  });
  return head;
}

export function localHead(slug: LocalSlug) {
  const local = localPages[slug];
  const head = pageHead(`/jardinier-${slug}`, local.title, local.description, local.image);
  if (slug === "valenciennes") {
    head.scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${SITE_ORIGIN}/jardinier-valenciennes#service`,
        name: "Entretien de jardin à Valenciennes",
        serviceType: local.priorities.map((service) => services[service].label),
        description: local.description,
        url: `${SITE_ORIGIN}/jardinier-valenciennes`,
        provider: { "@id": BUSINESS_ID },
        areaServed: { "@type": "City", name: "Valenciennes" },
      }),
    });
  }
  return head;
}

export function articleHead(slug: ArticleSlug) {
  const article = articles[slug];
  const path = `/conseils/${slug}` as const;
  const head = pageHead(
    path,
    article.title,
    article.description,
    article.image,
    { path: "/conseils", name: "Conseils jardinage" },
    true,
  );
  head.scripts.push({
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${SITE_ORIGIN}${path}#article`,
      headline: article.title,
      description: article.description,
      inLanguage: "fr-FR",
      mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_ORIGIN}${path}` },
      author: { "@type": "Organization", "@id": BUSINESS_ID, name: "Blondel Jardin" },
      publisher: { "@id": BUSINESS_ID },
      image: new URL(article.image.share, SITE_ORIGIN).href,
      citation: article.sources.map((source) => source.url),
    }),
  });
  return head;
}

export function hubHead(kind: "prestations" | "conseils") {
  return kind === "prestations"
    ? pageHead(
        "/prestations",
        "Prestations de jardinage dans le Valenciennois",
        "Tonte, taille de haies, débroussaillage, entretien et plantation : découvrez les prestations de Blondel Jardin et demandez un devis gratuit.",
      )
    : pageHead(
        "/conseils",
        "Conseils jardinage pour le Nord",
        "Quand tailler une haie de laurier, scarifier la pelouse ou reprendre la tonte ? Les conseils pratiques de Blondel Jardin pour le climat du Nord.",
      );
}
