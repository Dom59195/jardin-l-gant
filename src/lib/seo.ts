/** Public, confirmed company information only; no reviews or inferred claims. */
export const SITE_ORIGIN = "https://blondeljardin.com";
export const BUSINESS_ID = `${SITE_ORIGIN}/#business`;

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: "Blondel Jardin",
  url: `${SITE_ORIGIN}/`,
  description: "Entretien et aménagement de jardins à Hérin et dans le Valenciennois.",
  telephone: "+33783551969",
  identifier: { "@type": "PropertyValue", propertyID: "SIREN", value: "987914991" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "38 rue Auguste Caron",
    postalCode: "59195",
    addressLocality: "Hérin",
    addressCountry: "FR",
  },
  areaServed: [
    { "@type": "City", name: "Hérin" },
    { "@type": "Place", name: "Secteur valenciennois" },
  ],
  openingHoursSpecification: [
    { opens: "08:30", closes: "12:00" },
    { opens: "13:00", closes: "16:30" },
  ].map((hours) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    ...hours,
  })),
  sameAs: ["https://www.instagram.com/blondel_jardin/", "https://www.tiktok.com/@blondel.jardin"],
};

export const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      id: "entretien",
      name: "Entretien de jardin",
      serviceType: "Tonte de pelouse, débroussaillage et entretien de jardin",
    },
    {
      id: "taille",
      name: "Taille de haies et arbustes",
      serviceType: "Taille de haies et arbustes",
    },
    { id: "amenagement", name: "Aménagement de jardin", serviceType: "Aménagement et plantation" },
  ].map(({ id, ...service }) => ({
    "@type": "Service",
    "@id": `${SITE_ORIGIN}/#service-${id}`,
    ...service,
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Place", name: "Secteur valenciennois" },
    url: `${SITE_ORIGIN}/`,
  })),
};

export function breadcrumbSchema(
  path: string,
  name: string,
  parent?: { path: string; name: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_ORIGIN}/` },
      ...(parent
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: parent.name,
              item: `${SITE_ORIGIN}${parent.path}`,
            },
          ]
        : []),
      { "@type": "ListItem", position: parent ? 3 : 2, name, item: `${SITE_ORIGIN}${path}` },
    ],
  };
}
