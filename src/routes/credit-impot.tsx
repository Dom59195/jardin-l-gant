import { createFileRoute, Link } from "@tanstack/react-router";
import { CreditImpot } from "@/components/credit-impot";
import { breadcrumbSchema, SITE_ORIGIN } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/credit-impot")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Crédit d’impôt jardinage à 50 % | Blondel Jardin" },
      { name: "description", content: "Comprendre le crédit d’impôt pour les petits travaux de jardinage et simuler le reste à charge avec Blondel Jardin." },
      { property: "og:title", content: "Crédit d’impôt pour les travaux de jardinage | Blondel Jardin" },
      { property: "og:description", content: "Informations et simulation indicative du crédit d’impôt pour les petits travaux de jardinage, sous conditions." },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/credit-impot` }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbSchema("/credit-impot", "Crédit d’impôt")) }],
  }),
  component: PageCreditImpot,
});

function PageCreditImpot() {
  return (
    <>
      <header className="mx-auto max-w-6xl px-6 pb-10 pt-12 sm:pt-16">
        <nav aria-label="Fil d’Ariane" className="mb-8 flex flex-wrap gap-2 text-xs text-muted-foreground">
          <Link to="/">Accueil</Link><span aria-hidden>/</span><span aria-current="page">Crédit d’impôt</span>
        </nav>
        <p className="eyebrow text-moss">Services à la personne</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight text-primary sm:text-5xl md:text-6xl">
          Le crédit d’impôt pour <em className="text-moss">vos travaux de jardinage</em>
        </h1>
        <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
          Certains petits travaux de jardinage réalisés au domicile peuvent ouvrir droit à un
          crédit d’impôt, sous réserve de respecter les conditions et plafonds en vigueur.
          La simulation ci-dessous est indicative et ne remplace pas la vérification de votre
          situation auprès de l’administration fiscale.
        </p>
      </header>
      <CreditImpot />
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl text-primary">Quels travaux peuvent être concernés ?</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Les petits travaux de jardinage à domicile peuvent notamment concerner l’entretien
              courant du jardin. L’éligibilité dépend de la nature exacte des travaux, du lieu
              d’intervention, de votre situation et des plafonds légaux.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-primary">Une simulation à titre indicatif</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Le simulateur présente une estimation à partir d’un crédit de 50 % lorsque les
              conditions sont réunies. Il ne constitue ni une validation d’éligibilité ni un
              engagement sur le montant final.
            </p>
          </div>
        </div>
        <div className="mt-8 rounded-3xl border border-border bg-card p-6">
          <h2 className="font-display text-2xl text-primary">Vérifier les conditions officielles</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            Consultez les informations à jour sur le site de l’administration fiscale avant
            d’engager les travaux.
          </p>
          <a href="https://www.impots.gouv.fr/particulier/emploi-domicile" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-moss underline-offset-4 hover:underline">
            Consulter impots.gouv.fr <ArrowUpRight className="size-4" />
          </a>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">
          <Link to="/contact" className="font-semibold text-moss underline-offset-4 hover:underline">Contactez Blondel Jardin</Link> pour décrire votre besoin et demander un devis.
        </p>
      </section>
    </>
  );
}
