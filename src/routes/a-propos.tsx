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

const photos = {
  portrait: "/images/portrait-blondel-jardin.jpg",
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
  const etapes = [
    { number: "01", title: "Échangeons", text: "Vous nous expliquez votre besoin, vos envies et les particularités de votre jardin." },
    { number: "02", title: "Étudions le terrain", text: "La prestation est définie en fonction de votre extérieur, de son état et du résultat attendu." },
    { number: "03", title: "Recevez votre devis", text: "Vous disposez d’une proposition claire avant toute intervention." },
    { number: "04", title: "Place à l’entretien", text: "Nous réalisons les travaux convenus avec attention portée aux finitions et à la propreté." },
  ];

  const services = [
    { icon: Scissors, title: "Tonte & entretien", text: "Une pelouse entretenue et des extérieurs nets au fil des saisons.", image: photos.lawn, alt: "Une personne en train de tondre une pelouse avec une tondeuse", href: "/prestations" },
    { icon: Leaf, title: "Taille & débroussaillage", text: "Des haies, arbustes et espaces végétalisés maîtrisés.", image: photos.hedge, alt: "Un jardinier en train de tailler une haie au taille-haie", href: "/prestations" },
    { icon: Sprout, title: "Plantations & massifs", text: "Des végétaux et des massifs pour donner vie à vos espaces.", image: photos.planting, alt: "Un jardinier qui plante des végétaux dans un massif", href: "/prestations" },
  ];

  return (
    <main>
      <section className="bg-[#f8f7f2]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-16 pt-28 sm:gap-14 sm:pb-24 md:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-[2rem] border-[8px] border-white shadow-xl">
            <img src={photos.portrait} alt="Le fondateur de Blondel Jardin lors d’une intervention de tonte" className="aspect-[4/5] w-full object-cover object-center" fetchPriority="high" />
          </div>
          <div className="max-w-2xl">
            <p className="eyebrow text-moss">À propos · Hérin & Valenciennois</p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] text-primary sm:text-6xl md:text-7xl">
              Derrière <em className="text-moss">Blondel Jardin,</em><br />il y a moi.
            </h1>
            <p className="mt-7 text-base leading-8 text-muted-foreground sm:text-lg">
              Je suis le fondateur de Blondel Jardin. J’interviens auprès des particuliers et des professionnels pour l’entretien et l’aménagement de leurs espaces extérieurs, avec le souci du travail bien fait et des finitions soignées.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Basé à Hérin, je me déplace dans le Valenciennois et dans un rayon de 50 km autour de Valenciennes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 text-sm font-medium text-primary">
              <span className="rounded-full border border-border bg-white px-4 py-2">Un interlocuteur unique</span>
              <span className="rounded-full border border-border bg-white px-4 py-2">Travail soigné</span>
              <span className="rounded-full border border-border bg-white px-4 py-2">Proximité</span>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild className="h-12 rounded-full px-7">
                <Link to="/contact">Parler de mon jardin <ArrowUpRight className="ml-2" /></Link>
              </Button>
              <Link to="/prestations" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-primary/20 px-6 text-sm font-semibold text-primary transition-colors hover:bg-primary/5">
                Découvrir les prestations <ArrowRight className="size-4" />
              </Link>
            </div>
            <a href="#notre-approche" className="mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-moss hover:text-primary">
              <ArrowDown className="size-4" /> Découvrir mon approche
            </a>
          </div>
        </div>
      </section>

      <section id="notre-approche" className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div>
          <p className="eyebrow text-moss">Notre approche</p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">
            Chaque jardin mérite <em className="text-moss">une attention particulière.</em>
          </h2>
        </div>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>Un jardin évolue avec le temps, la météo et les saisons. Il n’existe donc pas une seule façon de l’entretenir : les besoins d’une pelouse ne sont pas ceux d’une haie ou d’un massif.</p>
          <p>Chez Blondel Jardin, nous privilégions une intervention pensée selon votre terrain et vos attentes. L’objectif : vous aider à profiter d’un extérieur propre, agréable et entretenu, sans vous imposer une solution standard.</p>
          <p>Qu’il s’agisse d’un entretien ponctuel ou de passages réguliers, chaque demande commence par un échange pour comprendre ce qu’il vous faut.</p>
        </div>
      </section>

      <section className="bg-[#f3f2eb] py-20 sm:py-24">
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
            {services.map(({ icon: Icon, title, text, image, alt, href }) => (
              <article key={title} className="group overflow-hidden rounded-2xl bg-white">
                <div className="overflow-hidden">
                  <img src={image} alt={alt} loading="lazy" className="aspect-[5/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6 sm:p-7">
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
          <p className="mt-6 text-xs text-muted-foreground">Photos d’illustration temporaires, en attendant les photos de vos propres réalisations.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:py-28 md:grid-cols-[1fr_0.85fr]">
        <div>
          <p className="eyebrow text-moss">Comment ça se passe ?</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-primary sm:text-5xl">Un accompagnement simple, du premier échange au jardin terminé.</h2>
          <p className="mt-5 max-w-xl leading-8 text-muted-foreground">Nous prenons le temps de comprendre votre demande pour définir une intervention adaptée et vous permettre d’avancer sereinement.</p>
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
        <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-muted md:min-h-full">
          <img src={photos.planting} alt="Plantation de jeunes végétaux dans la terre d’un jardin" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#10251d]/85 to-transparent p-7 pt-24 text-white">
            <p className="font-display text-3xl">Un jardin à votre image.</p>
            <p className="mt-2 text-sm text-white/80">Une prestation définie selon votre terrain et vos besoins.</p>
          </div>
        </div>
      </section>

      <section className="bg-forest py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-[1fr_auto] md:items-center">
          <div className="max-w-3xl">
            <p className="eyebrow text-white/55">Une entreprise de proximité</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">À vos côtés dans le Valenciennois.</h2>
            <p className="mt-5 max-w-2xl leading-8 text-white/75">Basé à Hérin, Blondel Jardin intervient dans le Valenciennois et étudie les demandes dans un rayon de 50 km autour de Valenciennes.</p>
            <div className="mt-7 inline-flex items-center gap-3 text-sm text-white/85"><MapPin className="size-5 text-[#d5dfc9]" /> Hérin · Valenciennes · Environs</div>
          </div>
          <div className="rounded-2xl border border-white/20 p-7 md:min-w-64">
            <MapPin className="size-7 text-[#d5dfc9]" />
            <p className="mt-4 font-display text-4xl">50 km</p>
            <p className="mt-1 text-sm text-white/65">Rayon d’intervention annoncé</p>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4">Vérifier votre secteur <ArrowUpRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
        <p className="eyebrow text-moss">Votre projet commence ici</p>
        <h2 className="mt-4 font-display text-4xl leading-tight text-primary sm:text-5xl">Et si on prenait soin de votre jardin ?</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted-foreground">Décrivez-nous votre besoin et les caractéristiques de votre extérieur. Nous reviendrons vers vous pour étudier votre demande.</p>
        <Button asChild className="mt-8 h-12 rounded-full px-8">
          <Link to="/contact">Demander un devis gratuit <ArrowUpRight className="ml-2" /></Link>
        </Button>
      </section>
    </main>
  );
}
