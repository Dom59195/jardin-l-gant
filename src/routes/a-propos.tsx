import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, SITE_ORIGIN } from "@/lib/seo";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Leaf,
  MapPin,
  Scissors,
  Sprout,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/a-propos")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "À propos de Blondel Jardin | Jardinier paysagiste à Hérin" },
      { name: "description", content: "Découvrez l’approche de Blondel Jardin pour l’entretien et l’aménagement de vos extérieurs à Hérin, Valenciennes et dans les environs." },
      { property: "og:title", content: "À propos de Blondel Jardin" },
      { property: "og:description", content: "Un jardin entretenu avec soin, au rythme de vos besoins et des saisons." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/a-propos` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbSchema("/a-propos", "À propos")) }],
  }),
  component: APropos,
});

function APropos() {
  const etapes = [
    { number: "01", title: "Échangeons", text: "Vous m’expliquez votre besoin, vos envies et les particularités de votre jardin." },
    { number: "02", title: "Étudions le terrain", text: "Je définis la prestation en fonction de votre extérieur, de son état et du résultat attendu." },
    { number: "03", title: "Recevez votre devis", text: "Je vous adresse une proposition claire avant toute intervention." },
    { number: "04", title: "Place à l’entretien", text: "Je réalise les travaux convenus en portant attention aux finitions et à la propreté du chantier." },
  ];

  const services = [
    { icon: Scissors, title: "Tonte & entretien", text: "Je prends soin de votre pelouse et veille à laisser des extérieurs nets au fil des saisons.", href: "/prestations" },
    { icon: Leaf, title: "Taille & débroussaillage", text: "Je taille vos haies et arbustes et entretiens vos espaces végétalisés.", href: "/prestations" },
    { icon: Sprout, title: "Plantations & massifs", text: "Je vous accompagne dans la plantation de végétaux et la mise en valeur de vos massifs.", href: "/prestations" },
  ];

  return (
    <main>
      <section className="bg-[#f8f7f2]">
        <div className="mx-auto max-w-5xl px-6 pb-20 pt-28 text-center sm:pb-24">
          <p className="eyebrow text-moss">À propos · Hérin & Valenciennois</p>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-5xl leading-[1.05] text-primary sm:text-6xl md:text-7xl">
            Derrière <em className="text-moss">Blondel Jardin,</em><br />il y a un artisan.
          </h1>
          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
            Je suis le fondateur de Blondel Jardin. J’accompagne les particuliers et les professionnels dans l’entretien de leurs espaces extérieurs, avec une attention particulière portée au travail bien fait et aux finitions.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-muted-foreground">
            Basé à Hérin, j’interviens dans le Valenciennois et j’étudie les demandes dans un rayon de 50 km autour de Valenciennes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-medium text-primary">
            <span className="rounded-full border border-border bg-white px-4 py-2">Un interlocuteur unique</span>
            <span className="rounded-full border border-border bg-white px-4 py-2">Travail soigné</span>
            <span className="rounded-full border border-border bg-white px-4 py-2">Proximité</span>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-12 rounded-full px-7">
              <Link to="/contact">Parler de mon jardin <ArrowUpRight className="ml-2" /></Link>
            </Button>
            <Link to="/prestations" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/20 px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5">
              Découvrir les prestations <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="notre-approche" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="eyebrow text-moss">Ma façon de travailler</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Chaque jardin mérite <em className="text-moss">une attention particulière.</em>
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>Un jardin évolue avec le temps, la météo et les saisons. Il n’existe donc pas une seule façon de l’entretenir : les besoins d’une pelouse ne sont pas ceux d’une haie ou d’un massif.</p>
          <p>Je définis chaque intervention selon votre terrain et vos attentes. Mon objectif : vous aider à profiter d’un extérieur propre, agréable et entretenu, sans vous proposer une solution standard.</p>
          <p>Qu’il s’agisse d’un entretien ponctuel ou de passages réguliers, je commence par échanger avec vous afin de bien comprendre votre besoin.</p>
        </div>
      </section>

      <section className="bg-[#f8f7f2] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-moss">Nos savoir-faire</p>
              <h2 className="mt-4 font-display text-4xl text-primary sm:text-5xl">Prendre soin de vos extérieurs</h2>
            </div>
            <Link to="/prestations" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-moss hover:underline">
              Toutes les prestations <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map(({ icon: Icon, title, text, href }) => (
              <article key={title} className="rounded-2xl border border-border/80 bg-white p-6 sm:p-7">
                  <Icon className="size-6 text-moss" aria-hidden />
                  <h3 className="mt-4 font-display text-2xl text-primary">{title}</h3>
                  <p className="mt-3 min-h-[3.5rem] text-sm leading-7 text-muted-foreground">{text}</p>
                  <Link to={href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-moss">
                    En savoir plus <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 md:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="eyebrow text-moss">Comment ça se passe ?</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-primary sm:text-5xl">Un accompagnement simple, du premier échange à la fin de l’intervention.</h2>
          <p className="mt-5 max-w-xl leading-8 text-muted-foreground">Je prends le temps de comprendre votre demande pour définir une intervention adaptée et vous permettre d’avancer sereinement.</p>
          <div className="mt-9 space-y-0">
            {etapes.map((etape) => (
              <div key={etape.number} className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-border py-5">
                <span className="font-display text-2xl text-moss">{etape.number}</span>
                <div>
                  <h3 className="font-semibold text-primary">{etape.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted-foreground">{etape.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f7f2] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-3xl">
            <p className="eyebrow text-moss">Une entreprise de proximité</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">À vos côtés dans le Valenciennois.</h2>
            <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">Basé à Hérin, j’interviens dans le Valenciennois et j’étudie les demandes dans un rayon de 50 km autour de Valenciennes.</p>
            <div className="mt-6 inline-flex items-center gap-3 text-sm font-medium text-primary"><MapPin className="size-5 text-moss" /> Hérin · Valenciennes · Environs</div>
          </div>
          <div className="rounded-2xl border border-border bg-white p-7 md:min-w-64">
            <MapPin className="size-7 text-moss" />
            <p className="mt-4 font-display text-4xl text-primary">50 km</p>
            <p className="mt-1 text-sm text-muted-foreground">Rayon d’intervention annoncé</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-moss underline underline-offset-4">Vérifier votre secteur <ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
        <p className="eyebrow text-moss">Votre projet commence ici</p>
        <h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">Et si on prenait soin de votre jardin ?</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted-foreground">Décrivez-moi votre besoin et les caractéristiques de votre extérieur. Je reviendrai vers vous pour étudier votre demande.</p>
        <Button asChild className="mt-8 h-12 rounded-full px-8">
          <Link to="/contact">Demander un devis gratuit <ArrowUpRight className="ml-2" /></Link>
        </Button>
      </section>
    </main>
  );
}
