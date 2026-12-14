import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, SITE_ORIGIN } from "@/lib/seo";

export const Route = createFileRoute("/mentions-legales")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Mentions légales | Blondel Jardin" },
      { name: "description", content: "Informations légales relatives au site Blondel Jardin." },
      { property: "og:title", content: "Mentions légales | Blondel Jardin" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/mentions-legales` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbSchema("/mentions-legales", "Mentions légales")) }],
  }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <article className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <nav aria-label="Fil d’Ariane" className="mb-8 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <Link to="/">Accueil</Link><span aria-hidden>/</span><span aria-current="page">Mentions légales</span>
      </nav>
      <p className="eyebrow text-moss">Informations du site</p>
      <h1 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Mentions légales</h1>
      <section className="mt-10">
        <h2 className="font-display text-2xl text-primary">Éditeur du site</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Nom commercial : Blondel Jardin<br />
          SIREN : 987 914 991<br />
          Adresse indiquée pour l’entreprise : 38 rue Auguste Caron, 59195 Hérin, France.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-primary">Contact</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Pour toute question relative au site ou à ses contenus, vous pouvez utiliser la page
          contact.
        </p>
        <Link to="/contact" className="mt-3 inline-flex text-sm font-semibold text-moss underline-offset-4 hover:underline">Contacter Blondel Jardin</Link>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-primary">Hébergement</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Les coordonnées de l’hébergeur doivent être ajoutées dès confirmation du prestataire
          d’hébergement et de son adresse officielle.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-primary">Données personnelles et cookies</h2>
        <p className="mt-3 text-sm leading-7 text-muted-foreground">
          Les informations transmises via les formulaires sont utilisées pour traiter les demandes
          adressées à Blondel Jardin. Le site présente également un dispositif de gestion des
          préférences de cookies. Pour toute demande concernant vos données, utilisez la page
          contact.
        </p>
      </section>
    </article>
  );
}
