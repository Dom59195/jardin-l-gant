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

      <section id="notre-approche" className="px-5 py-12 sm:px-6 sm:py-24 md:py-28">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#EAE2CC] px-6 py-7 md:rounded-[2rem] md:border md:border-primary/10 md:px-12 md:py-14 lg:px-16">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-start md:gap-16">
            <div>
              <p className="eyebrow text-moss">Ma façon de travailler</p>
              <h2 className="mt-4 max-w-lg font-display text-3xl leading-tight sm:text-5xl">Un travail adapté à votre jardin.</h2>
            </div>
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>Chaque extérieur est différent. La surface, les végétaux, l’exposition et la fréquence d’entretien influencent le travail à prévoir.</p>
              <p>C’est pourquoi je prends le temps de comprendre votre demande avant de proposer une intervention. Qu’il s’agisse d’un passage ponctuel ou d’un entretien régulier, l’objectif reste le même : un jardin propre et agréable à vivre.</p>
              <p className="font-medium text-primary">Vous avez un seul interlocuteur, du premier échange jusqu’à la réalisation des travaux.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-14 sm:px-6 sm:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow text-moss">Les prestations</p>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl">Prendre soin de vos extérieurs.</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">Des interventions pensées pour garder un jardin soigné, agréable et adapté à votre quotidien.</p>
            </div>
            <Link to="/prestations" className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5">
              Toutes les prestations <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {services.map(({ icon: Icon, title, text, image, alt, href }, index) => (
              <article key={title} className="group overflow-hidden rounded-2xl border border-primary/10 bg-[#EAE2CC] p-3 shadow-sm transition-transform duration-300 md:rounded-[1.5rem] md:bg-[#F8F3E7] md:hover:-translate-y-1">
                <Link to={href} className="block overflow-hidden rounded-[1.15rem]">
                  <img src={image} alt={alt} loading="lazy" decoding="async" className="aspect-[5/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                </Link>
                <div className="px-2 pb-3 pt-4 md:px-3 md:pb-4 md:pt-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#EAE2CC] text-moss"><Icon className="size-5" aria-hidden /></span>
                    <div>
                      <p className="text-[10px] font-semibold tracking-[0.18em] text-moss">0{index + 1} · SERVICE</p>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl">{title}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
                  <Link to={href} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-moss">
                    En savoir plus <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 sm:py-28">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-forest px-6 py-7 text-primary-foreground md:rounded-[2rem] md:px-12 md:py-14 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow text-primary-foreground/65">Comment ça se passe ?</p>
              <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">Du premier contact à l’intervention.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-primary-foreground/75 md:mt-5 md:text-base md:leading-8">Un accompagnement simple et clair, avec une proposition adaptée à votre jardin avant de commencer.</p>
              <Button asChild className="mt-6 h-11 rounded-full bg-[#F3ECD9] px-6 text-forest hover:bg-white md:mt-8 md:h-12 md:px-7">
                <Link to="/contact">Échanger sur mon projet <ArrowUpRight className="ml-2" /></Link>
              </Button>
            </div>
            <div className="mt-2 grid gap-2 sm:mt-0 sm:grid-cols-2 sm:gap-3">
              {etapes.map((etape) => (
                <div key={etape.number} className="rounded-xl border border-primary-foreground/15 bg-primary-foreground/[0.07] p-4 sm:rounded-2xl sm:p-6">
                  <span className="font-display text-2xl text-[#C6D0B8] sm:text-3xl">{etape.number}</span>
                  <h3 className="mt-5 font-display text-xl">{etape.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-primary-foreground/75 sm:mt-3 sm:text-sm sm:leading-7">{etape.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-14 sm:px-6 sm:py-24">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl bg-[#EAE2CC] md:rounded-[2rem] md:border md:border-primary/10 md:grid-cols-[1.15fr_0.85fr]">
          <div className="px-6 py-7 sm:px-8 sm:py-10 md:px-12 md:py-14 lg:px-16">
            <p className="eyebrow text-moss">Zone d’intervention</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight sm:text-5xl">Un jardinier près de chez vous.</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-muted-foreground">Installé à Hérin, j’interviens dans le Valenciennois et j’étudie les demandes dans un rayon de 50 km autour de Valenciennes.</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold"><MapPin className="size-5 text-moss" /> Hérin 59195 · Valenciennes et environs</p>
          </div>
          <div className="flex flex-row items-center justify-between gap-4 bg-forest px-6 py-6 text-primary-foreground sm:px-8 md:mt-0 md:flex-col md:items-stretch md:justify-between md:p-12">
            <p className="eyebrow text-primary-foreground/65">Un secteur de proximité</p>
            <div className="my-0 md:my-8">
              <p className="font-display text-4xl text-primary-foreground sm:text-5xl md:text-7xl">50<span className="text-[#C6D0B8]"> km</span></p>
              <p className="mt-2 max-w-xs text-xs leading-6 text-primary-foreground/75 md:mt-3 md:text-sm">Autour de Valenciennes, selon la nature et les conditions de votre demande.</p>
            </div>
            <Link to="/contact" className="hidden w-fit items-center gap-2 border-b border-primary-foreground/40 pb-2 text-sm font-semibold md:inline-flex">
              Vérifier ma zone <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-10 sm:px-6 sm:pb-32 sm:pt-16">
        <div className="mx-auto max-w-7xl rounded-2xl bg-forest px-6 py-9 text-center text-primary-foreground md:rounded-[2rem] md:border md:border-primary/10 md:bg-[#F8F3E7] md:px-12 md:py-16 md:text-primary">
          <p className="eyebrow text-primary-foreground/65 md:text-moss">Blondel Jardin · Parlons-en</p>
          <h2 className="mt-4 font-display text-3xl leading-tight sm:text-5xl">Votre jardin mérite un peu d’attention.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-primary-foreground/75 md:mt-5 md:text-base md:leading-8 md:text-muted-foreground">Une tonte, une haie à reprendre ou un projet d’aménagement ? Présentez-moi votre besoin et échangeons sur la meilleure façon d’y répondre.</p>
          <Button asChild className="mt-6 h-11 rounded-full bg-[#F3ECD9] px-7 text-forest hover:bg-white md:mt-8 md:h-12 md:bg-primary md:px-8 md:text-primary-foreground md:hover:bg-primary/90">
            <Link to="/contact">Demander un devis <ArrowUpRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
