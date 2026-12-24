import { createFileRoute, Link } from "@tanstack/react-router";
import { breadcrumbSchema, SITE_ORIGIN } from "@/lib/seo";
import { ArrowRight, ArrowUpRight, MapPin, Scissors, Leaf, Sprout } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroPhoto from "@/assets/chantier-couverture-1-1280.webp.asset.json";

const photos = {
  lawn: "https://images.pexels.com/photos/6728925/pexels-photo-6728925.jpeg?auto=compress&dpr=1&h=1200&w=1600",
  hedge: "https://images.pexels.com/photos/24595769/pexels-photo-24595769/free-photo-of-man-cutting-a-hedge-with-a-trimmer-in-the-garden.jpeg?auto=compress&dpr=1&h=1200&w=1600",
  planting: "https://images.pexels.com/photos/7728082/pexels-photo-7728082.jpeg?auto=compress&dpr=1&h=1200&w=1600",
};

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
  const services = [
    { icon: Scissors, title: "Tonte & entretien", text: "L’entretien de votre pelouse et de vos espaces verts, pour un jardin propre tout au long de la saison.", image: photos.lawn, alt: "Entretien d’une pelouse", href: "/prestations" },
    { icon: Leaf, title: "Taille de haies", text: "La taille des haies et arbustes pour conserver des lignes nettes et un extérieur bien entretenu.", image: photos.hedge, alt: "Taille d’une haie au jardin", href: "/prestations" },
    { icon: Sprout, title: "Plantations & massifs", text: "La plantation de végétaux et la mise en valeur de vos massifs selon la configuration de votre jardin.", image: photos.planting, alt: "Plantation de végétaux dans un jardin", href: "/prestations" },
  ];

  const etapes = [
    { number: "01", title: "Un premier échange", text: "Vous me présentez votre jardin et m’expliquez ce que vous souhaitez faire." },
    { number: "02", title: "Une visite ou une évaluation", text: "J’étudie les caractéristiques du terrain et le travail à réaliser." },
    { number: "03", title: "Un devis clair", text: "Vous recevez une proposition adaptée à votre demande, avant toute intervention." },
    { number: "04", title: "L’intervention", text: "Je réalise les travaux convenus avec attention, jusqu’aux finitions." },
  ];

  return (
    <main className="bg-[#F3ECD9] text-primary">
      <section>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 md:grid-cols-[0.92fr_1.08fr] md:items-center md:gap-14 lg:gap-20">
          <div className="max-w-2xl">
            <p className="eyebrow text-moss">À propos · Blondel Jardin</p>
            <h1 className="mt-5 font-display text-[2.8rem] leading-[1.06] sm:text-6xl lg:text-7xl">
              Derrière Blondel Jardin, <em className="text-moss">il y a un artisan.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              Je suis le fondateur de Blondel Jardin. J’accompagne les particuliers et les professionnels dans l’entretien de leurs espaces extérieurs, avec une attention particulière portée au travail bien fait et aux finitions.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Basé à Hérin, j’interviens dans le Valenciennois et j’étudie les demandes dans un rayon de 50 km autour de Valenciennes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild className="h-12 rounded-full px-7">
                <Link to="/contact">Parler de mon jardin <ArrowUpRight className="ml-2" /></Link>
              </Button>
              <Link to="/prestations" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary/20 px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5">
                Voir les prestations <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <img src={heroPhoto.url} alt="Réalisation de jardin par Blondel Jardin" fetchPriority="high" decoding="async" className="aspect-[5/4] w-full rounded-2xl object-cover sm:aspect-[6/5]" />
            <p className="mt-3 text-xs tracking-wide text-muted-foreground">Blondel Jardin · Hérin et le Valenciennois</p>
          </div>
        </div>
      </section>

      <section id="notre-approche" className="mx-auto grid max-w-7xl gap-7 px-5 py-16 sm:px-6 sm:py-24 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
        <div>
          <p className="eyebrow text-moss">Ma façon de travailler</p>
          <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight sm:text-5xl">
            Un travail adapté à votre jardin.
          </h2>
        </div>
        <div className="max-w-2xl space-y-5 text-base leading-8 text-muted-foreground">
          <p>Chaque extérieur est différent. La surface, les végétaux, l’exposition et la fréquence d’entretien influencent le travail à prévoir.</p>
          <p>C’est pourquoi je prends le temps de comprendre votre demande avant de proposer une intervention. Qu’il s’agisse d’un passage ponctuel ou d’un entretien régulier, l’objectif reste le même : un jardin propre et agréable à vivre.</p>
          <p>Vous avez un seul interlocuteur, du premier échange jusqu’à la réalisation des travaux.</p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-moss">Les prestations</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">Prendre soin de vos extérieurs.</h2>
            </div>
            <Link to="/prestations" className="inline-flex w-fit items-center gap-2 pb-1 text-sm font-semibold text-moss hover:underline">
              Toutes les prestations <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-9 grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
            {services.map(({ icon: Icon, title, text, image, alt, href }) => (
              <article key={title} className="group">
                <Link to={href} className="block overflow-hidden rounded-2xl">
                  <img src={image} alt={alt} loading="lazy" decoding="async" className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
                </Link>
                <div className="mt-5 flex items-center gap-3">
                  <Icon className="size-5 shrink-0 text-moss" aria-hidden />
                  <h3 className="font-display text-xl sm:text-2xl">{title}</h3>
                </div>
                <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">{text}</p>
                <Link to={href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-moss">
                  En savoir plus <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-6 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow text-moss">Comment ça se passe ?</p>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">Du premier contact à l’intervention.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">Les étapes sont simples : nous échangeons sur votre besoin, puis je vous propose une intervention adaptée.</p>
        </div>
        <div className="mt-9 grid gap-x-10 sm:grid-cols-2">
          {etapes.map((etape) => (
            <div key={etape.number} className="grid grid-cols-[2.8rem_1fr] gap-4 border-t border-border py-6">
              <span className="font-display text-2xl text-moss">{etape.number}</span>
              <div>
                <h3 className="font-semibold">{etape.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{etape.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-3xl">
            <p className="eyebrow text-moss">Zone d’intervention</p>
            <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">Un jardinier près de chez vous.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">Installé à Hérin, j’interviens dans le Valenciennois et j’étudie les demandes dans un rayon de 50 km autour de Valenciennes.</p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium"><MapPin className="size-5 text-moss" /> Hérin 59195 · Valenciennes et environs</p>
          </div>
          <div className="border-l border-border pl-7 md:min-w-52">
            <p className="font-display text-5xl text-moss">50 km</p>
            <p className="mt-2 text-sm text-muted-foreground">Autour de Valenciennes</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-6 sm:py-24">
        <p className="eyebrow text-moss">Blondel Jardin</p>
        <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">Parlons de votre jardin.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-muted-foreground">Vous avez un projet ou besoin d’un entretien régulier ? Présentez-moi votre demande et je reviendrai vers vous.</p>
        <Button asChild className="mt-8 h-12 rounded-full px-8">
          <Link to="/contact">Demander un devis <ArrowUpRight className="ml-2" /></Link>
        </Button>
      </section>
    </main>
  );
}
