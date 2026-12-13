import { projectImageProps } from "@/lib/project-images";
import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import {
  useQueryClient,
  useQueryErrorResetBoundary,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { z } from "zod";
import { useEffect, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import { mediaAlt } from "@/lib/editorial-admin";
import { projetsQuery } from "@/lib/projets-query";

import { LightboxProjets } from "@/components/lightbox-projets";
import { Button } from "@/components/ui/button";
import { breadcrumbSchema } from "@/lib/seo";
import { filtrerParPrestation, prestationsProjet } from "@/lib/prestations-projets";

export const Route = createFileRoute("/projets")({
  staticData: { sitemap: true },
  validateSearch: z.object({ categorie: z.string().optional().catch(undefined) }),
  loader: async ({ context }) => {
    const [, seo] = await Promise.all([
      context.queryClient.ensureQueryData(projetsQuery),
      context.queryClient.ensureQueryData(seoQuery("/projets")),
    ]);
    return { seo };
  },
  pendingMs: 120,
  pendingMinMs: 100,
  pendingComponent: ChargementProjets,
  errorComponent: ErreurProjets,
  notFoundComponent: () => (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <TitreProjets />
      <p className="mt-8 text-muted-foreground">Aucun projet trouvé.</p>
    </section>
  ),

  head: ({ loaderData }) =>
    mergeSeoHead(
      "/projets",
      {
        meta: [
          { title: "Réalisations de jardins à Valenciennes | Blondel Jardin" },
          {
            name: "description",
            content:
              "Découvrez les prestations de Blondel Jardin à Hérin et dans le Valenciennois : taille de haies, tonte et entretien de massifs.",
          },
          {
            property: "og:title",
            content: "Réalisations de jardins à Valenciennes | Blondel Jardin",
          },
          { property: "og:url", content: "https://blondeljardin.com/projets" },
          {
            property: "og:description",
            content:
              "Taille de haies, tonte et entretien de massifs à Hérin et dans le Valenciennois : découvrez les projets de Blondel Jardin.",
          },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
        links: [{ rel: "canonical", href: "https://blondeljardin.com/projets" }],
        scripts: [
          {
            type: "application/ld+json",
            children: JSON.stringify(breadcrumbSchema("/projets", "Réalisations")),
          },
        ],
      },
      loaderData?.seo,
    ),
  component: Projets,
});

function Projets() {
  const { categorie } = Route.useSearch();
  const { data: listeProjets } = useSuspenseQuery(projetsQuery);
  const [ouvert, setOuvert] = useState<number | null>(null);
  const declencheur = useRef<HTMLButtonElement | null>(null);

  const projetsAffiches = filtrerParPrestation(listeProjets, categorie);

  useEffect(() => {
    setOuvert(null);
  }, [categorie]);

  // Le focus revient sur la carte d'où la fenêtre a été ouverte
  useEffect(() => {
    if (ouvert === null) declencheur.current?.focus({ preventScroll: true });
  }, [ouvert]);

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <TitreProjets />

      <nav aria-label="Catégories de projets" className="mt-8 flex flex-wrap gap-3">
        <Button asChild variant={!categorie ? "default" : "outline"} className="rounded-full">
          <Link to="/projets" search={{}} aria-current={!categorie ? "page" : undefined}>
            Toutes les réalisations
          </Link>
        </Button>
        {prestationsProjet.map((service) => (
          <Button
            key={service.id}
            asChild
            variant={categorie === service.id ? "default" : "outline"}
            className="h-auto min-h-10 whitespace-normal rounded-full"
          >
            <Link
              to="/projets"
              search={{ categorie: service.id }}
              aria-current={categorie === service.id ? "page" : undefined}
            >
              {service.label}
            </Link>
          </Button>
        ))}
      </nav>
      <Link
        to="/prestations"
        className="mt-5 inline-flex text-sm font-semibold text-moss underline-offset-4 hover:underline"
      >
        Découvrir nos prestations →
      </Link>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {projetsAffiches.map((p, i) => (
          <article key={p.id}>
            <button
              type="button"
              onClick={(e) => {
                declencheur.current = e.currentTarget;
                setOuvert(i);
              }}
              aria-label={`Agrandir la photo : ${p.titre}`}
              className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <div className="relative overflow-hidden rounded-md">
                <img
                  {...projectImageProps(p.img, p.media_details)}
                  alt={mediaAlt(p, p.img)}
                  loading={i < 2 ? "eager" : "lazy"}
                  fetchPriority={i < 2 ? "high" : "auto"}
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-2 rounded-full bg-primary/80 px-3 py-1.5 text-xs font-medium text-primary-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" /> Agrandir
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h2 className="font-display text-3xl text-primary">{p.titre}</h2>
                <span className="eyebrow text-moss">{p.lieu}</span>
              </div>
            </button>
          </article>
        ))}
      </div>

      {projetsAffiches.length === 0 && (
        <p className="mt-8 text-muted-foreground">
          Aucun projet dans cette catégorie pour le moment.
        </p>
      )}

      {ouvert !== null && projetsAffiches[ouvert] && (
        <LightboxProjets
          key={ouvert}
          projet={projetsAffiches[ouvert]}
          onClose={() => setOuvert(null)}
        />
      )}
    </section>
  );
}

function TitreProjets() {
  return (
    <>
      <nav
        aria-label="Fil d’Ariane"
        className="mb-6 flex flex-wrap gap-2 text-xs text-muted-foreground"
      >
        <Link to="/">Accueil</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">Réalisations</span>
      </nav>
      <p className="eyebrow text-moss">Portfolio</p>
      <h1 className="mt-3 font-display text-4xl text-primary sm:text-5xl md:text-6xl">
        Nos <em className="text-moss">réalisations</em>
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Taille de haies et d’arbustes, tonte de pelouse, plantation et entretien de massifs : les
        prestations de Blondel Jardin à Hérin et dans le Valenciennois.
      </p>
    </>
  );
}

function ChargementProjets() {
  return (
    <section
      aria-busy="true"
      aria-label="Chargement des projets"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <TitreProjets />
      <div
        aria-hidden="true"
        className="mt-8 h-10 w-44 rounded-full bg-muted motion-safe:animate-pulse"
      />
      <div aria-hidden="true" className="mt-12 grid gap-10 md:grid-cols-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="motion-safe:animate-pulse">
            <div className="aspect-[4/3] rounded-md bg-muted" />
            <div className="mt-5 h-8 w-2/3 rounded-md bg-muted" />
          </div>
        ))}
      </div>
    </section>
  );
}

function ErreurProjets() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { reset } = useQueryErrorResetBoundary();
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <TitreProjets />
      <p role="alert" className="mt-8 text-muted-foreground">
        Les projets ne peuvent pas être chargés pour le moment.
      </p>
      <Button
        className="mt-4 rounded-full"
        onClick={() => {
          reset();
          void queryClient
            .resetQueries({ queryKey: projetsQuery.queryKey })
            .then(() => router.invalidate());
        }}
      >
        Réessayer
      </Button>
    </section>
  );
}
