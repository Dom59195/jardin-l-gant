import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, SITE_ORIGIN } from "@/lib/seo";
import { ArrowUpRight, Check, Leaf, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/a-propos")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "À propos de Blondel Jardin | Jardinier paysagiste à Hérin" },
      { name: "description", content: "Découvrez Blondel Jardin, votre entreprise d’entretien et d’aménagement de jardins à Hérin et dans le Valenciennois." },
      { property: "og:title", content: "À propos de Blondel Jardin" },
      { property: "og:description", content: "Une approche soignée et adaptée pour l’entretien de vos espaces extérieurs à Hérin et dans le Valenciennois." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/a-propos` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbSchema("/a-propos", "À propos")) }],
  }),
  component: APropos,
});

function APropos() {
  return (
    <article className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <nav aria-label="Fil d’Ariane" className="mb-8 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <Link to="/">Accueil</Link><span aria-hidden>/</span><span aria-current="page">À propos</span>
      </nav>
      <header className="max-w-4xl">
        <p className="eyebrow text-moss">Blondel Jardin · Hérin et Valenciennois</p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl md:text-6xl">
          Un jardin soigné, <em className="text-moss">pensé pour vous</em>
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          Blondel Jardin accompagne les particuliers et les professionnels dans l’entretien et
          l’aménagement de leurs espaces extérieurs à Hérin et dans le Valenciennois. Chaque jardin
          a ses particularités : les interventions sont définies selon vos besoins, votre terrain
          et le rythme des saisons.
        </p>
      </header>

      <section className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          { icon: Leaf, title: "Un entretien adapté", text: "Tonte, débroussaillage, taille de haies et entretien des espaces verts : des interventions choisies selon l’état du jardin et vos attentes." },
          { icon: Check, title: "Un travail soigné", text: "Une attention portée aux finitions, au respect des végétaux et à la propreté du chantier après intervention." },
          { icon: MapPin, title: "Un secteur de proximité", text: "Basée à Hérin, l’entreprise intervient dans le Valenciennois et étudie les demandes dans un rayon annoncé de 50 km autour de Valenciennes." },
        ].map(({ icon: Icon, title, text }) => (
          <section key={title} className="rounded-3xl border border-border bg-card p-6">
            <Icon className="size-6 text-moss" aria-hidden />
            <h2 className="mt-5 font-display text-2xl text-primary">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
          </section>
        ))}
      </section>

      <section className="mt-14 grid gap-8 border-t border-border pt-10 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="font-display text-3xl text-primary">Parlons de votre projet</h2>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">
            Vous souhaitez entretenir votre jardin ou améliorer vos espaces extérieurs ?
            Présentez-nous votre besoin : chaque demande est étudiée pour vous proposer une
            intervention cohérente avec votre terrain.
          </p>
        </div>
        <Button asChild className="w-fit rounded-full px-6 py-3">
          <Link to="/contact">Demander un devis gratuit <ArrowUpRight /></Link>
        </Button>
      </section>
    </article>
  );
}
