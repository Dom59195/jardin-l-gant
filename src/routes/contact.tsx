import { EditorialError, EditorialNotFound } from "@/components/editorial-pages";
import { seoQuery } from "@/lib/editorial-query";
import { mergeSeoHead } from "@/lib/editorial-admin";

import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardList,
  FileText,
  ImagePlus,
  Leaf,
  Scissors,
  Sprout,
  Trees,
  X,
  Zap,
} from "lucide-react";
import { envoyerDevis } from "@/lib/devis.functions";
import { trackMetaLead } from "@/components/meta-pixel";
import { breadcrumbSchema } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  loader: async ({context}) => ({seo:await context.queryClient.ensureQueryData(seoQuery("/contact"))}),
  head: ({loaderData}) => mergeSeoHead("/contact", {
    meta: [
      { title: "Contact et devis jardin à Valenciennes | Blondel Jardin" },
      {
        name: "description",
        content: "Contactez Blondel Jardin pour un devis gratuit : entretien, tonte, taille de haies et aménagement à Hérin et dans le Valenciennois.",
      },
      { property: "og:title", content: "Contact et devis jardin à Valenciennes | Blondel Jardin" },
      { property: "og:url", content: "https://blondeljardin.com/contact" },
      {
        property: "og:description",
        content: "Contactez Blondel Jardin pour un devis gratuit : entretien, tonte, taille de haies et aménagement à Hérin et dans le Valenciennois.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://blondeljardin.com/contact" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(breadcrumbSchema("/contact", "Contact")) }],
  }, loaderData?.seo),

  errorComponent: EditorialError,
  notFoundComponent: EditorialNotFound,
  component: ContactDevisTunnel,
});

const PRESTATIONS = [
  { id: "Tonte", label: "Tonte", Icon: Scissors },
  { id: "Taille de haies", label: "Taille de haies", Icon: Trees },
  { id: "Entretien annuel", label: "Entretien annuel", Icon: Leaf },
  { id: "Aménagement", label: "Aménagement", Icon: Sprout },
  { id: "Plantation", label: "Plantation", Icon: Leaf },
  { id: "Autre", label: "Autre", Icon: ClipboardList },
] as const;

type Etape = 1 | 2 | 3 | "confirmation";

const inputClass =
  "mt-2 w-full rounded-lg border border-[#D8D5CA] bg-[#FFFDF8] px-3.5 py-3 text-base text-[#0B2B1C] outline-none transition placeholder:text-[#778076] focus:border-[#0B2B1C] focus:ring-1 focus:ring-[#0B2B1C]";

const SURFACES_PELOUSE = [
  "Moins de 100 m²",
  "100 à 300 m²",
  "300 à 500 m²",
  "500 à 1 000 m²",
  "1 000 à 2 000 m²",
  "Plus de 2 000 m²",
];

const LONGUEURS_HAIES = [
  "Moins de 5 mètres linéaires",
  "5 à 10 mètres linéaires",
  "10 à 20 mètres linéaires",
  "20 à 30 mètres linéaires",
  "30 à 50 mètres linéaires",
  "50 à 100 mètres linéaires",
  "Plus de 100 mètres linéaires",
];

const SURFACES_PROJET = [
  "Moins de 100 m²",
  "100 à 300 m²",
  "300 à 500 m²",
  "500 à 1 000 m²",
  "Plus de 1 000 m²",
];

const SURFACES_ENTRETIEN = [...SURFACES_PELOUSE, "Je ne sais pas"];
const LONGUEURS_ENTRETIEN = [...LONGUEURS_HAIES, "Je ne sais pas"];

const VEGETAUX = [
  "Moins de 10 végétaux",
  "10 à 25 végétaux",
  "25 à 50 végétaux",
  "Plus de 50 végétaux",
];

type InformationProjet =
  | "pelouse"
  | "haies"
  | "plantation"
  | "amenagement"
  | "entretien"
  | "entretienLongueur";

type Erreurs = {
  prestations?: string;
  nom?: string;
  telephone?: string;
  email?: string;
  message?: string;
};

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-[#183326]">
      {label}
      {required && <span className="ml-1 text-[#B84333]">*</span>}
      {children}
    </label>
  );
}

function ContactDevisTunnel() {
  const [etape, setEtape] = useState<Etape>(1);
  const [prestations, setPrestations] = useState<string[]>([]);
  const [photos, setPhotos] = useState<{ nom: string; url: string }[]>([]);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [ville, setVille] = useState("");
  const [informationsProjet, setInformationsProjet] = useState<
    Record<InformationProjet, string>
  >({
    pelouse: "",
    haies: "",
    plantation: "",
    amenagement: "",
    entretien: "",
    entretienLongueur: "",
  });
  const [message, setMessage] = useState("");
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [erreurServeur, setErreurServeur] = useState("");
  const [envoi, setEnvoi] = useState(false);

  const envoyerFn = useServerFn(envoyerDevis);
  const etapeVisible = etape === "confirmation" ? 3 : etape;

  const champsProjet = [
    prestations.includes("Tonte") && {
      id: "pelouse" as const,
      label:
        prestations.length === 1
          ? "Quelle est la surface de votre pelouse ?"
          : "Surface de la pelouse (m²)",
      recap: "Surface de la pelouse",
      options: SURFACES_PELOUSE,
    },
    prestations.includes("Taille de haies") && {
      id: "haies" as const,
      label:
        prestations.length === 1
          ? "Quelle est la longueur de votre haie ?"
          : "Longueur des haies (ml)",
      recap: "Longueur des haies",
      options: LONGUEURS_HAIES,
    },
    prestations.includes("Plantation") && {
      id: "plantation" as const,
      label: "Nombre approximatif de végétaux à planter",
      recap: "Végétaux à planter",
      options: VEGETAUX,
    },
    prestations.includes("Aménagement") && {
      id: "amenagement" as const,
      label: "Surface approximative de la zone à aménager (m²)",
      recap: "Zone à aménager",
      options: SURFACES_PROJET,
    },
    prestations.includes("Entretien annuel") && {
      id: "entretien" as const,
      label: "Quelle est la surface approximative de votre jardin ?",
      recap: "Surface du jardin",
      options: SURFACES_ENTRETIEN,
    },
    prestations.includes("Entretien annuel") && {
      id: "entretienLongueur" as const,
      label: "Quelle est la longueur approximative de vos haies et bordures ?",
      recap: "Longueur des haies et bordures",
      options: LONGUEURS_ENTRETIEN,
    },
  ].filter(Boolean) as {
    id: InformationProjet;
    label: string;
    recap: string;
    options: string[];
  }[];

  const togglePrestation = (id: string) =>
    setPrestations((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id],
    );

  function handlePhotoUpload(event: ChangeEvent<HTMLInputElement>) {
    if (!event.target.files) return;

    const fichiers = Array.from(event.target.files).slice(
      0,
      3 - photos.length,
    );

    setPhotos((prev) => [
      ...prev,
      ...fichiers.map((file) => ({
        nom: file.name,
        url: URL.createObjectURL(file),
      })),
    ]);

    event.target.value = "";
  }

  function removePhoto(index: number) {
    const photo = photos[index];
    if (photo) URL.revokeObjectURL(photo.url);
    setPhotos((prev) => prev.filter((_, itemIndex) => itemIndex !== index));
  }

  function versEtapeDeux() {
    if (!prestations.length) {
      setErreurs({
        prestations: "Sélectionnez au moins une prestation.",
      });
      return;
    }

    setErreurs({});
    setEtape(2);
  }

  function versRecapitulatif(event: FormEvent) {
    event.preventDefault();

    const next: Erreurs = {};

    if (!nom.trim()) next.nom = "Indiquez votre nom et prénom.";

    if (telephone.trim().length < 10) {
      next.telephone = "Indiquez un numéro de téléphone valide.";
    }

    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
      next.email = "Indiquez une adresse e-mail valide.";
    }

    if (message.trim().length > 900) {
      next.message =
        "Votre description est trop longue (900 caractères maximum).";
    }

    if (Object.keys(next).length) {
      setErreurs(next);
      return;
    }

    setErreurs({});
    setEtape(3);
  }

  async function validerDevis() {
    setErreurServeur("");
    setEnvoi(true);

    const messageComplet = [
      ville && `Commune / secteur : ${ville.trim()}`,
      ...champsProjet
        .filter((champ) => informationsProjet[champ.id])
        .map(
          (champ) =>
            `${champ.recap} : ${informationsProjet[champ.id]}`,
        ),
      message && `Description du projet : ${message.trim()}`,
      photos.length &&
        `Photos sélectionnées pour l'aperçu : ${photos.length} (non transmises)`,
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      await envoyerFn({
        data: {
          id: crypto.randomUUID(),
          nom: nom.trim(),
          email: email.trim() || "non-renseigne@client.fr",
          telephone: telephone.trim(),
          message:
            messageComplet || "Demande de devis via formulaire",
          prestations,
          prestationConfirmee: "",
          website: "",
        },
      });

      // Meta Lead : uniquement après l'enregistrement réussi du devis.
      // La fonction vérifie elle-même le consentement publicitaire.
      trackMetaLead();

      setEtape("confirmation");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      setErreurServeur(
        error instanceof Error
          ? error.message
          : "Une erreur est survenue lors de l'envoi.",
      );
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="bg-[#F3ECD9] px-3 pb-2 pt-5 text-[#0B2B1C] sm:px-6 sm:pb-5 sm:pt-10">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-[#D8D5CA] bg-[#FFFDF8] lg:grid lg:min-h-[700px] lg:grid-cols-[0.88fr_1.12fr]">
        <aside className="relative min-w-0 overflow-hidden bg-forest px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:px-10 lg:py-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 360 560"
            className="pointer-events-none absolute -right-28 top-20 h-[32rem] w-[23rem] text-[#B6C99B]/20"
            fill="none"
          >
            <path
              d="M296 8C215 117 211 217 260 327c25 57 18 125-50 214"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <path
              d="M256 123c-62-4-100 19-132 70 61 4 102-16 132-70Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M266 230c50-36 92-41 132-20-48 38-92 45-132 20Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M250 343c-59-11-101 8-137 53 57 11 103-5 137-53Z"
              stroke="currentColor"
              strokeWidth="1.1"
            />
          </svg>

          <svg
            aria-hidden="true"
            viewBox="0 0 160 160"
            className="pointer-events-none absolute -bottom-14 -left-12 h-48 w-48 text-[#F3ECD9]/10"
            fill="none"
          >
            <path
              d="M12 151C40 88 85 45 150 10M46 121c-2-28 9-45 34-54M77 89c25 1 42-10 54-35"
              stroke="currentColor"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative flex h-full flex-col justify-center">
            <div className="w-full min-w-0">
              <p className="text-xs font-semibold text-sage uppercase sm:text-sm">
                Blondel Jardin
              </p>
              <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-[2.75rem]">
                Votre jardin,
                <br />
                notre savoir-faire.
              </h1>
              <p className="mt-6 max-w-[26rem] text-base leading-7 text-primary-foreground/80 sm:text-lg sm:leading-8">
                Nous entretenons et aménageons vos espaces extérieurs avec
                soin, passion et savoir-faire.
              </p>
            </div>
          </div>
        </aside>

        <section className="px-5 py-7 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          {etape !== "confirmation" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const next: Erreurs = {};
                if (!prestations.length)
                  next.prestations = "Sélectionnez au moins une prestation.";
                if (!nom.trim()) next.nom = "Indiquez votre nom.";
                if (telephone.replace(/\D/g, "").length < 10)
                  next.telephone = "Indiquez un numéro de téléphone valide.";
                if (message.trim().length > 900)
                  next.message = "Message trop long (900 caractères maximum).";
                setErreurs(next);
                if (!Object.keys(next).length) void validerDevis();
              }}
              noValidate
            >
              <h2 className="font-display text-3xl">Demander un devis</h2>
              <p className="mt-2 text-sm text-[#647064]">
                Gratuit, sans engagement, réponse sous 24 h.
              </p>

              <p className="mt-7 text-sm font-medium text-[#183326]">
                Votre besoin<span className="ml-1 text-[#B84333]">*</span>
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {PRESTATIONS.map(({ id, label }) => {
                  const selected = prestations.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => togglePrestation(id)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                        selected
                          ? "border-[#0B2B1C] bg-[#0B2B1C] text-[#F3ECD9]"
                          : "border-[#D8D5CA] bg-[#FFFDF8] text-[#183326] hover:border-[#8A9B7A]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
              {erreurs.prestations && (
                <p role="alert" className="mt-2 text-xs text-[#B84333]">
                  {erreurs.prestations}
                </p>
              )}

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <Field label="Nom" required>
                    <input
                      value={nom}
                      onChange={(e) => setNom(e.target.value)}
                      className={inputClass}
                      autoComplete="name"
                    />
                  </Field>
                  {erreurs.nom && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.nom}
                    </p>
                  )}
                </div>
                <div>
                  <Field label="Téléphone" required>
                    <input
                      type="tel"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      className={inputClass}
                      placeholder="06 12 34 56 78"
                      autoComplete="tel"
                    />
                  </Field>
                  {erreurs.telephone && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.telephone}
                    </p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Field label="Commune">
                    <input
                      value={ville}
                      onChange={(e) => setVille(e.target.value)}
                      className={inputClass}
                      placeholder="Ex. Hérin"
                      autoComplete="address-level2"
                    />
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label="Votre message">
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={inputClass}
                      placeholder="Ex. Tailler une haie de 30 mètres."
                    />
                  </Field>
                  {erreurs.message && (
                    <p role="alert" className="mt-1 text-xs text-[#B84333]">
                      {erreurs.message}
                    </p>
                  )}
                </div>
              </div>

              {erreurServeur && (
                <p
                  role="alert"
                  className="mt-4 rounded-lg bg-[#FBE9E5] p-3 text-sm text-[#8F3024]"
                >
                  {erreurServeur}
                </p>
              )}

              <button
                type="submit"
                disabled={envoi}
                className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0B2B1C] px-5 font-semibold text-[#F3ECD9] transition hover:bg-[#183D29] disabled:opacity-60"
              >
                {envoi ? "Envoi en cours…" : "Envoyer ma demande"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
          {etape === "confirmation" && (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5EEDC] text-[#0B2B1C]">
                <CheckCircle2 className="h-7 w-7" />
              </div>

              <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-[#52704F]">
                DEMANDE ENREGISTRÉE
              </p>

              <h2 className="mt-3 font-display text-3xl">
                Merci, {nom}.
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#647064]">
                Votre demande a bien été reçue. Blondel Jardin vous
                recontactera au{" "}
                <strong className="font-semibold text-[#183326]">
                  {telephone}
                </strong>{" "}
                sous 24 h.
              </p>

              <div className="mx-auto mt-7 max-w-md rounded-xl border border-[#D8D5CA] bg-[#F8F6EE] p-4 text-left text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#647064]">
                  Prestations demandées
                </p>
                <p className="mt-1 font-semibold">
                  {prestations.join(" · ")}
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
