import { projectImageProps } from "@/lib/project-images";
import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { useSuspenseQuery, type QueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { ArrowUpRight, Check, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { LightboxProjets, type ProjetLightbox } from "@/components/lightbox-projets";
import { conseilQuery, conseilsQuery } from "@/lib/editorial-query";
import { mediaAlt, type ManagedArticle } from "@/lib/editorial-admin";
import { projetsQuery } from "@/lib/projets-query";
import { SITE_ORIGIN } from "@/lib/seo";
import {
  services,
  articles,
  localPages,
  matchesService,
  matchesCommune,
  type EditorialImage,
  type ServiceSlug,
  type LocalSlug,
  type ArticleSlug,
  type Section,
  type Question,
} from "@/lib/editorial-content";

export function editorialLoader({ context }: { context: { queryClient: QueryClient } }) {
  return context.queryClient.ensureQueryData(projetsQuery);
}

function Photo({ image }: { image: ManagedArticle["image"] }) {
  return (
    <figure className="mt-8">
      <img
        src={new URL(image.large, SITE_ORIGIN).href}
        srcSet={`${image.small} 640w, ${image.large} ${image.largeWidth}w`}
        sizes="(min-width: 1152px) 1104px, calc(100vw - 48px)"
        width={image.width}
        height={image.height}
        alt={image.alt}
        fetchPriority="high"
        decoding="async"
        className="h-72 w-full rounded-3xl object-cover sm:h-96 lg:h-[440px]"
      />
      <figcaption className="mt-3 text-xs leading-5 text-muted-foreground">
        {image.caption}
        {image.credit && (
          <>
            {" · "}
            <a
              href={image.credit.url}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {image.credit.label}
            </a>
            {" · "}
            <a
              href={image.credit.licenseUrl}
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-2"
            >
              {image.credit.licenseLabel}
            </a>
          </>
        )}
      </figcaption>
    </figure>
  );
}

function PageHeader({
  title,
  intro,
  image,
  parent,
}: {
  title: string;
  intro: string;
  image: ManagedArticle["image"];
  parent: "prestations" | "conseils" | "local";
}) {
  return (
    <header>
      <nav
        aria-label="Fil d’Ariane"
        className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
      >
        <Link to="/">Accueil</Link>
        <span aria-hidden>/</span>
        {parent !== "local" && (
          <>
            <Link to={parent === "prestations" ? "/prestations" : "/conseils"}>
              {parent === "prestations" ? "Prestations" : "Conseils jardinage"}
            </Link>
            <span aria-hidden>/</span>
          </>
        )}
        <span aria-current="page">{title}</span>
      </nav>
      <h1 className="mt-7 max-w-4xl font-display text-3xl leading-tight text-primary sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        {intro}
      </p>
      <div className="mt-6">
        <Button asChild className="h-auto rounded-full px-6 py-3">
          <Link to="/contact">
            Demander un devis gratuit
            <ArrowUpRight />
          </Link>
        </Button>
      </div>
      <Photo image={image} />
    </header>
  );
}

function TextSections({ sections }: { sections: ManagedArticle["sections"] }) {
  return (
    <div className="mt-12 grid gap-10 md:grid-cols-2">
      {sections.map((section) => (
        <section key={section.title}>
          <h2 className="font-display text-2xl text-primary sm:text-3xl">{section.title}</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {section.text}
          </p>
          {section.subsections?.map((sub) => (
            <section key={sub.title} className="mt-6">
              <h3 className="font-display text-xl text-primary">{sub.title}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{sub.text}</p>
            </section>
          ))}
        </section>
      ))}
    </div>
  );
}

function ServiceLinks({ slugs }: { slugs: ServiceSlug[] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-7 gap-y-4">
      {slugs.map((slug) => (
        <Link
          key={slug}
          to={`/prestations/${slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
        >
          {services[slug].label}
          <ArrowUpRight className="size-4 shrink-0" />
        </Link>
      ))}
    </div>
  );
}

function Questions({ questions }: { questions: Question[] }) {
  return (
    <section className="mt-12 max-w-3xl">
      <h2 className="font-display text-3xl text-primary">Vos questions</h2>
      <Accordion type="single" collapsible className="mt-5">
        {questions.map((q) => (
          <AccordionItem value={q.question} key={q.question}>
            <AccordionTrigger className="text-left text-base text-primary">
              {q.question}
            </AccordionTrigger>
            <AccordionContent className="leading-7 text-muted-foreground">
              {q.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function RealProjects({ service, commune }: { service?: ServiceSlug; commune?: LocalSlug }) {
  const { data } = useSuspenseQuery(projetsQuery);
  const projects = data.filter(
    (p) => (!service || matchesService(p, service)) && (!commune || matchesCommune(p, commune)),
  );
  const [selected, setSelected] = useState<ProjetLightbox | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  if (projects.length === 0)
    return (
      <div className="mt-10">
        <Link
          to="/projets"
          search={{}}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
        >
          Voir les réalisations de Blondel Jardin
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    );
  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-3xl text-primary">
          {commune ? `Réalisations à ${localPages[commune].name}` : "Quelques réalisations"}
        </h2>
        <Link
          to="/projets"
          search={service ? { categorie: service } : {}}
          className="text-sm font-semibold text-moss"
        >
          Toutes les réalisations →
        </Link>
      </div>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.id}>
            <Button
              variant="ghost"
              className="block h-auto w-full whitespace-normal p-0 text-left hover:bg-transparent"
              aria-label={`Voir le projet ${p.titre}`}
              onClick={(event) => {
                trigger.current = event.currentTarget;
                setSelected(p);
              }}
            >
              <img
                {...projectImageProps(p.img, p.media_details)}
                alt={mediaAlt(p, p.img)}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
              <h3 className="mt-4 font-display text-xl text-primary">{p.titre}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{p.lieu}</p>
              {p.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {p.description}
                </p>
              )}
            </Button>
          </article>
        ))}
      </div>
      {selected && (
        <LightboxProjets
          projet={selected}
          onClose={() => {
            setSelected(null);
            requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
          }}
        />
      )}
    </section>
  );
}

function Zone() {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <h2 className="font-display text-2xl text-primary">Dans le Valenciennois</h2>
      <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
        Basée à Hérin, Blondel Jardin se déplace dans le secteur valenciennois, pour les
        particuliers et les professionnels. La faisabilité et l’organisation sont précisées avec
        vous selon l’accès et les travaux. Le secteur comprend notamment Marly, Anzin, Saint-Saulve,
        Raismes, Condé-sur-l’Escaut, Saint-Amand-les-Eaux, Somain et Orchies, selon la faisabilité
        du déplacement.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        {Object.values(localPages).map((local) => (
          <Link
            key={local.slug}
            to={`/jardinier-${local.slug}`}
            className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
          >
            Jardinier à {local.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

function Closing({ title = "Parlons de votre jardin" }: { title?: string }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <h2 className="font-display text-3xl text-primary">{title}</h2>
      <p className="mt-3 text-sm text-muted-foreground">
        Un devis gratuit, adapté à votre terrain et à vos besoins.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <Button asChild className="h-auto rounded-full px-6 py-3">
          <Link to="/contact">
            Demander un devis
            <ArrowUpRight />
          </Link>
        </Button>
        <Button asChild variant="outline" className="h-auto rounded-full px-6 py-3">
          <a href="tel:+33783551969">
            <Phone />
            07 83 55 19 69
          </a>
        </Button>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = services[slug];
  return (
    <article className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
      <PageHeader
        title={service.title}
        intro={service.intro}
        image={service.image}
        parent="prestations"
      />
      <TextSections sections={service.sections} />
      <section className="mt-10">
        <h2 className="font-display text-2xl text-primary">Les interventions proposées</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {service.tasks.map((task) => (
            <li key={task} className="flex gap-3 text-sm leading-6 text-foreground">
              <Check className="mt-0.5 size-5 shrink-0 text-moss" />
              {task}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl text-sm leading-7 text-muted-foreground">{service.benefits}</p>
      </section>
      <RealProjects service={slug} />
      <Zone />
      <Questions questions={service.questions} />
      {service.article && (
        <section className="mt-8">
          <h2 className="font-display text-xl text-primary">Pour aller plus loin</h2>
          <Link
            to={`/conseils/${service.article}`}
            className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-moss"
          >
            {articles[service.article].title}
            <ArrowUpRight className="size-4" />
          </Link>
        </section>
      )}
      <section className="mt-8">
        <h2 className="font-display text-xl text-primary">Prestations complémentaires</h2>
        <ServiceLinks slugs={service.related} />
      </section>
      <Closing />
    </article>
  );
}

export function LocalPage({ slug }: { slug: LocalSlug }) {
  const local = localPages[slug];
  return (
    <article className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
      <PageHeader title={local.title} intro={local.intro} image={local.image} parent="local" />
      <TextSections sections={local.sections} />
      <section className="mt-10">
        <h2 className="font-display text-2xl text-primary">Les prestations à {local.name}</h2>
        <ServiceLinks slugs={local.priorities} />
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          Plantation et taille d’arbustes peuvent compléter l’entretien, après évaluation de
          l’emplacement, des végétaux et des conditions d’accès.
        </p>
        <ServiceLinks slugs={["plantation-amenagement", "taille-haies"]} />
      </section>
      <RealProjects commune={slug} />
      <section className="mt-10">
        <h2 className="font-display text-2xl text-primary">Préparer votre demande</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">
          Indiquez la commune, les travaux souhaités et les particularités du jardin. Le devis est
          gratuit ; l’intervention est planifiée après accord sur son contenu. Pour les
          particuliers, les petits travaux de jardinage éligibles peuvent bénéficier du crédit
          d’impôt, sous conditions.
        </p>
        <Link
          to="/"
          hash="credit-impot-titre"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-moss"
        >
          Voir la simulation du crédit d’impôt
          <ArrowUpRight className="size-4" />
        </Link>
      </section>
      <Zone />
      {local.questions && (
        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-3xl text-primary">Vos questions</h2>
          <div className="mt-5">
            {local.questions.map((question) => (
              <details key={question.question} className="border-b border-border py-4">
                <summary className="cursor-pointer text-base font-medium text-primary">
                  {question.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {question.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}
      <Closing />
    </article>
  );
}

export function AdvicePage({
  article,
  preview = false,
}: {
  article: ManagedArticle;
  preview?: boolean;
}) {
  const slug = article.slug;
  return (
    <article className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
      <PageHeader
        title={article.title}
        intro={article.intro}
        image={article.image}
        parent="conseils"
      />
      <p className="mt-5 text-xs text-muted-foreground">
        Conseils de Blondel Jardin · Pour les jardins du Nord
        {article.published_at
          ? ` · Publié le ${new Date(article.published_at).toLocaleDateString("fr-FR")}`
          : ""}
      </p>
      <TextSections sections={article.sections} />
      <section className="mt-10">
        <h2 className="font-display text-2xl text-primary">À retenir</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {article.checklist.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-6">
              <Check className="mt-0.5 size-5 shrink-0 text-moss" />
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-xl text-primary">Sources horticoles</h2>
        <ul className="mt-4 space-y-3">
          {article.sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-muted-foreground underline underline-offset-4"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="font-display text-xl text-primary">Un accompagnement adapté</h2>
        <ServiceLinks slugs={[article.service]} />
      </section>
      {!preview && <OtherAdvice slug={slug} />}
      <Closing />
    </article>
  );
}

export function EditorialHub({
  kind,
  advice = [],
}: {
  kind: "prestations" | "conseils";
  advice?: ManagedArticle[];
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
      <nav aria-label="Fil d’Ariane" className="mb-6 flex gap-2 text-xs text-muted-foreground">
        <Link to="/">Accueil</Link>
        <span aria-hidden>/</span>
        <span aria-current="page">
          {kind === "prestations" ? "Prestations" : "Conseils jardinage"}
        </span>
      </nav>
      <p className="text-sm text-moss">Blondel Jardin · Valenciennois</p>
      <h1 className="mt-4 font-display text-4xl text-primary sm:text-5xl">
        {kind === "prestations" ? (
          <>
            Nos <em className="text-moss">prestations</em>
          </>
        ) : (
          "Conseils jardinage"
        )}
      </h1>
      <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">
        {kind === "prestations"
          ? "Un entretien soigné, adapté à votre jardin et au rythme des saisons. Retrouvez nos prestations pour les particuliers et les professionnels."
          : "Des réponses concrètes pour prendre soin de votre jardin dans le Nord, en observant les végétaux et les conditions de la saison."}
      </p>
      <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {(kind === "prestations" ? Object.values(services) : advice).map((item) => (
          <article key={item.slug}>
            <Link
              {...(kind === "prestations"
                ? { to: `/prestations/${item.slug as ServiceSlug}` as const }
                : { to: "/conseils/$slug" as const, params: { slug: item.slug } })}
              className="group block"
            >
              <img
                src={item.image.small}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-md object-cover"
              />
              <h2 className="mt-4 font-display text-2xl text-primary">
                {"label" in item ? item.label : item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-moss">
                {kind === "prestations"
                  ? `Voir ${"label" in item ? item.label.toLowerCase() : item.title}`
                  : "Lire le conseil"}
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </article>
        ))}
      </div>
      {kind === "prestations" && <Zone />}
      <Closing />
    </section>
  );
}

export function LoadedAdvice({ slug }: { slug: string }) {
  const { data } = useSuspenseQuery(conseilQuery(slug));
  return <AdvicePage article={data} />;
}
export function LoadedAdviceHub() {
  const { data } = useSuspenseQuery(conseilsQuery);
  return <EditorialHub kind="conseils" advice={data} />;
}
function OtherAdvice({ slug }: { slug: string }) {
  const { data } = useSuspenseQuery(conseilsQuery);
  return (
    <section className="mt-8">
      <h2 className="font-display text-xl text-primary">D’autres conseils</h2>
      <div className="mt-4 flex flex-col gap-3">
        {data
          .filter((a) => a.slug !== slug)
          .map((a) => (
            <Link
              to="/conseils/$slug"
              params={{ slug: a.slug }}
              key={a.slug}
              className="text-sm font-semibold text-moss"
            >
              {a.title}
            </Link>
          ))}
      </div>
    </section>
  );
}

export function EditorialError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-3xl text-primary">La page est momentanément indisponible</h1>
      <p className="mt-4 text-muted-foreground">Le contenu n’a pas pu être chargé.</p>
      <Button
        className="mt-6 rounded-full"
        onClick={() => {
          void router.invalidate().then(() => reset());
        }}
      >
        Réessayer
      </Button>
    </section>
  );
}

export function EditorialNotFound() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="font-display text-3xl text-primary">Page introuvable</h1>
      <Link to="/prestations" className="mt-5 inline-block text-moss">
        Voir les prestations
      </Link>
    </section>
  );
}
